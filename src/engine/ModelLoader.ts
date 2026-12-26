import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { clone as cloneSkeleton } from 'three/addons/utils/SkeletonUtils.js';
import { disposeObject3D } from './SceneManager';

export type ModelAssetKey = 'player' | 'npc' | 'tree' | 'animal' | 'beacon';
export type ActorAnimState = 'idle' | 'walk' | 'wave' | 'open';

export interface LoadedModelTemplate {
  key: ModelAssetKey;
  scene: THREE.Group;
  animations: THREE.AnimationClip[];
  height: number;
}

export interface SkinnedActorController {
  root: THREE.Group;
  mixer: THREE.AnimationMixer | null;
  hasClips: boolean;
  setState: (state: ActorAnimState, fadeSeconds?: number) => void;
  update: (dt: number) => void;
  dispose: () => void;
}

const DEFAULT_MODEL_PATHS: Record<ModelAssetKey, string> = {
  player: '/models/player.glb',
  npc: '/models/npc.glb',
  tree: '/models/tree.glb',
  animal: '/models/animal.glb',
  beacon: '/models/beacon.glb',
};

const ANIM_ALIASES: Record<ActorAnimState, string[]> = {
  idle: ['idle', 'stand', 'breath', 'rest'],
  walk: ['walk', 'run', 'move', 'jog', 'stride', 'trot'],
  wave: ['wave', 'greet', 'talk', 'hello', 'cheer', 'celebrate'],
  open: ['open', 'activate', 'spin', 'pulse', 'reveal', 'action'],
};

/**
 * Checks whether a /public/models/<name>.glb file actually exists and starts with
 * valid glTF/GLB magic bytes (preventing Vite/Express SPA index.html fallbacks from throwing).
 */
async function probeValidGlb(url: string): Promise<ArrayBuffer | null> {
  if (typeof fetch !== 'function') return null;
  try {
    const res = await fetch(url, { cache: 'force-cache' });
    if (!res.ok) return null;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html') || contentType.includes('text/plain')) {
      return null;
    }
    const buf = await res.arrayBuffer();
    if (buf.byteLength < 12) return null;
    const view = new Uint8Array(buf, 0, 4);
    // Binary GLB magic header = "glTF" (0x67, 0x6C, 0x54, 0x46)
    const isGlbMagic =
      view[0] === 0x67 && view[1] === 0x6c && view[2] === 0x54 && view[3] === 0x46;
    if (!isGlbMagic) return null;
    return buf;
  } catch {
    return null;
  }
}

function findMatchingClip(
  clips: THREE.AnimationClip[],
  state: ActorAnimState
): THREE.AnimationClip | null {
  if (clips.length === 0) return null;
  const aliases = ANIM_ALIASES[state];
  for (const alias of aliases) {
    const exact = clips.find((c) => c.name.toLowerCase() === alias);
    if (exact) return exact;
  }
  for (const alias of aliases) {
    const partial = clips.find((c) => c.name.toLowerCase().includes(alias));
    if (partial) return partial;
  }
  return state === 'idle' ? clips[0] : null;
}

class CentralModelLoader {
  private gltfLoader: GLTFLoader | null = null;
  private dracoLoader: DRACOLoader | null = null;
  private cache = new Map<ModelAssetKey, LoadedModelTemplate | null>();
  private inflight = new Map<ModelAssetKey, Promise<LoadedModelTemplate | null>>();

  private ensureLoaders(): GLTFLoader {
    if (!this.gltfLoader) {
      this.dracoLoader = new DRACOLoader();
      this.dracoLoader.setDecoderPath(
        'https://www.gstatic.com/draco/versioned/decoders/1.5.7/'
      );
      this.gltfLoader = new GLTFLoader();
      this.gltfLoader.setDRACOLoader(this.dracoLoader);
    }
    return this.gltfLoader;
  }

  /**
   * Attempts to load and cache a custom .glb asset from /public/models/.
   * Returns null silently if the file is not yet provided so procedural fallbacks keep working seamlessly.
   */
  public async loadTemplate(
    key: ModelAssetKey,
    customUrl?: string
  ): Promise<LoadedModelTemplate | null> {
    if (this.cache.has(key)) {
      return this.cache.get(key) ?? null;
    }
    const existing = this.inflight.get(key);
    if (existing) return existing;

    const url = customUrl ?? DEFAULT_MODEL_PATHS[key];
    const promise = (async () => {
      const buffer = await probeValidGlb(url);
      if (!buffer) {
        this.cache.set(key, null);
        return null;
      }

      try {
        const loader = this.ensureLoaders();
        const gltf = await new Promise<GLTF>((resolve, reject) => {
          loader.parse(buffer, '', resolve, reject);
        });

        // Compute normalized bounding height
        const box = new THREE.Box3().setFromObject(gltf.scene);
        const size = new THREE.Vector3();
        box.getSize(size);
        const template: LoadedModelTemplate = {
          key,
          scene: gltf.scene,
          animations: gltf.animations ?? [],
          height: Math.max(0.01, size.y),
        };
        this.cache.set(key, template);
        return template;
      } catch {
        this.cache.set(key, null);
        return null;
      } finally {
        this.inflight.delete(key);
      }
    })();

    this.inflight.set(key, promise);
    return promise;
  }

  /**
   * Instantiates a cloned skeletal/static actor from a cached .glb template,
   * grounded flush at y = 0 and scaled to targetHeight.
   */
  public async instantiateActor(
    key: ModelAssetKey,
    opts: {
      targetHeight: number;
      castShadow: boolean;
      receiveShadow?: boolean;
      initialState?: ActorAnimState;
    }
  ): Promise<SkinnedActorController | null> {
    const template = await this.loadTemplate(key);
    if (!template) return null;

    const cloned = cloneSkeleton(template.scene) as THREE.Group;
    const scale = opts.targetHeight / template.height;
    cloned.scale.setScalar(scale);

    // Ground the cloned mesh strictly flush at y = 0
    const box = new THREE.Box3().setFromObject(cloned);
    cloned.position.y -= box.min.y;

    cloned.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = opts.castShadow;
        mesh.receiveShadow = opts.receiveShadow ?? opts.castShadow;
      }
    });

    const root = new THREE.Group();
    root.add(cloned);

    let mixer: THREE.AnimationMixer | null = null;
    const actions = new Map<ActorAnimState, THREE.AnimationAction>();
    let currentState: ActorAnimState | null = null;

    if (template.animations.length > 0) {
      mixer = new THREE.AnimationMixer(cloned);
      (['idle', 'walk', 'wave', 'open'] as ActorAnimState[]).forEach((state) => {
        const clip = findMatchingClip(template.animations, state);
        if (clip) {
          const action = mixer!.clipAction(clip);
          if (state === 'wave' || state === 'open') {
            action.setLoop(THREE.LoopOnce, 1);
            action.clampWhenFinished = true;
          } else {
            action.setLoop(THREE.LoopRepeat, Infinity);
          }
          actions.set(state, action);
        }
      });
    }

    const setState = (next: ActorAnimState, fadeSeconds = 0.24) => {
      if (!mixer || currentState === next) return;
      const nextAction = actions.get(next) ?? actions.get('idle');
      if (!nextAction) return;

      const prevAction = currentState ? actions.get(currentState) : null;
      nextAction.reset().fadeIn(fadeSeconds).play();
      if (prevAction && prevAction !== nextAction) {
        prevAction.fadeOut(fadeSeconds);
      }
      currentState = next;
    };

    if (actions.size > 0) {
      setState(opts.initialState ?? 'idle', 0.01);
    }

    return {
      root,
      mixer,
      hasClips: actions.size > 0,
      setState,
      update: (dt: number) => {
        if (mixer) mixer.update(dt);
      },
      dispose: () => {
        if (mixer) {
          mixer.stopAllAction();
          mixer.uncacheRoot(cloned);
        }
        disposeObject3D(root);
      },
    };
  }

  /**
   * Releases cached templates & DRACOLoader worker resources cleanly.
   */
  public disposeAll(): void {
    this.cache.forEach((tpl) => {
      if (tpl) {
        disposeObject3D(tpl.scene);
      }
    });
    this.cache.clear();
    this.inflight.clear();
    if (this.dracoLoader) {
      this.dracoLoader.dispose();
      this.dracoLoader = null;
    }
    this.gltfLoader = null;
  }
}

export const ModelLoader = new CentralModelLoader();
