import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { SceneManager } from '../../engine/SceneManager';
import { BookChapterConfig, GraphicsQuality } from '../../types/game';
import { soundEngine } from '../../utils/audio';

interface VoyageNavGameProps {
  config: BookChapterConfig;
  quality: GraphicsQuality;
  onComplete: () => void;
}

const GOAL_DISTANCE = 100;

export function VoyageNavGame({ config, quality, onComplete }: VoyageNavGameProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [hull, setHull] = useState(3);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const steerRef = useRef(0);
  const statusRef = useRef<'playing' | 'won' | 'lost'>('playing');
  const swipeStartXRef = useRef<number | null>(null);
  const restartRef = useRef<() => void>(() => {});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, isSoftwareGl } = SceneManager.createRenderer(container, quality);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.themeColors.sky);
    scene.fog = new THREE.FogExp2(new THREE.Color(config.themeColors.sky).getHex(), 0.022);

    const camera = new THREE.PerspectiveCamera(
      56,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      110
    );
    camera.position.set(0, 6.2, 10.2);
    camera.lookAt(0, 0.4, -6);

    scene.add(new THREE.HemisphereLight(0xffefd6, 0x163854, 1.0));
    const sun = new THREE.DirectionalLight(0xffe0aa, 1.25);
    sun.position.set(-10, 18, -20);
    scene.add(sun);

    // Sea plane
    const waterMat = new THREE.MeshStandardMaterial({
      color: config.themeColors.primary,
      roughness: 0.35,
      metalness: 0.25,
    });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(80, 140), waterMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.z = -35;
    scene.add(sea);

    // Wooden low-poly boat
    const boat = new THREE.Group();
    const hullMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.55, 2.8),
      new THREE.MeshStandardMaterial({ color: 0x734b2b, roughness: 0.85 })
    );
    hullMesh.position.y = 0.25;
    boat.add(hullMesh);
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 2.4, 6),
      new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9 })
    );
    mast.position.set(0, 1.5, -0.2);
    boat.add(mast);
    const sail = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 1.25, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xf4ede0, roughness: 0.85 })
    );
    sail.position.set(0, 1.75, -0.05);
    boat.add(sail);
    boat.position.set(0, 0, 2);
    scene.add(boat);

    // Distant glowing harbor beacon
    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.1, 0),
      new THREE.MeshStandardMaterial({
        color: config.themeColors.accent,
        emissive: config.themeColors.accent,
        emissiveIntensity: 1.0,
      })
    );
    beacon.position.set(0, 2.5, -48);
    scene.add(beacon);

    interface RockHazard {
      mesh: THREE.Mesh;
      active: boolean;
    }
    const rocks: RockHazard[] = [];
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x454f59, roughness: 0.92 });
    const spawnRock = () => {
      let slot = rocks.find((r) => !r.active);
      if (!slot) {
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), rockMat);
        m.position.y = 0.3;
        scene.add(m);
        slot = { mesh: m, active: false };
        rocks.push(slot);
      }
      slot.active = true;
      slot.mesh.visible = true;
      slot.mesh.position.set((Math.random() - 0.5) * 11, 0.25, -46);
    };

    let dist = 0;
    let remainingHull = 3;
    let spawnTimer = 0;
    let elapsed = 0;

    restartRef.current = () => {
      dist = 0;
      remainingHull = 3;
      spawnTimer = 0;
      statusRef.current = 'playing';
      boat.position.x = 0;
      rocks.forEach((r) => {
        r.active = false;
        r.mesh.visible = false;
      });
      setProgressPct(0);
      setHull(3);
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
      `voyage_${config.id}`,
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
      elapsed += dt;

      beacon.rotation.y += dt * 1.4;
      boat.rotation.z = Math.sin(elapsed * 2.5) * 0.06;

      if (statusRef.current === 'playing') {
        let steer = steerRef.current;
        if (keys.has('ArrowLeft') || keys.has('KeyA')) steer -= 1;
        if (keys.has('ArrowRight') || keys.has('KeyD')) steer += 1;
        steer = THREE.MathUtils.clamp(steer, -1, 1);

        boat.position.x = THREE.MathUtils.clamp(boat.position.x + steer * 8.2 * dt, -6.2, 6.2);
        boat.rotation.y = THREE.MathUtils.damp(boat.rotation.y, -steer * 0.25, 8, dt);

        dist += 9.5 * dt;
        const pct = Math.min(100, Math.round((dist / GOAL_DISTANCE) * 100));
        setProgressPct(pct);
        beacon.position.z = THREE.MathUtils.lerp(-48, -6, dist / GOAL_DISTANCE);

        if (dist >= GOAL_DISTANCE) {
          statusRef.current = 'won';
          setStatus('won');
          soundEngine.playTaskComplete();
        }

        spawnTimer -= dt;
        if (spawnTimer <= 0 && dist < GOAL_DISTANCE - 10) {
          spawnTimer = 0.85;
          spawnRock();
        }

        for (const r of rocks) {
          if (!r.active) continue;
          r.mesh.position.z += 13.5 * dt;
          if (Math.abs(r.mesh.position.z - boat.position.z) < 1.7 && Math.abs(r.mesh.position.x - boat.position.x) < 1.45) {
            r.active = false;
            r.mesh.visible = false;
            remainingHull--;
            setHull(remainingHull);
            soundEngine.playIncorrect();
            if (remainingHull <= 0) {
              statusRef.current = 'lost';
              setStatus('lost');
            }
          } else if (r.mesh.position.z > 8) {
            r.active = false;
            r.mesh.visible = false;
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
      onPointerMove={(e) => {
        if (swipeStartXRef.current === null) return;
        const dx = e.clientX - swipeStartXRef.current;
        steerRef.current = THREE.MathUtils.clamp(dx / 55, -1, 1);
      }}
      onPointerUp={() => {
        swipeStartXRef.current = null;
        steerRef.current = 0;
      }}
      onPointerCancel={() => {
        swipeStartXRef.current = null;
        steerRef.current = 0;
      }}
    >
      <div ref={mountRef} className="h-full w-full" />

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-3">
        <span className="rounded-md bg-[#0e1117]/88 px-3 py-1.5 text-xs font-semibold text-[#d4a853] tabular-nums">
          {config.landmarkLabel || 'Harbor'}: {progressPct}%
        </span>
        <span className="rounded-md bg-[#0e1117]/88 px-3 py-1.5 text-xs font-medium text-[#f5f0e6] tabular-nums">
          Hull: {hull}
        </span>
      </div>

      {status === 'playing' && (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-4">
          <button
            type="button"
            aria-label="Steer left"
            onPointerDown={(e) => {
              e.stopPropagation();
              steerRef.current = -1;
            }}
            onPointerUp={() => (steerRef.current = 0)}
            onPointerLeave={() => (steerRef.current = 0)}
            onPointerCancel={() => (steerRef.current = 0)}
            className="touch-game-control flex h-14 w-20 cursor-pointer items-center justify-center rounded-xl border border-[#f5f0e6]/25 bg-[#0e1117]/85 text-[#f5f0e6] active:bg-[#d4a853] active:text-[#0e1117]"
          >
            <ChevronLeft className="h-7 w-7" aria-hidden="true" />
          </button>
          <span className="hidden text-[11px] text-[#f5f0e6]/80 sm:inline">
            Drag to steer, hold buttons, or use Left / Right keys
          </span>
          <button
            type="button"
            aria-label="Steer right"
            onPointerDown={(e) => {
              e.stopPropagation();
              steerRef.current = 1;
            }}
            onPointerUp={() => (steerRef.current = 0)}
            onPointerLeave={() => (steerRef.current = 0)}
            onPointerCancel={() => (steerRef.current = 0)}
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
              {status === 'won' ? 'Harbor Reached!' : 'Vessel Damaged'}
            </h3>
            <p className="mt-2 text-xs text-[#b5ae9e]">
              {status === 'won'
                ? 'You steered safely through the waters to your destination.'
                : 'Steer around the rocks and shoals to reach the harbor beacon.'}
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
