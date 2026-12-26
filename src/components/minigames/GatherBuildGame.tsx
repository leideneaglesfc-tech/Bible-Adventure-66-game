import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import { SceneManager } from '../../engine/SceneManager';
import { BookChapterConfig, GraphicsQuality } from '../../types/game';
import { soundEngine } from '../../utils/audio';

interface GatherBuildGameProps {
  config: BookChapterConfig;
  quality: GraphicsQuality;
  onComplete: () => void;
}

const TARGET_MATERIALS = 6;
const ROUND_SECONDS = 60;

export function GatherBuildGame({ config, quality, onComplete }: GatherBuildGameProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [builtCount, setBuiltCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const moveVecRef = useRef({ x: 0, z: 0 });
  const statusRef = useRef<'playing' | 'won' | 'lost'>('playing');
  const restartRef = useRef<() => void>(() => {});

  const setDir = (x: number, z: number) => {
    moveVecRef.current = { x, z };
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, isSoftwareGl, settings } = SceneManager.createRenderer(container, quality);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.themeColors.sky);
    scene.fog = new THREE.FogExp2(new THREE.Color(config.themeColors.sky).getHex(), 0.02);

    const camera = new THREE.PerspectiveCamera(
      52,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 14, 15);
    camera.lookAt(0, 0.5, 0);

    scene.add(new THREE.HemisphereLight(0xfff4dd, 0x2a3629, 0.95));
    const key = new THREE.DirectionalLight(0xffe1b0, 1.35);
    key.position.set(10, 20, 8);
    if (settings.enableShadows) {
      key.castShadow = true;
      key.shadow.mapSize.set(settings.shadowMapSize, settings.shadowMapSize);
    }
    scene.add(key);

    // Arena ground
    const ground = new THREE.Mesh(
      new THREE.CylinderGeometry(13.5, 14.2, 0.8, 24),
      new THREE.MeshStandardMaterial({ color: config.themeColors.ground, roughness: 0.92 })
    );
    ground.position.y = -0.4;
    ground.receiveShadow = settings.enableShadows;
    scene.add(ground);

    // Central landmark that rises block by block as player collects materials
    const landmarkGroup = new THREE.Group();
    const blockMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.primary,
      roughness: 0.78,
    });
    const capMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.accent,
      roughness: 0.4,
      metalness: 0.45,
    });
    const landmarkTiers: THREE.Mesh[] = [];
    for (let i = 0; i < TARGET_MATERIALS; i++) {
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(3.2 - i * 0.35, 0.65, 2.4 - i * 0.22),
        i === TARGET_MATERIALS - 1 ? capMat : blockMat
      );
      tier.position.y = 0.35 + i * 0.65;
      tier.visible = false;
      tier.castShadow = settings.enableShadows;
      landmarkGroup.add(tier);
      landmarkTiers.push(tier);
    }
    scene.add(landmarkGroup);

    // Builder avatar
    const player = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.42, 1.2, 8),
      new THREE.MeshStandardMaterial({ color: 0xf2eadb, roughness: 0.82 })
    );
    body.position.y = 0.6;
    player.add(body);
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xd4a37f, roughness: 0.7 })
    );
    head.position.y = 1.48;
    player.add(head);
    player.position.set(0, 0, 6.2);
    scene.add(player);

    // Scattered resource bundles
    interface ResourceNode {
      mesh: THREE.Mesh;
      active: boolean;
    }
    const nodes: ResourceNode[] = [];
    const nodeMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.accent,
      emissive: config.themeColors.accent,
      emissiveIntensity: 0.55,
      roughness: 0.3,
    });

    const placeNodes = () => {
      nodes.forEach((n) => scene.remove(n.mesh));
      nodes.length = 0;
      for (let i = 0; i < TARGET_MATERIALS; i++) {
        const ang = (i / TARGET_MATERIALS) * Math.PI * 2 + 0.4;
        const rad = 6.8 + (i % 2) * 2.2;
        const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), nodeMat);
        m.position.set(Math.cos(ang) * rad, 0.75, Math.sin(ang) * rad);
        scene.add(m);
        nodes.push({ mesh: m, active: true });
      }
    };
    placeNodes();

    let gathered = 0;
    let remaining = ROUND_SECONDS;
    let secondAccum = 0;

    restartRef.current = () => {
      gathered = 0;
      remaining = ROUND_SECONDS;
      secondAccum = 0;
      statusRef.current = 'playing';
      player.position.set(0, 0, 6.2);
      landmarkTiers.forEach((t) => (t.visible = false));
      placeNodes();
      setBuiltCount(0);
      setTimeLeft(ROUND_SECONDS);
      setStatus('playing');
    };

    const keys = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => keys.add(e.code);
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, Math.max(1, container.clientHeight));
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handle = SceneManager.registerScene(
      `gather_${config.id}`,
      renderer,
      scene,
      isSoftwareGl,
      () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('resize', onResize);
      }
    );

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const st = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
        else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      if (statusRef.current === 'playing') {
        secondAccum += dt;
        if (secondAccum >= 1) {
          secondAccum -= 1;
          remaining = Math.max(0, remaining - 1);
          setTimeLeft(remaining);
          if (remaining === 0 && gathered < TARGET_MATERIALS) {
            statusRef.current = 'lost';
            setStatus('lost');
          }
        }

        let vx = moveVecRef.current.x;
        let vz = moveVecRef.current.z;
        if (keys.has('KeyA') || keys.has('ArrowLeft')) vx -= 1;
        if (keys.has('KeyD') || keys.has('ArrowRight')) vx += 1;
        if (keys.has('KeyW') || keys.has('ArrowUp')) vz -= 1;
        if (keys.has('KeyS') || keys.has('ArrowDown')) vz += 1;
        const mag = Math.hypot(vx, vz);
        if (mag > 0.1) {
          vx /= Math.max(1, mag);
          vz /= Math.max(1, mag);
          player.position.x += vx * 8.2 * dt;
          player.position.z += vz * 8.2 * dt;
          player.rotation.y = Math.atan2(vx, vz);
          const dist = Math.hypot(player.position.x, player.position.z);
          if (dist > 11.4) {
            player.position.x *= 11.4 / dist;
            player.position.z *= 11.4 / dist;
          }
        }

        nodes.forEach((n) => {
          if (!n.active) return;
          n.mesh.rotation.y += dt * 1.9;
          n.mesh.position.y = 0.78 + Math.sin(elapsed * 3) * 0.15;
          if (n.mesh.position.distanceTo(player.position) < 1.6) {
            n.active = false;
            n.mesh.visible = false;
            if (landmarkTiers[gathered]) landmarkTiers[gathered].visible = true;
            gathered++;
            setBuiltCount(gathered);
            soundEngine.playCorrect();
            if (gathered >= TARGET_MATERIALS) {
              statusRef.current = 'won';
              setStatus('won');
              soundEngine.playTaskComplete();
            }
          }
        });
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      handle.dispose();
    };
  }, [config.id, config.themeColors, quality]);

  return (
    <div className="relative h-[56vh] min-h-[340px] w-full overflow-hidden rounded-xl border border-[#f5f0e6]/12 bg-[#0e1117]">
      <div ref={mountRef} className="h-full w-full" />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3">
        <span className="rounded-md bg-[#0e1117]/88 px-3 py-1.5 text-xs font-semibold text-[#d4a853] tabular-nums">
          {config.landmarkLabel || 'Landmark'}: {builtCount} / {TARGET_MATERIALS}
        </span>
        <span className="rounded-md bg-[#0e1117]/88 px-3 py-1.5 text-xs font-medium text-[#f5f0e6] tabular-nums">
          Time: {timeLeft}s
        </span>
      </div>

      {/* Thumb-friendly 4-direction touch pad */}
      {status === 'playing' && (
        <div className="absolute bottom-3 left-3 grid grid-cols-3 gap-1.5">
          <div />
          <button
            type="button"
            aria-label="Move up"
            onPointerDown={() => setDir(0, -1)}
            onPointerUp={() => setDir(0, 0)}
            onPointerLeave={() => setDir(0, 0)}
            onPointerCancel={() => setDir(0, 0)}
            className="touch-game-control flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
          <div />
          <button
            type="button"
            aria-label="Move left"
            onPointerDown={() => setDir(-1, 0)}
            onPointerUp={() => setDir(0, 0)}
            onPointerLeave={() => setDir(0, 0)}
            onPointerCancel={() => setDir(0, 0)}
            className="touch-game-control flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Move down"
            onPointerDown={() => setDir(0, 1)}
            onPointerUp={() => setDir(0, 0)}
            onPointerLeave={() => setDir(0, 0)}
            onPointerCancel={() => setDir(0, 0)}
            className="touch-game-control flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ArrowDown className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Move right"
            onPointerDown={() => setDir(1, 0)}
            onPointerUp={() => setDir(0, 0)}
            onPointerLeave={() => setDir(0, 0)}
            onPointerCancel={() => setDir(0, 0)}
            className="touch-game-control flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      )}

      {status !== 'playing' && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0e1117]/78 p-4 text-center">
          <div className="w-full max-w-sm rounded-xl border border-[#d4a853]/50 bg-[#151a24] p-6">
            <h3 className="font-display text-2xl font-semibold text-[#f5f0e6]">
              {status === 'won' ? 'Built & Complete!' : 'Time Up'}
            </h3>
            <p className="mt-2 text-xs text-[#b5ae9e]">
              {status === 'won'
                ? `You gathered every block and raised the ${config.landmarkLabel || 'landmark'}.`
                : 'Gather all material bundles before the timer reaches zero.'}
            </p>
            <div className="mt-5 flex justify-center gap-3">
              {status === 'won' ? (
                <button
                  type="button"
                  onClick={onComplete}
                  className="cursor-pointer rounded-md bg-[#d4a853] px-5 py-2.5 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                >
                  Continue to Quiz
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => restartRef.current()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#d4a853] px-5 py-2.5 text-xs font-semibold text-[#0e1117]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Restart</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
