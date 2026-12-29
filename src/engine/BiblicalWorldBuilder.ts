import * as THREE from 'three';
import {
  TerrainBiome,
  createBarkPBR,
  createBiomeTerrainTextures,
  createPlasterBrickPBR,
  createStoneMasonryPBR,
} from './ProceduralTextures';

export type BiblicalEra =
  | 'eden'          // Genesis 1–3 (Lush gardens, four rivers, fruit trees, golden mist)
  | 'patriarchs'    // Genesis 4–50 & Job (Dunes, oasis palms, Bedouin tents, stone altars)
  | 'exodus'        // Exodus – Deuteronomy (Red Sea cliffs, desert tabernacle, pillars)
  | 'kingdom'       // Joshua – Chronicles (Walled Jerusalem, Solomon's Temple, cedar trees)
  | 'prophets'      // Isaiah – Malachi (Ancient Babylon/Nineveh mudbrick arches & terraces)
  | 'gospels'       // Matthew – Acts (Galilean stone villages, Synagogue pillars, Sea of Galilee)
  | 'revelation';   // Romans – Revelation (Radiant jasper walls, golden streets, crystal river)

export interface BiblicalCollider {
  x: number;
  z: number;
  radius: number;
}

export interface BiblicalTreePlacement {
  x: number;
  y: number;
  z: number;
  s: number;
  rot: number;
}

export interface BiblicalWorldOptions {
  customGroundHeightAt?: (x: number, z: number) => number;
  terrainBiome?: string;
  waterLevel?: number;
  terrainStartHex?: number;
  terrainEndHex?: number;
  shoreHex?: number;
  startBarren?: boolean;
  initialFoliageGrowth?: number;
  excludeZones?: { x: number; z: number; radius: number }[];
  seed?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
  maxAnisotropy?: number;
}

export interface WorldBuildResult {
  group: THREE.Group;
  root: THREE.Group;
  treePositions: BiblicalTreePlacement[];
  treeColliders: BiblicalCollider[];
  rockColliders: BiblicalCollider[];
  setFoliageGrowth: (t: number) => void;
  setTerrainMix: (mix: number) => void;
  setTreesVisible: (visible: boolean) => void;
  update: (elapsed: number) => void;
  dispose: () => void;
}

function makeSeededRand(seedInit: number): () => number {
  let s = seedInit >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function getEraFromBook(bookNumber: number, chapter = 1): BiblicalEra {
  if (bookNumber === 1 && chapter <= 3) return 'eden';
  if (bookNumber === 1 || bookNumber === 18) return 'patriarchs';
  if (bookNumber >= 2 && bookNumber <= 5) return 'exodus';
  if (bookNumber >= 6 && bookNumber <= 22) return 'kingdom';
  if (bookNumber >= 23 && bookNumber <= 39) return 'prophets';
  if (bookNumber >= 40 && bookNumber <= 44) return 'gospels';
  return 'revelation';
}

function resolveTerrainBiome(era: BiblicalEra, custom?: string): TerrainBiome {
  if (
    custom === 'creation_island' ||
    custom === 'eden_garden' ||
    custom === 'flood_waters' ||
    custom === 'babel_plain' ||
    custom === 'pastoral_hills' ||
    custom === 'desert_exodus' ||
    custom === 'temple_citadel' ||
    custom === 'galilee_coast' ||
    custom === 'heavenly_city' ||
    custom === 'volcanic_ash' ||
    custom === 'egypt_courtyard' ||
    custom === 'twilight_highland'
  ) {
    return custom;
  }
  switch (era) {
    case 'eden':
      return 'eden_garden';
    case 'exodus':
      return 'desert_exodus';
    case 'kingdom':
      return 'temple_citadel';
    case 'prophets':
      return 'babel_plain';
    case 'gospels':
      return 'galilee_coast';
    case 'revelation':
      return 'heavenly_city';
    default:
      return 'pastoral_hills';
  }
}

export function buildBiblicalWorld(
  era: BiblicalEra,
  isPCMode: boolean,
  options: BiblicalWorldOptions = {}
): WorldBuildResult {
  const group = new THREE.Group();
  const disposables: { dispose: () => void }[] = [];
  const rand = makeSeededRand(options.seed ?? 1337);
  const aniso = options.maxAnisotropy ?? (isPCMode ? 8 : 2);
  const castShadow = options.castShadow ?? isPCMode;
  const receiveShadow = options.receiveShadow ?? isPCMode;
  const waterLevel = options.waterLevel ?? -0.15;

  const biome = resolveTerrainBiome(era, options.terrainBiome);

  // 1. Paired Procedural Albedo (SRGB) + Linear Bump Maps
  const terrainPBR = createBiomeTerrainTextures(biome, isPCMode, aniso);
  disposables.push(terrainPBR);

  const barkPBR = createBarkPBR(isPCMode, Math.min(4, aniso));
  disposables.push(barkPBR);

  const stoneHex =
    era === 'revelation'
      ? '#ece6d8'
      : era === 'exodus' || era === 'prophets'
      ? '#c6a276'
      : '#bdb19c';
  const stonePBR = createStoneMasonryPBR(stoneHex, isPCMode, Math.min(4, aniso), 2, 2);
  disposables.push(stonePBR);

  const plasterPBR = createPlasterBrickPBR(
    era === 'revelation' ? '#f5efe2' : era === 'prophets' ? '#caa57c' : '#d8cab2',
    isPCMode
  );
  disposables.push(plasterPBR);

  // 2. Sculpted Multi-Height Terrain with Vertex Color Elevation & Shoreline Blending
  const segments = isPCMode ? 80 : 32;
  const terrainSize = 140;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, segments, segments);
  terrainGeo.rotateX(-Math.PI / 2);

  const pos = terrainGeo.attributes.position as THREE.BufferAttribute;
  const defaultLandColor =
    biome === 'desert_exodus'
      ? 0xd6b076
      : biome === 'babel_plain'
      ? 0xc4a274
      : biome === 'eden_garden'
      ? 0x4b8f48
      : biome === 'heavenly_city'
      ? 0xe2ddd2
      : biome === 'temple_citadel'
      ? 0xbba988
      : biome === 'galilee_coast'
      ? 0x5c8b4e
      : biome === 'volcanic_ash'
      ? 0x54463e
      : biome === 'egypt_courtyard'
      ? 0xd6bc88
      : biome === 'twilight_highland'
      ? 0x69786b
      : 0x5f8c4a;

  const endColor = new THREE.Color(options.terrainEndHex ?? defaultLandColor);
  const startColor = new THREE.Color(options.terrainStartHex ?? 0x8f826f);
  const shoreColor = new THREE.Color(options.shoreHex ?? 0xd8c39a);
  const crestColor =
    biome === 'heavenly_city'
      ? new THREE.Color(0xf6f0df)
      : biome === 'desert_exodus' || biome === 'egypt_courtyard'
      ? new THREE.Color(0xe6cb9c)
      : biome === 'babel_plain'
      ? new THREE.Color(0xd2b58b)
      : biome === 'volcanic_ash'
      ? new THREE.Color(0x7c5544)
      : biome === 'twilight_highland'
      ? new THREE.Color(0x9aa6b0)
      : new THREE.Color(endColor).lerp(new THREE.Color(0xc4b898), 0.32);
  const deepBedColor = new THREE.Color(shoreColor).multiplyScalar(0.62);

  const colors = new Float32Array(pos.count * 3);
  const tmpColor = new THREE.Color();

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    let y = 0;
    if (options.customGroundHeightAt) {
      y = options.customGroundHeightAt(x, z);
    } else {
      const distFromCenter = Math.hypot(x, z);
      const edgeFactor = Math.max(0, (distFromCenter - 14) / 30);
      y =
        (Math.sin(x * 0.08) * Math.cos(z * 0.08) * 3.2 +
          Math.sin(x * 0.18 + z * 0.14) * 1.1) *
        edgeFactor;
    }
    pos.setY(i, y);

    // Subtle organic variation via deterministic trig noise
    const patch = Math.sin(x * 0.23 + z * 0.17) * 0.5 + Math.cos(x * 0.14 - z * 0.28) * 0.5;
    const hRel = y - waterLevel;
    if (hRel < -0.15) {
      tmpColor.copy(deepBedColor);
    } else if (hRel < 0.38) {
      const t = THREE.MathUtils.clamp((hRel + 0.15) / 0.53, 0, 1);
      tmpColor.copy(deepBedColor).lerp(shoreColor, t);
    } else if (hRel < 1.05) {
      const t = THREE.MathUtils.clamp((hRel - 0.38) / 0.67, 0, 1);
      tmpColor.copy(shoreColor).lerp(endColor, t);
    } else {
      const t = THREE.MathUtils.clamp((hRel - 1.05) / 1.55, 0, 1);
      tmpColor.copy(endColor).lerp(crestColor, t * 0.45);
    }

    // Add gentle natural mottling
    const lumShift = 1 + patch * 0.055;
    tmpColor.multiplyScalar(lumShift);
    colors[i * 3] = tmpColor.r;
    colors[i * 3 + 1] = tmpColor.g;
    colors[i * 3 + 2] = tmpColor.b;
  }

  terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    color: options.startBarren ? startColor.clone() : new THREE.Color(0xffffff),
    map: terrainPBR.albedo,
    bumpMap: terrainPBR.bump,
    bumpScale:
      biome === 'desert_exodus' || biome === 'volcanic_ash'
        ? 0.4
        : biome === 'temple_citadel' || biome === 'egypt_courtyard'
        ? 0.18
        : 0.28,
    vertexColors: true,
    roughness:
      biome === 'heavenly_city'
        ? 0.44
        : biome === 'egypt_courtyard'
        ? 0.62
        : biome === 'desert_exodus' || biome === 'volcanic_ash'
        ? 0.94
        : 0.88,
    metalness: biome === 'heavenly_city' ? 0.16 : biome === 'egypt_courtyard' ? 0.08 : 0.02,
  });

  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = receiveShadow;
  group.add(terrain);

  // 3. Era-Appropriate Composite Trees (Date Palms, Mediterranean Cypress, Olive/Oak)
  const barkMat = new THREE.MeshStandardMaterial({
    color: 0x6f5136,
    map: barkPBR.map,
    bumpMap: barkPBR.bumpMap,
    bumpScale: 0.22,
    roughness: 0.92,
  });
  const palmTrunkMat = new THREE.MeshStandardMaterial({
    color: 0x8b6b49,
    map: barkPBR.map,
    bumpMap: barkPBR.bumpMap,
    bumpScale: 0.34,
    roughness: 0.94,
  });

  const foliagePalettes =
    biome === 'eden_garden'
      ? [0x2e7d34, 0x3b8f3f, 0x4da249, 0x63ad4a]
      : biome === 'desert_exodus' || biome === 'babel_plain' || biome === 'egypt_courtyard'
      ? [0x587f3d, 0x678d42, 0x4d7337]
      : biome === 'volcanic_ash'
      ? [0x5c5346, 0x6c5844, 0x4e463d]
      : biome === 'twilight_highland'
      ? [0x3d5c50, 0x4a6b59, 0x324d43]
      : biome === 'temple_citadel'
      ? [0x335d34, 0x3e6b3a, 0x4e7944]
      : biome === 'heavenly_city'
      ? [0x46885b, 0x5ea373, 0x7cb88c]
      : [0x4c783c, 0x5e8648, 0x709158, 0x456e39];

  const foliageMats = foliagePalettes.map(
    (hex) =>
      new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.78,
        metalness: 0.02,
      })
  );
  const blossomMat = new THREE.MeshStandardMaterial({
    color: 0xf6c9d2,
    roughness: 0.72,
  });
  const dateFruitMat = new THREE.MeshStandardMaterial({
    color: 0xc27b2c,
    roughness: 0.65,
  });

  const treesGroup = new THREE.Group();
  group.add(treesGroup);
  const treeMeshes: { mesh: THREE.Group; baseScale: number; swayPhase: number }[] = [];
  const treePositions: BiblicalTreePlacement[] = [];
  const treeColliders: BiblicalCollider[] = [];
  const rockColliders: BiblicalCollider[] = [];

  const getGroundY = (x: number, z: number) =>
    options.customGroundHeightAt ? options.customGroundHeightAt(x, z) : 0;

  const createDatePalm = (x: number, z: number, scale: number, rot: number) => {
    const palm = new THREE.Group();
    const lean = 0.25 + rand() * 0.45;
    const segs = isPCMode ? 6 : 4;
    const totalH = 4.6 * scale;
    let cx = 0;
    let cy = 0;

    for (let s = 0; s < segs; s++) {
      const t = s / segs;
      const segH = (totalH / segs) * 1.12;
      const rBot = (0.28 - t * 0.09) * scale;
      const rTop = (0.24 - t * 0.08) * scale;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(rTop, rBot, segH, isPCMode ? 9 : 6),
        palmTrunkMat
      );
      const nextX = Math.pow(t + 1 / segs, 1.45) * lean * scale;
      const tilt = Math.atan2(nextX - cx, segH);
      seg.position.set((cx + nextX) * 0.5, cy + segH * 0.46, 0);
      seg.rotation.z = -tilt;
      seg.castShadow = castShadow;
      palm.add(seg);
      cx = nextX;
      cy += totalH / segs;
    }

    // Dates cluster
    const dates = new THREE.Mesh(new THREE.SphereGeometry(0.24 * scale, 7, 6), dateFruitMat);
    dates.position.set(cx, cy - 0.12 * scale, 0);
    palm.add(dates);

    // Radiating arching palm fronds
    const frondCount = isPCMode ? 8 : 6;
    const frondMat = foliageMats[Math.floor(rand() * foliageMats.length)];
    for (let f = 0; f < frondCount; f++) {
      const ang = (f / frondCount) * Math.PI * 2 + rand() * 0.25;
      const frondGroup = new THREE.Group();
      frondGroup.position.set(cx, cy + 0.05 * scale, 0);
      frondGroup.rotation.y = ang;

      const bladeLen = (2.1 + rand() * 0.45) * scale;
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.42 * scale, 0.06 * scale, bladeLen),
        frondMat
      );
      blade.position.set(0, 0.18 * scale, bladeLen * 0.46);
      blade.rotation.x = 0.22;
      blade.castShadow = castShadow;
      frondGroup.add(blade);

      const tip = new THREE.Mesh(
        new THREE.ConeGeometry(0.21 * scale, bladeLen * 0.55, 4),
        frondMat
      );
      tip.rotation.x = Math.PI * 0.62;
      tip.position.set(0, -0.1 * scale, bladeLen * 1.05);
      frondGroup.add(tip);

      palm.add(frondGroup);
    }

    const ty = getGroundY(x, z) - 0.08;
    palm.position.set(x, ty, z);
    palm.rotation.y = rot;
    treesGroup.add(palm);
    treeMeshes.push({ mesh: palm, baseScale: 1, swayPhase: rand() * Math.PI * 2 });
    treePositions.push({ x, y: ty, z, s: scale, rot });
    treeColliders.push({ x, z, radius: 0.42 * scale });
  };

  const createCypressTree = (x: number, z: number, scale: number, rot: number) => {
    const cypress = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14 * scale, 0.22 * scale, 1.4 * scale, 7),
      barkMat
    );
    trunk.position.y = 0.7 * scale;
    trunk.castShadow = castShadow;
    cypress.add(trunk);

    const mat = foliageMats[Math.floor(rand() * foliageMats.length)];
    const lower = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55 * scale, 0.85 * scale, 2.6 * scale, 9),
      mat
    );
    lower.position.y = 2.4 * scale;
    lower.castShadow = castShadow;
    cypress.add(lower);

    const upper = new THREE.Mesh(
      new THREE.ConeGeometry(0.62 * scale, 2.9 * scale, 9),
      mat
    );
    upper.position.y = 4.55 * scale;
    upper.castShadow = castShadow;
    cypress.add(upper);

    const ty = getGroundY(x, z) - 0.08;
    cypress.position.set(x, ty, z);
    cypress.rotation.y = rot;
    treesGroup.add(cypress);
    treeMeshes.push({ mesh: cypress, baseScale: 1, swayPhase: rand() * Math.PI * 2 });
    treePositions.push({ x, y: ty, z, s: scale, rot });
    treeColliders.push({ x, z, radius: 0.42 * scale });
  };

  const createBroadleafTree = (x: number, z: number, scale: number, rot: number) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.17 * scale, 0.34 * scale, 2.7 * scale, isPCMode ? 10 : 7),
      barkMat
    );
    trunk.position.y = 1.35 * scale;
    trunk.castShadow = castShadow;
    tree.add(trunk);

    // Secondary branch fork
    const branch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08 * scale, 0.14 * scale, 1.45 * scale, 6),
      barkMat
    );
    branch.position.set(0.42 * scale, 2.2 * scale, 0.12 * scale);
    branch.rotation.z = -0.62;
    tree.add(branch);

    const baseLeaf = foliageMats[Math.floor(rand() * foliageMats.length)];
    const altLeaf = foliageMats[Math.floor(rand() * foliageMats.length)];
    const clusterOffsets: [number, number, number, number][] = [
      [0, 3.0, 0, 1.4],
      [-0.88, 2.55, 0.38, 1.02],
      [0.86, 2.68, -0.28, 1.08],
      [0.18, 2.48, 0.85, 0.96],
      [-0.22, 3.65, -0.18, 0.92],
    ];
    clusterOffsets.forEach(([ox, oy, oz, r], idx) => {
      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r * scale, isPCMode ? 1 : 0),
        idx % 2 === 0 ? baseLeaf : altLeaf
      );
      crown.scale.set(1.06, 0.82, 1.04);
      crown.position.set(ox * scale, oy * scale, oz * scale);
      crown.castShadow = castShadow;
      tree.add(crown);
    });

    // Subtle fruit/blossom tufts in Eden
    if (biome === 'eden_garden' && rand() > 0.35) {
      for (let b = 0; b < 3; b++) {
        const ba = rand() * Math.PI * 2;
        const blossom = new THREE.Mesh(
          new THREE.SphereGeometry(0.14 * scale, 6, 6),
          blossomMat
        );
        blossom.position.set(
          Math.cos(ba) * 1.15 * scale,
          (2.9 + rand() * 0.65) * scale,
          Math.sin(ba) * 1.15 * scale
        );
        tree.add(blossom);
      }
    }

    const ty = getGroundY(x, z) - 0.1;
    tree.position.set(x, ty, z);
    tree.rotation.y = rot;
    treesGroup.add(tree);
    treeMeshes.push({ mesh: tree, baseScale: 1, swayPhase: rand() * Math.PI * 2 });
    treePositions.push({ x, y: ty, z, s: scale, rot });
    treeColliders.push({ x, z, radius: 0.44 * scale });
  };

  // Populate Scene with Era-Tailored Trees
  const treeCount = isPCMode ? 24 : 12;
  for (let i = 0; i < treeCount; i++) {
    const angle = (i / treeCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
    const radius = 12.8 + (i % 4) * 3.1 + rand() * 1.8;
    const tx = Math.cos(angle) * radius;
    const tz = Math.sin(angle) * radius;
    const ty = getGroundY(tx, tz);
    if (ty < waterLevel + 0.18) continue;

    const blocked = options.excludeZones?.some(
      (z) => Math.hypot(tx - z.x, tz - z.z) < z.radius
    );
    if (blocked) continue;

    const sc = 0.85 + rand() * 0.38;
    const rot = rand() * Math.PI * 2;
    if (biome === 'desert_exodus' || biome === 'babel_plain' || biome === 'egypt_courtyard') {
      createDatePalm(tx, tz, sc, rot);
    } else if (biome === 'volcanic_ash') {
      if (i % 3 === 0) createCypressTree(tx, tz, sc * 0.72, rot);
    } else if (biome === 'twilight_highland') {
      if (i % 2 === 0) createCypressTree(tx, tz, sc, rot);
      else createBroadleafTree(tx, tz, sc * 0.92, rot);
    } else if (biome === 'temple_citadel') {
      if (i % 3 === 0) createBroadleafTree(tx, tz, sc, rot);
      else createCypressTree(tx, tz, sc, rot);
    } else if (biome === 'galilee_coast' || biome === 'pastoral_hills') {
      if (i % 3 === 0) createDatePalm(tx, tz, sc * 0.92, rot);
      else if (i % 5 === 0) createCypressTree(tx, tz, sc * 0.95, rot);
      else createBroadleafTree(tx, tz, sc, rot);
    } else {
      createBroadleafTree(tx, tz, sc, rot);
    }
  }

  // 4. Grounded Faceted Boulders & Limestone Outcrops (with rockColliders)
  const rockMat = new THREE.MeshStandardMaterial({
    color:
      biome === 'desert_exodus' || biome === 'egypt_courtyard'
        ? 0xc49762
        : biome === 'volcanic_ash'
        ? 0x3b3532
        : biome === 'twilight_highland'
        ? 0x7b838c
        : biome === 'heavenly_city'
        ? 0xd9d2c5
        : 0x8e8679,
    map: stonePBR.map,
    bumpMap: stonePBR.bumpMap,
    bumpScale: 0.28,
    roughness: 0.92,
  });
  const rockCount = isPCMode ? 14 : 7;
  for (let i = 0; i < rockCount; i++) {
    const angle = (i / rockCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.25;
    const radius = 9.5 + (i % 3) * 4.5 + rand() * 2.2;
    const rx = Math.cos(angle) * radius;
    const rz = Math.sin(angle) * radius;
    const ry = getGroundY(rx, rz);
    if (ry < waterLevel - 0.05) continue;

    const blocked =
      options.excludeZones?.some((z) => Math.hypot(rx - z.x, rz - z.z) < z.radius + 1.0) ||
      treeColliders.some((t) => Math.hypot(rx - t.x, rz - t.z) < 2.1);
    if (blocked) continue;

    const rScale = 0.55 + rand() * 0.72;
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(rScale, 0),
      rockMat
    );
    rock.scale.set(1.25, 0.72 + rand() * 0.28, 1.05);
    rock.position.set(rx, ry + rScale * 0.24, rz);
    rock.rotation.set(rand() * 0.4, rand() * Math.PI * 2, rand() * 0.35);
    rock.castShadow = castShadow;
    rock.receiveShadow = receiveShadow;
    group.add(rock);
    rockColliders.push({ x: rx, z: rz, radius: rScale * 0.95 });
  }

  // 5. Ancient Biblical City & Temple Architecture (Grounded Plinth, Battlements, Domes, Glowing Windows)
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stonePBR.map,
    bumpMap: stonePBR.bumpMap,
    bumpScale: 0.32,
    roughness: era === 'revelation' ? 0.32 : 0.86,
    metalness: era === 'revelation' ? 0.26 : 0.04,
  });
  const plasterMat = new THREE.MeshStandardMaterial({
    map: plasterPBR.map,
    bumpMap: plasterPBR.bumpMap,
    bumpScale: 0.18,
    roughness: 0.82,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe6bf55,
    roughness: 0.24,
    metalness: 0.84,
  });
  const warmWindowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a8,
    emissive: 0xd99636,
    emissiveIntensity: 0.78,
    roughness: 0.28,
  });

  const buildAncientCityCompound = (cx: number, cz: number) => {
    const city = new THREE.Group();
    const baseY = Math.max(waterLevel + 0.1, getGroundY(cx, cz));

    // Heavy masonry foundation plinth extending below waterline so city never floats
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(20, 4.0, 12.5), stoneMat);
    plinth.position.set(0, -1.8, -1.8);
    plinth.receiveShadow = receiveShadow;
    city.add(plinth);

    // Fortified Stone Curtain Wall
    const wall = new THREE.Mesh(new THREE.BoxGeometry(16, 4.0, 1.3), stoneMat);
    wall.position.set(0, 2.0, -5.8);
    wall.castShadow = castShadow;
    wall.receiveShadow = receiveShadow;
    city.add(wall);

    // Crenellated battlements along wall top
    for (let bx = -7.0; bx <= 7.0; bx += 1.75) {
      const merlon = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.75, 1.45), stoneMat);
      merlon.position.set(bx, 4.35, -5.8);
      city.add(merlon);
    }

    // Arched central gatehouse recess
    const gateFrame = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.0, 1.55), era === 'revelation' ? goldTrimMat : plasterMat);
    gateFrame.position.set(0, 1.5, -5.75);
    city.add(gateFrame);
    const gateVoid = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 2.3, 1.65),
      new THREE.MeshStandardMaterial({ color: 0x1d1610, roughness: 0.95 })
    );
    gateVoid.position.set(0, 1.15, -5.75);
    city.add(gateVoid);

    // Corner Watchtowers with gold/stone cap
    [-8, 8].forEach((tx) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(2.8, 6.2, 2.8), stoneMat);
      tower.position.set(tx, 3.1, -5.8);
      tower.castShadow = castShadow;
      city.add(tower);
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(3.15, 0.45, 3.15),
        era === 'revelation' || era === 'kingdom' ? goldTrimMat : stoneMat
      );
      cap.position.set(tx, 6.4, -5.8);
      city.add(cap);
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.85, 0.16), warmWindowMat);
      win.position.set(tx, 4.6, -4.38);
      city.add(win);
    });

    // Colonnade Pillars with bases & capitals
    for (let px = -5; px <= 5; px += 2.5) {
      const pBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.9), stoneMat);
      pBase.position.set(px, 0.18, -2.5);
      city.add(pBase);
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.36, 4.2, isPCMode ? 14 : 8),
        plasterMat
      );
      pillar.position.set(px, 2.4, -2.5);
      pillar.castShadow = castShadow;
      city.add(pillar);
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.3, 0.92),
        era === 'revelation' || era === 'kingdom' ? goldTrimMat : stoneMat
      );
      cap.position.set(px, 4.62, -2.5);
      city.add(cap);
    }

    // Architrave beam across colonnade
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(11.6, 0.48, 0.95),
      era === 'revelation' || era === 'kingdom' ? goldTrimMat : stoneMat
    );
    beam.position.set(0, 5.0, -2.5);
    city.add(beam);

    // Biblical domed plaster dwellings with warm glowing windows
    const buildHouse = (hx: number, hz: number, w: number, h: number, d: number, hasDome: boolean) => {
      const house = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plasterMat);
      body.position.y = h * 0.5;
      body.castShadow = castShadow;
      body.receiveShadow = receiveShadow;
      house.add(body);
      const parapet = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.32, d + 0.16), stoneMat);
      parapet.position.y = h + 0.12;
      house.add(parapet);
      if (hasDome) {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(Math.min(w, d) * 0.38, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
          era === 'revelation' || era === 'kingdom' ? goldTrimMat : stoneMat
        );
        dome.position.y = h + 0.2;
        dome.castShadow = castShadow;
        house.add(dome);
      }
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 0.14), warmWindowMat);
      win.position.set(0, h * 0.6, d * 0.5 + 0.02);
      house.add(win);
      house.position.set(hx, 0, hz);
      city.add(house);
    };
    buildHouse(-4.6, 1.4, 4.4, 3.0, 3.8, true);
    buildHouse(4.6, 1.2, 4.8, 3.6, 4.0, era === 'revelation' || era === 'kingdom');

    city.position.set(cx, baseY, cz);
    group.add(city);
  };

  if (era === 'kingdom' || era === 'prophets' || era === 'gospels' || era === 'revelation') {
    buildAncientCityCompound(0, -30);
  }

  const baseMatTint = new THREE.Color(0xffffff);
  const setFoliageGrowth = (t: number) => {
    const s = Math.max(0.001, Math.min(1, t));
    treeMeshes.forEach((item) => {
      item.mesh.scale.setScalar(item.baseScale * s);
    });
  };

  if (options.initialFoliageGrowth !== undefined) {
    setFoliageGrowth(options.initialFoliageGrowth);
  }

  const setTerrainMix = (mix: number) => {
    const clamped = Math.max(0, Math.min(1, mix));
    terrainMat.color.copy(startColor).lerp(baseMatTint, clamped);
  };

  const setTreesVisible = (visible: boolean) => {
    treesGroup.visible = visible;
  };

  // Gentle breeze sway on palms and trees
  const update = (elapsed: number) => {
    if (!treesGroup.visible) return;
    for (let i = 0; i < treeMeshes.length; i++) {
      const item = treeMeshes[i];
      item.mesh.rotation.z = Math.sin(elapsed * 0.9 + item.swayPhase) * 0.018;
    }
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    if (group.parent) {
      group.parent.remove(group);
    }
  };

  return {
    group,
    root: group,
    treePositions,
    treeColliders,
    rockColliders,
    setFoliageGrowth,
    setTerrainMix,
    setTreesVisible,
    update,
    dispose,
  };
}
