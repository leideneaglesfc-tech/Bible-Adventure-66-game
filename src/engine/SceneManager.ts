import * as THREE from 'three';
import { GraphicsQuality } from '../types/game';

/**
 * Recursively disposes every geometry, material, and texture attached to a Three.js Object3D.
 */
function disposeMaterial(mat: THREE.Material): void {
  const rec = mat as unknown as Record<string, unknown>;
  const textureKeys = [
    'map',
    'normalMap',
    'roughnessMap',
    'metalnessMap',
    'emissiveMap',
    'aoMap',
    'bumpMap',
    'alphaMap',
    'lightMap',
    'envMap',
    'displacementMap',
  ];
  for (const key of textureKeys) {
    const val = rec[key];
    if (val && val instanceof THREE.Texture) {
      val.dispose();
    }
  }
  mat.dispose();
}

export function disposeObject3D(root: THREE.Object3D): void {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry && typeof mesh.geometry.dispose === 'function') {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      if (Array.isArray(mesh.material)) {
        mesh.material.forEach(disposeMaterial);
      } else {
        disposeMaterial(mesh.material);
      }
    }
  });
}

export interface ManagedSceneHandle {
  id: string;
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  isSoftwareGl: boolean;
  dispose: () => void;
}

/**
 * Detects software WebGL renderers (SwiftShader, llvmpipe, etc.) from GPU string.
 */
export function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) return true;
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param));
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

/**
 * Central SceneManager enforcing strict single-active-WebGL lifecycle,
 * mobile pixel-ratio capping (<= 1.5x in Mobile Lite), and full GPU/audio memory cleanup.
 */
class CentralSceneManager {
  private activeHandle: ManagedSceneHandle | null = null;
  private audioCleanupCallbacks = new Set<() => void>();

  public registerAudioCleanup(cb: () => void): () => void {
    this.audioCleanupCallbacks.add(cb);
    return () => {
      this.audioCleanupCallbacks.delete(cb);
    };
  }

  public getQualitySettings(quality: GraphicsQuality, isSoftwareGl: boolean): {
    maxPixelRatio: number;
    enableShadows: boolean;
    enableAntialias: boolean;
    shadowMapSize: number;
    useEnvMap: boolean;
    segmentScale: number;
  } {
    if (isSoftwareGl) {
      return {
        maxPixelRatio: 1,
        enableShadows: false,
        enableAntialias: false,
        shadowMapSize: 512,
        useEnvMap: true,
        segmentScale: 0.75,
      };
    }

    if (quality === 'mobile-lite') {
      return {
        maxPixelRatio: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 1.5),
        enableShadows: false,
        enableAntialias: false,
        shadowMapSize: 512,
        useEnvMap: false,
        segmentScale: 0.65,
      };
    }

    return {
      maxPixelRatio: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2),
      enableShadows: true,
      enableAntialias: true,
      shadowMapSize: 2048,
      useEnvMap: true,
      segmentScale: 1,
    };
  }

  public createRenderer(
    container: HTMLElement,
    quality: GraphicsQuality
  ): { renderer: THREE.WebGLRenderer; isSoftwareGl: boolean; settings: ReturnType<CentralSceneManager['getQualitySettings']> } {
    const isSoftwareGl = detectSoftwareWebGL();
    const settings = this.getQualitySettings(quality, isSoftwareGl);

    const renderer = new THREE.WebGLRenderer({
      antialias: settings.enableAntialias,
      powerPreference: quality === 'mobile-lite' ? 'low-power' : 'high-performance',
      preserveDrawingBuffer: false,
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(settings.maxPixelRatio);
    renderer.setSize(container.clientWidth, Math.max(1, container.clientHeight));
    renderer.shadowMap.enabled = settings.enableShadows;
    if (settings.enableShadows) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    container.appendChild(renderer.domElement);
    return { renderer, isSoftwareGl, settings };
  }

  public registerScene(
    id: string,
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    isSoftwareGl: boolean,
    onExtraDispose?: () => void
  ): ManagedSceneHandle {
    // Strictly guarantee only ONE live WebGL scene exists at any time (prevents mobile context loss!)
    if (this.activeHandle && this.activeHandle.id !== id) {
      this.disposeActiveScene();
    } else if (this.activeHandle) {
      this.disposeActiveScene();
    }

    let alreadyDisposed = false;
    const handle: ManagedSceneHandle = {
      id,
      renderer,
      scene,
      isSoftwareGl,
      dispose: () => {
        if (alreadyDisposed) return;
        alreadyDisposed = true;
        if (onExtraDispose) {
          try {
            onExtraDispose();
          } catch {
            // ignore extra dispose error
          }
        }
        disposeObject3D(scene);
        if (scene.environment instanceof THREE.Texture) {
          scene.environment.dispose();
          scene.environment = null;
        }
        if (scene.background instanceof THREE.Texture) {
          scene.background.dispose();
        }
        renderer.renderLists.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
        if (this.activeHandle === handle) {
          this.activeHandle = null;
        }
      },
    };

    this.activeHandle = handle;
    return handle;
  }

  public disposeActiveScene(): void {
    if (this.activeHandle) {
      const h = this.activeHandle;
      this.activeHandle = null;
      h.dispose();
    }
  }

  public releaseAllMedia(): void {
    this.disposeActiveScene();
    this.audioCleanupCallbacks.forEach((cb) => {
      try {
        cb();
      } catch {
        // ignore audio cleanup error
      }
    });
  }

  public getActiveSceneId(): string | null {
    return this.activeHandle?.id ?? null;
  }
}

export const SceneManager = new CentralSceneManager();
