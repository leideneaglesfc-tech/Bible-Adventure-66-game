import * as THREE from 'three';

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

// 1. Procedural Canvas Texture Generator (Adds realistic stone, bark, grass & sand grain)
function createProceduralTexture(
  type: 'grass' | 'sand' | 'stone' | 'bark' | 'gold',
  size = 256
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const palettes = {
    grass: ['#3a6b35', '#4e8744', '#2d5429', '#679c56'],
    sand: ['#d9b37c', '#c89d62', '#e6c697', '#b5894c'],
    stone: ['#9c9283', '#857b6d', '#b3a898', '#6e6559'],
    bark: ['#4a321f', '#382415', '#5e412a', '#2b1b0e'],
    gold: ['#e6b83a', '#f7d560', '#c79622', '#fff099'],
  };

  const colors = palettes[type];
  ctx.fillStyle = colors[0];
  ctx.fillRect(0, 0, size, size);

  // Organic surface noise & grain
  for (let i = 0; i < size * 18; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = type === 'stone' ? Math.random() * 6 + 2 : Math.random() * 3 + 1;
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.globalAlpha = 0.35;
    ctx.fillRect(x, y, r, type === 'bark' ? r * 4 : r);
  }

  // Masonry mortar lines for ancient cities & temples
  if (type === 'stone' || type === 'gold') {
    ctx.globalAlpha = 0.45;
    ctx.strokeStyle = type === 'stone' ? '#4a433b' : '#9e7314';
    ctx.lineWidth = 2;
    const rows = 6;
    const rowH = size / rows;
    for (let r = 0; r < rows; r++) {
      const y = r * rowH;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();

      const offset = (r % 2) * (size / 4);
      for (let c = 0; c < 4; c++) {
        const x = (c * (size / 2) + offset) % size;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + rowH);
        ctx.stroke();
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(8, 8);
  return texture;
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

export function buildBiblicalWorld(
  era: BiblicalEra,
  isPCMode: boolean,
  options: BiblicalWorldOptions = {}
): WorldBuildResult {
  const group = new THREE.Group();
  const textures: THREE.Texture[] = [];
  const texRes = isPCMode ? 512 : 128;

  const trackTex = (t: THREE.CanvasTexture) => {
    textures.push(t);
    return t;
  };

  const grassTex = trackTex(createProceduralTexture('grass', texRes));
  const sandTex = trackTex(createProceduralTexture('sand', texRes));
  const stoneTex = trackTex(createProceduralTexture('stone', texRes));
  const barkTex = trackTex(createProceduralTexture('bark', texRes));
  const goldTex = trackTex(createProceduralTexture('gold', texRes));

  // 2. Sculpted Multi-Height Terrain
  const groundType =
    era === 'eden' || era === 'gospels'
      ? grassTex
      : era === 'revelation'
      ? goldTex
      : sandTex;

  const segments = isPCMode ? 72 : 28;
  const terrainGeo = new THREE.PlaneGeometry(140, 140, segments, segments);
  terrainGeo.rotateX(-Math.PI / 2);

  const pos = terrainGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    if (options.customGroundHeightAt) {
      pos.setY(i, options.customGroundHeightAt(x, z));
    } else {
      const distFromCenter = Math.hypot(x, z);
      // Keep central beacon walkway flat while creating rolling hills/dunes around edges
      const edgeFactor = Math.max(0, (distFromCenter - 14) / 30);
      const hillHeight =
        (Math.sin(x * 0.08) * Math.cos(z * 0.08) * 3.2 +
          Math.sin(x * 0.18 + z * 0.14) * 1.1) *
        edgeFactor;
      pos.setY(i, hillHeight);
    }
  }
  terrainGeo.computeVertexNormals();

  const terrainMat = new THREE.MeshStandardMaterial({
    map: groundType,
    bumpMap: groundType,
    bumpScale: 0.25,
    roughness: era === 'revelation' ? 0.35 : 0.88,
    metalness: era === 'revelation' ? 0.4 : 0.05,
  });

  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = isPCMode;
  group.add(terrain);

  // 3. Shimmering Animated Water (Four Rivers of Eden, Sea of Galilee, Crystal River)
  const waterGeo = new THREE.PlaneGeometry(140, 10, isPCMode ? 40 : 12, 4);
  waterGeo.rotateX(-Math.PI / 2);
  const waterMat = new THREE.MeshStandardMaterial({
    color: era === 'revelation' ? '#7ce8ff' : '#2a85b8',
    roughness: 0.15,
    metalness: 0.6,
    transparent: true,
    opacity: 0.85,
  });
  const river = new THREE.Mesh(waterGeo, waterMat);
  river.position.set(0, 0.06, -16);
  group.add(river);

  // 4. Realistic Multi-Canopy Trees & Date Palms (Replaces single-cone trees)
  const barkMat = new THREE.MeshStandardMaterial({ map: barkTex, roughness: 0.9 });
  const leafMat = new THREE.MeshStandardMaterial({
    color: era === 'eden' ? '#2f7a32' : '#4a7c3a',
    roughness: 0.75,
  });

  const treesGroup = new THREE.Group();
  group.add(treesGroup);
  const treeMeshes: { mesh: THREE.Group; baseScale: number }[] = [];
  const treePositions: BiblicalTreePlacement[] = [];
  const treeColliders: BiblicalCollider[] = [];
  const rockColliders: BiblicalCollider[] = [];

  const createRealisticTree = (x: number, z: number, scale = 1, rot = 0) => {
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18 * scale, 0.34 * scale, 2.8 * scale, isPCMode ? 12 : 7),
      barkMat
    );
    trunk.position.y = 1.4 * scale;
    trunk.castShadow = isPCMode;
    tree.add(trunk);

    // Layered organic foliage clusters instead of a single cone
    const clusterOffsets = [
      [0, 3.1, 0, 1.45],
      [-0.85, 2.6, 0.4, 1.05],
      [0.85, 2.7, -0.3, 1.1],
      [0.2, 2.5, 0.85, 1.0],
      [-0.2, 3.7, -0.2, 0.95],
    ];
    clusterOffsets.forEach(([ox, oy, oz, r]) => {
      const crown = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r * scale, isPCMode ? 2 : 1),
        leafMat
      );
      crown.position.set(ox * scale, oy * scale, oz * scale);
      crown.castShadow = isPCMode;
      tree.add(crown);
    });

    const ty = options.customGroundHeightAt ? options.customGroundHeightAt(x, z) - 0.1 : 0;
    tree.position.set(x, ty, z);
    tree.rotation.y = rot;
    treesGroup.add(tree);
    treeMeshes.push({ mesh: tree, baseScale: 1 });
    treePositions.push({ x, y: ty, z, s: scale, rot });
    treeColliders.push({ x, z, radius: 0.42 * scale });
  };

  // 5. Ancient Biblical City & Temple Architecture Builder
  const stoneMat = new THREE.MeshStandardMaterial({
    map: era === 'revelation' ? goldTex : stoneTex,
    bumpMap: stoneTex,
    bumpScale: 0.3,
    roughness: era === 'revelation' ? 0.3 : 0.85,
  });

  const buildAncientCityCompound = (cx: number, cz: number) => {
    const city = new THREE.Group();

    // Fortified Stone Walls & Battlements
    const wall = new THREE.Mesh(new THREE.BoxGeometry(16, 4.2, 1.2), stoneMat);
    wall.position.set(0, 2.1, -6);
    wall.castShadow = isPCMode;
    city.add(wall);

    // Corner Watchtowers
    [-8, 8].forEach((tx) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(2.6, 6.2, 2.6), stoneMat);
      tower.position.set(tx, 3.1, -6);
      tower.castShadow = isPCMode;
      city.add(tower);
    });

    // Colonnade Pillars (Temple / Synagogue / Palace Court)
    for (let px = -5; px <= 5; px += 2.5) {
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.38, 4.5, isPCMode ? 14 : 8),
        stoneMat
      );
      pillar.position.set(px, 2.25, -2.5);
      pillar.castShadow = isPCMode;
      city.add(pillar);
    }

    // Flat-Roofed Biblical Stone Dwellings
    const house1 = new THREE.Mesh(new THREE.BoxGeometry(4.5, 3.0, 4.0), stoneMat);
    house1.position.set(-4.5, 1.5, 1.5);
    const house2 = new THREE.Mesh(new THREE.BoxGeometry(5.0, 3.6, 4.2), stoneMat);
    house2.position.set(4.5, 1.8, 1.2);
    city.add(house1, house2);

    city.position.set(cx, 0, cz);
    group.add(city);
  };

  // Populate Scene by Era
  const treeCount = isPCMode ? 24 : 10;
  for (let i = 0; i < treeCount; i++) {
    const angle = (i / treeCount) * Math.PI * 2;
    const radius = 14 + (i % 4) * 5;
    const tx = Math.cos(angle) * radius;
    const tz = Math.sin(angle) * radius;
    const blocked = options.excludeZones?.some(
      (z) => Math.hypot(tx - z.x, tz - z.z) < z.radius
    );
    if (blocked) continue;
    createRealisticTree(tx, tz, 0.9 + (i % 3) * 0.25, angle * 1.3);
  }

  if (era === 'kingdom' || era === 'prophets' || era === 'gospels' || era === 'revelation') {
    buildAncientCityCompound(0, -24);
  }

  const startColor =
    options.terrainStartHex !== undefined ? new THREE.Color(options.terrainStartHex) : null;
  const endColor =
    options.terrainEndHex !== undefined ? new THREE.Color(options.terrainEndHex) : null;
  const baseMatTint = new THREE.Color(0xffffff);
  if (options.startBarren && startColor) {
    terrainMat.color.copy(startColor);
  }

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
    if (!startColor || !endColor) return;
    const clamped = Math.max(0, Math.min(1, mix));
    terrainMat.color.copy(startColor).lerp(baseMatTint, clamped);
  };

  const setTreesVisible = (visible: boolean) => {
    treesGroup.visible = visible;
  };

  // Subtle animation loop for water shimmer
  const update = (elapsed: number) => {
    river.position.y = 0.06 + Math.sin(elapsed * 2.2) * 0.025;
    waterMat.emissive.setHex(era === 'revelation' ? 0x224466 : 0x081c2b);
    waterMat.emissiveIntensity = 0.3 + Math.sin(elapsed * 3) * 0.1;
  };

  const dispose = () => {
    textures.forEach((t) => t.dispose());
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

