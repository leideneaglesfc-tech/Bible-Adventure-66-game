import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { SceneManager } from '../../engine/SceneManager';
import { BookChapterConfig, GraphicsQuality } from '../../types/game';
import { soundEngine } from '../../utils/audio';

interface JourneyRunnerGameProps {
  config: BookChapterConfig;
  quality: GraphicsQuality;
  onComplete: () => void;
}

const LANE_WIDTH = 2.6;
const TARGET_SCROLLS = 8;

export function JourneyRunnerGame({ config, quality, onComplete }: JourneyRunnerGameProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [scrolls, setScrolls] = useState(0);
  const [lives, setLives] = useState(3);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const laneRef = useRef(0); // -1, 0, 1
  const statusRef = useRef<'playing' | 'won' | 'lost'>('playing');
  const swipeStartXRef = useRef<number | null>(null);
  const restartRef = useRef<() => void>(() => {});

  const shiftLane = (delta: number) => {
    if (statusRef.current !== 'playing') return;
    laneRef.current = THREE.MathUtils.clamp(laneRef.current + delta, -1, 1);
    soundEngine.playClick();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, isSoftwareGl, settings } = SceneManager.createRenderer(container, quality);
    const scene = new THREE.Scene();
    const skyCol = new THREE.Color(config.themeColors.sky);
    scene.background = skyCol;
    scene.fog = new THREE.FogExp2(skyCol.getHex(), 0.025);

    const camera = new THREE.PerspectiveCamera(
      58,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      90
    );
    camera.position.set(0, 5.2, 8.8);
    camera.lookAt(0, 1.0, -4);

    // Low-cost lighting rig
    scene.add(new THREE.HemisphereLight(0xfff1d6, 0x263240, 0.95));
    const key = new THREE.DirectionalLight(0xffe0b2, 1.4);
    key.position.set(8, 16, 10);
    if (settings.enableShadows) {
      key.castShadow = true;
      key.shadow.mapSize.set(settings.shadowMapSize, settings.shadowMapSize);
    }
    scene.add(key);

    // Pathway track
    const groundMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.ground,
      roughness: 0.92,
    });
    const pathMesh = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 90), groundMat);
    pathMesh.rotation.x = -Math.PI / 2;
    pathMesh.position.z = -30;
    pathMesh.receiveShadow = settings.enableShadows;
    scene.add(pathMesh);

    const borderMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.secondary,
      roughness: 0.88,
    });
    [-5.6, 5.6].forEach((bx) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.6, 90), borderMat);
      curb.position.set(bx, 0.3, -30);
      scene.add(curb);
    });

    // Subtle lane divider markers
    const markerMat = new THREE.MeshBasicMaterial({
      color: config.themeColors.accent,
      transparent: true,
      opacity: 0.32,
    });
    [-1.3, 1.3].forEach((lx) => {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 90), markerMat);
      strip.rotation.x = -Math.PI / 2;
      strip.position.set(lx, 0.02, -30);
      scene.add(strip);
    });

    // Composite low-poly traveler
    const player = new THREE.Group();
    const robe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.42, 1.15, 8),
      new THREE.MeshStandardMaterial({ color: 0xf2eadb, roughness: 0.85 })
    );
    robe.position.y = 0.58;
    robe.castShadow = settings.enableShadows;
    player.add(robe);
    const cloak = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.65, 0.25),
      new THREE.MeshStandardMaterial({ color: config.themeColors.primary, roughness: 0.78 })
    );
    cloak.position.set(0, 0.8, 0.18);
    player.add(cloak);
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xd4a37f, roughness: 0.7 })
    );
    head.position.y = 1.42;
    player.add(head);
    player.position.set(0, 0, 2.2);
    scene.add(player);

    // Pooled obstacles & golden scrolls
    interface SpawnItem {
      mesh: THREE.Group;
      lane: number;
      z: number;
      kind: 'obstacle' | 'scroll';
      active: boolean;
    }

    const items: SpawnItem[] = [];
    const obsMat = new THREE.MeshStandardMaterial({
      color: 0x5c4738,
      roughness: 0.9,
    });
    const scrollMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.accent,
      emissive: config.themeColors.accent,
      emissiveIntensity: 0.5,
      roughness: 0.3,
      metalness: 0.4,
    });

    const resetItems = () => {
      items.forEach((it) => {
        it.active = false;
        it.mesh.visible = false;
      });
    };

    const spawnItem = (kind: 'obstacle' | 'scroll') => {
      let slot = items.find((i) => !i.active && i.kind === kind);
      if (!slot) {
        const g = new THREE.Group();
        if (kind === 'obstacle') {
          const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), obsMat);
          rock.position.y = 0.65;
          rock.castShadow = settings.enableShadows;
          g.add(rock);
        } else {
          const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.75, 8), scrollMat);
          cyl.rotation.z = Math.PI / 3;
          cyl.position.y = 0.95;
          g.add(cyl);
        }
        scene.add(g);
        slot = { mesh: g, lane: 0, z: -55, kind, active: false };
        items.push(slot);
      }
      slot.lane = Math.floor(Math.random() * 3) - 1;
      slot.z = -52;
      slot.active = true;
      slot.mesh.visible = true;
      slot.mesh.position.set(slot.lane * LANE_WIDTH, 0, slot.z);
    };

    let collected = 0;
    let remainingLives = 3;
    let spawnTimer = 0;
    let elapsed = 0;

    restartRef.current = () => {
      collected = 0;
      remainingLives = 3;
      laneRef.current = 0;
      statusRef.current = 'playing';
      spawnTimer = 0;
      resetItems();
      setScrolls(0);
      setLives(3);
      setStatus('playing');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') shiftLane(-1);
      if (e.code === 'ArrowRight' || e.code === 'KeyD') shiftLane(1);
    };
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, Math.max(1, container.clientHeight));
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handle = SceneManager.registerScene(
      `runner_${config.id}`,
      renderer,
      scene,
      isSoftwareGl,
      () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('keydown', onKeyDown);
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
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;

      const targetX = laneRef.current * LANE_WIDTH;
      player.position.x = THREE.MathUtils.damp(player.position.x, targetX, 12, dt);
      player.position.y = Math.abs(Math.sin(elapsed * 8)) * (statusRef.current === 'playing' ? 0.14 : 0);

      if (statusRef.current === 'playing') {
        const speed = 15 + Math.min(8, collected * 0.8);
        spawnTimer -= dt;
        if (spawnTimer <= 0) {
          spawnTimer = Math.max(0.62, 1.05 - collected * 0.03);
          spawnItem(Math.random() < 0.48 ? 'scroll' : 'obstacle');
        }

        for (const it of items) {
          if (!it.active) continue;
          it.z += speed * dt;
          it.mesh.position.z = it.z;
          if (it.kind === 'scroll') {
            it.mesh.rotation.y += dt * 2.5;
          }

          if (Math.abs(it.z - player.position.z) < 1.1 && Math.abs(it.mesh.position.x - player.position.x) < 1.15) {
            it.active = false;
            it.mesh.visible = false;
            if (it.kind === 'scroll') {
              collected++;
              setScrolls(collected);
              soundEngine.playCorrect();
              if (collected >= TARGET_SCROLLS) {
                statusRef.current = 'won';
                setStatus('won');
                soundEngine.playTaskComplete();
              }
            } else {
              remainingLives--;
              setLives(remainingLives);
              soundEngine.playIncorrect();
              if (remainingLives <= 0) {
                statusRef.current = 'lost';
                setStatus('lost');
              }
            }
          } else if (it.z > 8) {
            it.active = false;
            it.mesh.visible = false;
          }
        }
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
    <div
      className="relative h-[56vh] min-h-[340px] w-full overflow-hidden rounded-xl border border-[#f5f0e6]/12 bg-[#0e1117] touch-none"
      onPointerDown={(e) => {
        swipeStartXRef.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeStartXRef.current === null) return;
        const dx = e.clientX - swipeStartXRef.current;
        swipeStartXRef.current = null;
        if (Math.abs(dx) > 36) {
          shiftLane(dx > 0 ? 1 : -1);
        }
      }}
      onPointerCancel={() => {
        swipeStartXRef.current = null;
      }}
    >
      <div ref={mountRef} className="h-full w-full" />

      {/* Top HUD */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3">
        <span className="rounded-md bg-[#0e1117]/88 px-3 py-1.5 text-xs font-semibold text-[#d4a853] tabular-nums">
          {config.collectibleLabel || 'Scrolls'}: {scrolls} / {TARGET_SCROLLS}
        </span>
        <span className="rounded-md bg-[#0e1117]/88 px-3 py-1.5 text-xs font-medium text-[#f5f0e6] tabular-nums">
          Hearts: {lives}
        </span>
      </div>

      {/* Large Thumb-Friendly Mobile Touch Controls */}
      {status === 'playing' && (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-4">
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              shiftLane(-1);
            }}
            aria-label="Move left"
            className="touch-game-control flex h-14 w-20 cursor-pointer items-center justify-center rounded-xl border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ChevronLeft className="h-7 w-7" aria-hidden="true" />
          </button>
          <span className="hidden text-[11px] text-[#f5f0e6]/80 sm:inline">
            Swipe, tap buttons, or use Left / Right keys
          </span>
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              shiftLane(1);
            }}
            aria-label="Move right"
            className="touch-game-control flex h-14 w-20 cursor-pointer items-center justify-center rounded-xl border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ChevronRight className="h-7 w-7" aria-hidden="true" />
          </button>
        </div>
      )}

      {status !== 'playing' && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0e1117]/78 p-4 text-center">
          <div className="w-full max-w-sm rounded-xl border border-[#d4a853]/50 bg-[#151a24] p-6">
            <h3 className="font-display text-2xl font-semibold text-[#f5f0e6]">
              {status === 'won' ? 'Journey Complete!' : 'Try Again'}
            </h3>
            <p className="mt-2 text-xs text-[#b5ae9e]">
              {status === 'won'
                ? `You gathered all ${TARGET_SCROLLS} ${config.collectibleLabel || 'scrolls'} along the path.`
                : 'You ran out of hearts. Dodge the stone obstacles to reach the goal.'}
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
