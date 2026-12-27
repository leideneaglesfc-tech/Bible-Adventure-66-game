import * as THREE from 'three';
import { RelicType } from '../types/game';

export interface BuiltRelic {
  group: THREE.Group;
  relicPivot: THREE.Group;
  haloRing: THREE.Mesh;
  sparkles: THREE.Points;
  setCollectedVisual: (collected: boolean) => void;
}

/**
 * Builds a compact, handcrafted 3D hidden collectible sculpture (unique per RelicType)
 * designed to sit tucked beside boulders, trees, or scenic coves in every chapter world.
 */
export function buildHiddenRelicMesh(
  relicType: RelicType,
  colorHex: string,
  alreadyCollected: boolean,
  isHighDetail: boolean,
  enableShadows: boolean
): BuiltRelic {
  const group = new THREE.Group();

  // Subtle low stone cairn base so the relic feels grounded and discoverable
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.56, 0.24, 7),
    new THREE.MeshStandardMaterial({
      color: 0x6f695d,
      roughness: 0.92,
      metalness: 0.05,
    })
  );
  base.position.y = 0.12;
  base.castShadow = enableShadows;
  base.receiveShadow = enableShadows;
  group.add(base);

  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.55, 0.032, 8, 22),
    new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: alreadyCollected ? 0.15 : 0.62,
      depthWrite: false,
    })
  );
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.y = 0.26;
  group.add(haloRing);

  const relicPivot = new THREE.Group();
  relicPivot.position.y = 0.88;
  group.add(relicPivot);

  const metalMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: alreadyCollected ? 0.08 : 0.72,
    roughness: 0.22,
    metalness: 0.78,
    transparent: alreadyCollected,
    opacity: alreadyCollected ? 0.35 : 1.0,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xf4ead2,
    emissive: colorHex,
    emissiveIntensity: alreadyCollected ? 0.05 : 0.38,
    roughness: 0.35,
    metalness: 0.25,
    transparent: alreadyCollected,
    opacity: alreadyCollected ? 0.35 : 1.0,
  });

  switch (relicType) {
    case 'golden_scroll': {
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.06), accentMat);
      const rollL = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.44, 10), metalMat);
      rollL.position.x = -0.25;
      const rollR = rollL.clone();
      rollR.position.x = 0.25;
      relicPivot.add(sheet, rollL, rollR);
      break;
    }
    case 'olive_branch': {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.72, 6), metalMat);
      stem.rotation.z = 0.38;
      relicPivot.add(stem);
      for (let i = 0; i < 6; i++) {
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), accentMat);
        leaf.scale.set(1.6, 0.45, 0.75);
        const side = i % 2 === 0 ? 1 : -1;
        leaf.position.set(side * 0.14 - (i - 2.5) * 0.04, -0.18 + i * 0.09, 0);
        leaf.rotation.z = side * 0.55;
        relicPivot.add(leaf);
      }
      break;
    }
    case 'oil_lamp': {
      const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), metalMat);
      bowl.scale.set(1.25, 0.55, 0.9);
      const spout = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 8), metalMat);
      spout.rotation.z = -Math.PI / 2;
      spout.position.set(0.26, 0.03, 0);
      const flame = new THREE.Mesh(
        new THREE.ConeGeometry(0.075, 0.22, 8),
        new THREE.MeshBasicMaterial({
          color: 0xffe296,
          transparent: alreadyCollected,
          opacity: alreadyCollected ? 0.25 : 0.95,
        })
      );
      flame.position.set(0.37, 0.14, 0);
      relicPivot.add(bowl, spout, flame);
      break;
    }
    case 'clay_vessel': {
      const profile = [
        new THREE.Vector2(0.12, -0.28),
        new THREE.Vector2(0.24, -0.05),
        new THREE.Vector2(0.18, 0.16),
        new THREE.Vector2(0.1, 0.24),
        new THREE.Vector2(0.15, 0.3),
      ];
      const jar = new THREE.Mesh(new THREE.LatheGeometry(profile, 14), metalMat);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 6, 14), accentMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.29;
      relicPivot.add(jar, rim);
      break;
    }
    case 'bronze_compass': {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 16), metalMat);
      disc.rotation.x = Math.PI / 2;
      const needle = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), accentMat);
      needle.scale.set(0.55, 1.9, 0.35);
      needle.position.z = 0.05;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.31, 0.03, 8, 18), metalMat);
      relicPivot.add(disc, ring, needle);
      break;
    }
    case 'shepherd_harp': {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 8, 16, Math.PI * 1.25), metalMat);
      arch.rotation.z = -0.35;
      const baseBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.08), metalMat);
      baseBar.position.y = -0.18;
      relicPivot.add(arch, baseBar);
      for (let i = 0; i < 3; i++) {
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.36, 4), accentMat);
        s.position.set(-0.08 + i * 0.08, 0.0, 0);
        relicPivot.add(s);
      }
      break;
    }
    case 'pearl_signet': {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 8, 18), metalMat);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), accentMat);
      pearl.position.y = 0.24;
      relicPivot.add(band, pearl);
      break;
    }
    case 'silver_key': {
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 14), metalMat);
      bow.position.y = 0.22;
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.52, 8), metalMat);
      shaft.position.y = -0.14;
      const tooth1 = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.04), accentMat);
      tooth1.position.set(0.07, -0.3, 0);
      const tooth2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.045, 0.04), accentMat);
      tooth2.position.set(0.055, -0.22, 0);
      relicPivot.add(bow, shaft, tooth1, tooth2);
      break;
    }
  }

  // Delicate sparkle particles (subtle enough to stay a fun hidden discovery)
  const spCount = isHighDetail ? 14 : 8;
  const spPos = new Float32Array(spCount * 3);
  for (let i = 0; i < spCount; i++) {
    const a = (i / spCount) * Math.PI * 2;
    const r = 0.42 + (i % 3) * 0.14;
    spPos[i * 3] = Math.cos(a) * r;
    spPos[i * 3 + 1] = 0.35 + (i / spCount) * 1.15;
    spPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const spGeo = new THREE.BufferGeometry();
  spGeo.setAttribute('position', new THREE.BufferAttribute(spPos, 3));
  const spMat = new THREE.PointsMaterial({
    color: colorHex,
    size: isHighDetail ? 0.16 : 0.14,
    transparent: true,
    opacity: alreadyCollected ? 0.0 : 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sparkles = new THREE.Points(spGeo, spMat);
  sparkles.frustumCulled = false;
  group.add(sparkles);

  const setCollectedVisual = (collected: boolean) => {
    metalMat.emissiveIntensity = collected ? 0.08 : 0.72;
    metalMat.transparent = collected;
    metalMat.opacity = collected ? 0.35 : 1.0;
    accentMat.emissiveIntensity = collected ? 0.05 : 0.38;
    accentMat.transparent = collected;
    accentMat.opacity = collected ? 0.35 : 1.0;
    (haloRing.material as THREE.MeshBasicMaterial).opacity = collected ? 0.15 : 0.62;
    spMat.opacity = collected ? 0.0 : 0.85;
  };

  return { group, relicPivot, haloRing, sparkles, setCollectedVisual };
}
