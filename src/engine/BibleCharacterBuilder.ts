import * as THREE from 'three';
import type { BibleCharacterSpec } from '../data/bookCharacterMap';
import { DetailedHumanRig, buildDetailedHuman } from './ProceduralActors';

export interface BibleCharacterOptions {
  isHighDetail: boolean;
  castShadow: boolean;
  /** Optional scale multiplier (defaults to 1.0) */
  scale?: number;
}

export interface BibleCharacter {
  id: string;
  label: string;
  greeting?: string;
  group: THREE.Group;
  rig: DetailedHumanRig;
  /** Per-frame update with walk cycle, breathing idle, and expressive waving. */
  update: (delta: number, isMoving: boolean, isWaving?: boolean) => void;
  /** Disposes all geometries, materials, and canvas textures owned by this character. */
  dispose: () => void;
}

/**
 * Builds an anatomically sculpted, grounded (y = 0) biblical character with
 * smooth procedural walk, breathing idle, and waving animations plus clean disposal.
 */
export function createBibleCharacter(
  spec: BibleCharacterSpec,
  options: BibleCharacterOptions
): BibleCharacter {
  const rig = buildDetailedHuman({
    build: spec.build,
    robeHex: spec.robeHex,
    cloakHex: spec.cloakHex,
    sashHex: spec.sashHex,
    skinHex: spec.skinHex,
    hairHex: spec.hairHex,
    prop: spec.prop,
    isTraveler: spec.isTraveler,
    isHighDetail: options.isHighDetail,
    castShadow: options.castShadow,
  });

  if (options.scale && options.scale !== 1) {
    rig.group.scale.setScalar(options.scale);
  }

  let walkPhase = 0;
  let idleTime = Math.random() * Math.PI * 2;
  let waveBlend = 0;
  let moveBlend = 0;
  let disposed = false;

  const update = (delta: number, isMoving: boolean, isWaving = false): void => {
    if (disposed) return;
    const dt = Math.min(0.05, Math.max(0, delta));
    idleTime += dt;

    const targetMove = isMoving ? 1 : 0;
    const targetWave = isWaving ? 1 : 0;
    moveBlend = THREE.MathUtils.damp(moveBlend, targetMove, 10, dt);
    waveBlend = THREE.MathUtils.damp(waveBlend, targetWave, 9, dt);

    if (isMoving) {
      walkPhase += dt * 7.8;
    }

    const swing = Math.sin(walkPhase) * 0.54 * moveBlend;
    const bob = Math.abs(Math.sin(walkPhase)) * 0.045 * moveBlend;

    // Legs & natural torso bounce while walking
    rig.leftLeg.rotation.x = swing;
    rig.rightLeg.rotation.x = -swing;
    rig.torsoGroup.position.y = 0.88 + bob;

    // Breathing idle scale
    const breath = Math.sin(idleTime * 2.15);
    rig.torsoGroup.scale.set(
      1 + breath * 0.014,
      1 + breath * 0.011,
      1 + breath * 0.018
    );

    // Subtle head glance / nod while waving or walking
    rig.headGroup.rotation.x = breath * 0.025 + waveBlend * -0.06;
    rig.headGroup.rotation.z = waveBlend * Math.sin(idleTime * 3.1) * 0.07;

    // Left arm swings opposite right leg
    rig.leftArm.rotation.x = -swing * 0.82;
    rig.leftArm.rotation.z = -0.06 - waveBlend * 0.04;

    // Right arm blends smoothly between walk/carry pose and friendly raised wave
    const walkRightX = swing * 0.45 - 0.12;
    const waveRightX = -2.35 + Math.sin(idleTime * 9.5) * 0.16;
    const waveRightZ = 0.36 + Math.sin(idleTime * 9.5) * 0.28;
    rig.rightArm.rotation.x = THREE.MathUtils.lerp(walkRightX, waveRightX, waveBlend);
    rig.rightArm.rotation.z = THREE.MathUtils.lerp(0.06, waveRightZ, waveBlend);

    // Flowing cloak sway with movement & gentle ambient breeze
    if (rig.cloak) {
      rig.cloak.rotation.x =
        0.08 + moveBlend * 0.22 + Math.sin(idleTime * 3.0) * 0.04;
    }
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    const seenGeo = new Set<THREE.BufferGeometry>();
    const seenMat = new Set<THREE.Material>();
    const seenTex = new Set<THREE.Texture>();

    rig.group.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.geometry && !seenGeo.has(mesh.geometry)) {
        seenGeo.add(mesh.geometry);
        mesh.geometry.dispose();
      }
      if (mesh.material) {
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (seenMat.has(m)) return;
          seenMat.add(m);
          const std = m as THREE.MeshStandardMaterial;
          if (std.map && !seenTex.has(std.map)) {
            seenTex.add(std.map);
            std.map.dispose();
          }
          if (std.bumpMap && !seenTex.has(std.bumpMap)) {
            seenTex.add(std.bumpMap);
            std.bumpMap.dispose();
          }
          if (std.normalMap && !seenTex.has(std.normalMap)) {
            seenTex.add(std.normalMap);
            std.normalMap.dispose();
          }
          m.dispose();
        });
      }
    });

    if (rig.group.parent) {
      rig.group.parent.remove(rig.group);
    }
  };

  return {
    id: spec.id,
    label: spec.label,
    greeting: spec.greeting,
    group: rig.group,
    rig,
    update,
    dispose,
  };
}
