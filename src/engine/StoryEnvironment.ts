import * as THREE from 'three';
import {
  TerrainBiome,
  createRainbowTexture,
  createStoneMasonryTexture,
  createWoodPlankTexture,
} from './ProceduralTextures';

export type WeatherKind = 'none' | 'mist' | 'rain' | 'dust' | 'sun_motes' | 'petals';

export interface StoryPhysicsProfile {
  gravity: number;
  jumpVelocity: number;
  walkSpeed: number;
  waterLevel: number;
  waveAmplitude: number;
  waveSpeed: number;
  windStrength: number;
  groundDrag: number;
  weather: WeatherKind;
}

export interface StoryCollider {
  x: number;
  z: number;
  radius: number;
}

export interface StoryEnvironmentProfile {
  biome: TerrainBiome;
  biomeLabel: string;
  hasSerpent: boolean;
  hasCamel: boolean;
  hasFloodArk: boolean;
  hasRainbow: boolean;
  hasEdenTrees: boolean;
  hasBabelTower: boolean;
  hasOasisPalms: boolean;
  hasTempleColonnade: boolean;
  hasCrystalArch: boolean;
  hasFishingPier: boolean;
  isPalmOrCypress: boolean;
  physics: StoryPhysicsProfile;
  landmarkInteraction: {
    id: string;
    name: string;
    actionLabel: string;
    message: string;
    position: { x: number; z: number };
  };
  groundHeightAt: (x: number, z: number) => number;
}

const DESERT_BOOKS = new Set([
  'exodus',
  'leviticus',
  'numbers',
  'deuteronomy',
  'joshua',
  'judges',
  'job',
  'jeremiah',
  'lamentations',
  'amos',
  'obadiah',
  'joel',
  'malachi',
]);

const TEMPLE_BOOKS = new Set([
  '1kings',
  '2kings',
  '1chronicles',
  '2chronicles',
  'ezra',
  'nehemiah',
  'esther',
  'proverbs',
  'ecclesiastes',
  'haggai',
  'zechariah',
  'hebrews',
]);

const GALILEE_BOOKS = new Set([
  'matthew',
  'mark',
  'luke',
  'john',
  'acts',
  'jonah',
  'romans',
  '1corinthians',
  '2corinthians',
  'galatians',
  'ephesians',
  'philippians',
  'colossians',
  '1thessalonians',
  '2thessalonians',
  '1timothy',
  '2timothy',
  'titus',
  'philemon',
  'james',
  '1peter',
  '2peter',
  '1john',
  '2john',
  '3john',
  'jude',
]);

const HEAVENLY_BOOKS = new Set(['revelation', 'isaiah', 'ezekiel', 'daniel']);

export function resolveStoryEnvironment(
  bookId: string,
  bookName: string,
  chapter: number
): StoryEnvironmentProfile {
  let biome: TerrainBiome = 'pastoral_hills';
  let biomeLabel = 'Pastoral Hills';

  if (bookId === 'genesis') {
    if (chapter === 1) {
      biome = 'creation_island';
      biomeLabel = 'Dawn of Creation';
    } else if (chapter === 2 || chapter === 3) {
      biome = 'eden_garden';
      biomeLabel = 'Garden of Eden';
    } else if (chapter >= 6 && chapter <= 9) {
      biome = 'flood_waters';
      biomeLabel = chapter === 7 ? 'Great Flood Waters' : chapter === 9 ? 'Rainbow Covenant Shore' : 'Ark Sanctuary';
    } else if (chapter === 10 || chapter === 11) {
      biome = 'babel_plain';
      biomeLabel = chapter === 11 ? 'Plain of Shinar & Babel' : 'Nations Plain';
    } else if (chapter >= 37) {
      biome = 'desert_exodus';
      biomeLabel = 'Egypt & Wilderness';
    } else {
      biome = 'pastoral_hills';
      biomeLabel = 'Patriarch Meadows';
    }
  } else if (bookId === 'songofsolomon') {
    biome = 'eden_garden';
    biomeLabel = 'Terraced Garden';
  } else if (DESERT_BOOKS.has(bookId)) {
    biome = 'desert_exodus';
    biomeLabel = bookId === 'exodus' ? 'Wilderness & Red Sea' : 'Desert Highlands';
  } else if (TEMPLE_BOOKS.has(bookId)) {
    biome = 'temple_citadel';
    biomeLabel = 'Temple Courtyard';
  } else if (HEAVENLY_BOOKS.has(bookId)) {
    biome = 'heavenly_city';
    biomeLabel = bookId === 'revelation' && chapter >= 21 ? 'New Jerusalem' : 'Radiant Sanctuary';
  } else if (GALILEE_BOOKS.has(bookId)) {
    biome = 'galilee_coast';
    biomeLabel = bookId === 'jonah' ? 'Open Coastal Sea' : 'Sea of Galilee';
  }

  const isFloodRain = bookId === 'genesis' && (chapter === 7 || chapter === 8);
  const isFloodCovenant = bookId === 'genesis' && chapter === 9;

  // Deterministic terrain height tailored per biome (keeps all 6 beacon slots safely above water!)
  const groundHeightAt = (x: number, z: number): number => {
    const dist = Math.hypot(x, z);
    const islandRadius = biome === 'babel_plain' ? 28 : biome === 'flood_waters' ? 24 : 26;
    const islandMask = 1 - THREE.MathUtils.smoothstep(dist, 15, islandRadius);

    // Subtle biome-specific relief
    let rolling =
      Math.sin(x * 0.14) * Math.cos(z * 0.13) * 0.72 +
      Math.sin((x + z) * 0.08) * 0.42 +
      Math.cos(dist * 0.25) * 0.22;

    if (biome === 'babel_plain') {
      rolling *= 0.28; // wide flat brick plain in Shinar
    } else if (biome === 'desert_exodus') {
      rolling = Math.sin(x * 0.18 + Math.cos(z * 0.1) * 1.1) * 0.95 + Math.cos(z * 0.16) * 0.55;
    } else if (biome === 'temple_citadel' || biome === 'heavenly_city') {
      // Stepped terrace contours
      const raw = Math.cos(dist * 0.22) * 0.65;
      rolling = Math.round(raw * 3) / 3;
    } else if (biome === 'eden_garden') {
      rolling = Math.sin(x * 0.12) * Math.cos(z * 0.12) * 0.55;
    }

    const summit = Math.exp(-Math.pow(dist / 10, 2)) * (biome === 'babel_plain' ? 0.55 : 1.15);
    const northRidge = Math.exp(-Math.pow((x + 12) / 6, 2) - Math.pow((z + 13) / 6, 2)) * 1.0;
    const eastHill = Math.exp(-Math.pow((x - 13) / 6.5, 2) - Math.pow((z + 10) / 6, 2)) * 1.1;
    const westCrest = Math.exp(-Math.pow((x + 14) / 6, 2) - Math.pow((z - 4) / 6, 2)) * 1.05;
    const southCove = Math.exp(-Math.pow((x - 12) / 6, 2) - Math.pow((z - 7) / 6, 2)) * 0.65;
    const pavilionHill = Math.exp(-Math.pow(x / 6.5, 2) - Math.pow((z - 12) / 6.5, 2)) * 1.35;
    const baseHeight = biome === 'flood_waters' && chapter === 7 ? 0.55 : 0.25;

    const landH =
      baseHeight +
      rolling * 0.55 +
      summit +
      northRidge +
      eastHill +
      westCrest +
      southCove +
      pavilionHill;

    return THREE.MathUtils.lerp(-1.55, landH, islandMask);
  };

  const physics: StoryPhysicsProfile = (() => {
    if (biome === 'flood_waters') {
      return {
        gravity: 17.5,
        jumpVelocity: 7.0,
        walkSpeed: isFloodRain ? 6.9 : 7.4,
        waterLevel: chapter === 7 ? 0.12 : -0.02,
        waveAmplitude: chapter === 7 ? 0.22 : 0.11,
        waveSpeed: chapter === 7 ? 2.1 : 1.4,
        windStrength: chapter === 7 ? 1.8 : 0.9,
        groundDrag: 0.92,
        weather: isFloodRain ? 'rain' : isFloodCovenant ? 'petals' : 'mist',
      };
    }
    if (biome === 'desert_exodus') {
      return {
        gravity: 18.8,
        jumpVelocity: 6.9,
        walkSpeed: 6.8,
        waterLevel: -0.22,
        waveAmplitude: 0.05,
        waveSpeed: 1.0,
        windStrength: 1.45,
        groundDrag: 0.88,
        weather: 'dust',
      };
    }
    if (biome === 'eden_garden') {
      return {
        gravity: 17.2,
        jumpVelocity: 7.5,
        walkSpeed: 7.6,
        waterLevel: -0.14,
        waveAmplitude: 0.04,
        waveSpeed: 1.1,
        windStrength: 0.55,
        groundDrag: 1.0,
        weather: chapter === 2 ? 'mist' : 'petals',
      };
    }
    if (biome === 'babel_plain') {
      return {
        gravity: 18.5,
        jumpVelocity: 7.2,
        walkSpeed: 7.4,
        waterLevel: -0.18,
        waveAmplitude: 0.04,
        waveSpeed: 0.9,
        windStrength: 1.15,
        groundDrag: 0.94,
        weather: 'dust',
      };
    }
    if (biome === 'heavenly_city') {
      return {
        gravity: 15.8,
        jumpVelocity: 7.9,
        walkSpeed: 7.9,
        waterLevel: -0.12,
        waveAmplitude: 0.05,
        waveSpeed: 0.95,
        windStrength: 0.65,
        groundDrag: 1.0,
        weather: 'sun_motes',
      };
    }
    if (biome === 'temple_citadel') {
      return {
        gravity: 18.4,
        jumpVelocity: 7.2,
        walkSpeed: 7.6,
        waterLevel: -0.16,
        waveAmplitude: 0.04,
        waveSpeed: 1.0,
        windStrength: 0.5,
        groundDrag: 1.0,
        weather: 'sun_motes',
      };
    }
    if (biome === 'galilee_coast') {
      return {
        gravity: 18.2,
        jumpVelocity: 7.3,
        walkSpeed: 7.5,
        waterLevel: -0.12,
        waveAmplitude: 0.09,
        waveSpeed: 1.5,
        windStrength: 0.95,
        groundDrag: 1.0,
        weather: 'mist',
      };
    }
    return {
      gravity: 18.2,
      jumpVelocity: 7.3,
      walkSpeed: 7.4,
      waterLevel: -0.15,
      waveAmplitude: 0.05,
      waveSpeed: 1.2,
      windStrength: 0.7,
      groundDrag: 1.0,
      weather: biome === 'creation_island' ? 'none' : 'petals',
    };
  })();

  const landmarkInteraction = (() => {
    switch (biome) {
      case 'eden_garden':
        return {
          id: 'landmark_eden_tree',
          name: 'Tree of Life',
          actionLabel: 'Behold',
          message:
            chapter === 3
              ? 'Cherubim guard the eastern way to the Tree of Life in Eden, reminding us of God’s mercy and promise.'
              : 'In the midst of Eden flourish the Tree of Life and four clear rivers watering every living bough.',
          position: { x: 0, z: -3.2 },
        };
      case 'flood_waters':
        return {
          id: 'landmark_ark',
          name: chapter === 9 ? 'Rainbow Covenant' : 'Noah’s Ark',
          actionLabel: 'Inspect',
          message:
            chapter === 9
              ? 'God sets His radiant rainbow in the clouds as an everlasting sign that floodwaters will never again destroy the earth.'
              : 'Built of gopherwood coated inside and out with pitch, the great ark preserves Noah, his family, and every living kind.',
          position: { x: 14.5, z: -16.5 },
        };
      case 'babel_plain':
        return {
          id: 'landmark_babel',
          name: 'Tower of Babel',
          actionLabel: 'Inspect',
          message:
            'On the plain of Shinar, baked brick and asphalt mortar rise in pride before the Lord confuses languages and scatters the nations.',
          position: { x: -12.5, z: 14.5 },
        };
      case 'desert_exodus':
        return {
          id: 'landmark_oasis',
          name: 'Desert Oasis & Pillar',
          actionLabel: 'Inspect',
          message: `Even in the wilderness of ${bookName} ${chapter}, God provides living water, shelter beneath the palms, and a steady guiding presence.`,
          position: { x: -10.5, z: -10.5 },
        };
      case 'temple_citadel':
        return {
          id: 'landmark_temple',
          name: 'Sanctuary Colonnade',
          actionLabel: 'Behold',
          message: `Carved stone pillars and golden trim remind travelers in ${bookName} ${chapter} of worship, wisdom, and God’s faithful covenant.`,
          position: { x: 0, z: 12 },
        };
      case 'heavenly_city':
        return {
          id: 'landmark_city',
          name: 'Gateway of Light',
          actionLabel: 'Behold',
          message: `Radiant jewel light illuminates the horizon in ${bookName} ${chapter}, pointing forward to God dwelling forever with His people.`,
          position: { x: 0, z: 12 },
        };
      default:
        return {
          id: 'landmark_pavilion',
          name: `${bookName} Pavilion`,
          actionLabel: 'Observe',
          message: `Stand beneath the stone sanctuary overlooking the sea and hills of ${bookName} Chapter ${chapter}.`,
          position: { x: 0, z: 12 },
        };
    }
  })();

  return {
    biome,
    biomeLabel,
    hasSerpent: bookId === 'genesis' && chapter === 3,
    hasCamel: biome === 'desert_exodus',
    hasFloodArk: biome === 'flood_waters',
    hasRainbow: biome === 'flood_waters' && chapter === 9,
    hasEdenTrees: biome === 'eden_garden',
    hasBabelTower: biome === 'babel_plain',
    hasOasisPalms: biome === 'desert_exodus',
    hasTempleColonnade: biome === 'temple_citadel',
    hasCrystalArch: biome === 'heavenly_city',
    hasFishingPier: biome === 'galilee_coast',
    isPalmOrCypress: biome === 'desert_exodus' || biome === 'galilee_coast' || biome === 'temple_citadel',
    physics,
    landmarkInteraction,
    groundHeightAt,
  };
}

export interface StoryLandmarkHandle {
  group: THREE.Group;
  colliders: StoryCollider[];
  update: (elapsed: number, dt: number, unlockedCount: number) => void;
}

/**
 * Builds composite 3–12+ part hero storyline landmarks directly grounded in each biome.
 */
export function buildStoryLandmarks(
  profile: StoryEnvironmentProfile,
  enableShadows: boolean,
  isHighDetail: boolean,
  accentHex: string
): StoryLandmarkHandle {
  const group = new THREE.Group();
  const colliders: StoryCollider[] = [];
  const animatedRefs: {
    ark?: THREE.Group;
    rainbow?: THREE.Mesh;
    pillarGlow?: THREE.Mesh;
    edenAura?: THREE.Mesh;
    jewels?: THREE.Mesh[];
  } = {};

  if (profile.hasEdenTrees) {
    // Sculpted Hero Tree of Life (central garden hill) + 4 radiating golden-blue Eden river ribbons
    const tx = 0;
    const tz = -3.2;
    const ty = profile.groundHeightAt(tx, tz);
    const treeGroup = new THREE.Group();
    treeGroup.position.set(tx, ty - 0.1, tz);

    const barkMat = new THREE.MeshStandardMaterial({
      color: 0x624328,
      map: createWoodPlankTexture('#6c4b2d', isHighDetail),
      roughness: 0.9,
    });
    const goldLeafMat = new THREE.MeshStandardMaterial({
      color: 0x4b9358,
      emissive: 0x205428,
      emissiveIntensity: 0.28,
      roughness: 0.72,
    });
    const fruitMat = new THREE.MeshStandardMaterial({
      color: 0xf4c85b,
      emissive: 0xd99b2a,
      emissiveIntensity: 0.75,
      roughness: 0.25,
      metalness: 0.4,
    });

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.58, 3.6, isHighDetail ? 14 : 8),
      barkMat
    );
    trunk.position.y = 1.8;
    trunk.castShadow = enableShadows;
    treeGroup.add(trunk);

    // Flaring roots
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.35;
      const root = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.4, 7), barkMat);
      root.position.set(Math.cos(a) * 0.55, 0.32, Math.sin(a) * 0.55);
      root.rotation.z = -Math.cos(a) * 0.75;
      root.rotation.x = Math.sin(a) * 0.75;
      treeGroup.add(root);
    }

    // Layered lush canopy puffs + golden fruits
    const crownPositions: [number, number, number, number][] = [
      [0, 4.1, 0, 1.85],
      [1.1, 3.7, 0.55, 1.15],
      [-1.1, 3.8, -0.45, 1.2],
      [0.3, 3.6, -1.1, 1.05],
      [-0.4, 3.65, 1.05, 1.08],
    ];
    crownPositions.forEach(([cx, cy, cz, r]) => {
      const puff = new THREE.Mesh(
        new THREE.IcosahedronGeometry(r, isHighDetail ? 2 : 1),
        goldLeafMat
      );
      puff.scale.set(1.08, 0.78, 1.08);
      puff.position.set(cx, cy, cz);
      puff.castShadow = enableShadows;
      treeGroup.add(puff);
    });
    for (let f = 0; f < 9; f++) {
      const a = (f / 9) * Math.PI * 2;
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), fruitMat);
      fruit.position.set(Math.cos(a) * 1.45, 3.25 + (f % 3) * 0.35, Math.sin(a) * 1.45);
      treeGroup.add(fruit);
    }

    const edenAura = new THREE.Mesh(
      new THREE.RingGeometry(1.7, 2.35, 28),
      new THREE.MeshBasicMaterial({
        color: 0xf4cf72,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    edenAura.rotation.x = -Math.PI / 2;
    edenAura.position.y = 0.12;
    treeGroup.add(edenAura);
    animatedRefs.edenAura = edenAura;

    group.add(treeGroup);
    colliders.push({ x: tx, z: tz, radius: 1.0 });

    // Four radiating river ribbons (Pishon, Gihon, Hiddekel, Euphrates)
    const riverMat = new THREE.MeshStandardMaterial({
      color: 0x3ea4d1,
      emissive: 0x154d6e,
      emissiveIntensity: 0.35,
      roughness: 0.14,
      metalness: 0.35,
      transparent: true,
      opacity: 0.86,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    for (let r = 0; r < 4; r++) {
      const ang = (r / 4) * Math.PI * 2 + Math.PI / 4;
      const ribbonGeo = new THREE.PlaneGeometry(1.35, 16, 1, 14);
      ribbonGeo.rotateX(-Math.PI / 2);
      const pos = ribbonGeo.attributes.position as THREE.BufferAttribute;
      for (let vi = 0; vi < pos.count; vi++) {
        const lx = pos.getX(vi);
        const lz = pos.getZ(vi) + 9.2;
        const wx = tx + lx * Math.cos(ang) + lz * Math.sin(ang);
        const wz = tz - lx * Math.sin(ang) + lz * Math.cos(ang);
        pos.setXYZ(vi, wx, profile.groundHeightAt(wx, wz) + 0.08, wz);
      }
      ribbonGeo.computeVertexNormals();
      const river = new THREE.Mesh(ribbonGeo, riverMat);
      group.add(river);
    }
  }

  if (profile.hasFloodArk) {
    // Monumental multi-part Noah's Ark offshore / on Ararat edge
    const ark = new THREE.Group();
    const ax = 15.5;
    const az = -17.5;
    const ay = profile.groundHeightAt(ax, az);
    ark.position.set(ax, Math.max(0.15, ay), az);
    ark.rotation.y = -0.7;

    const pitchWoodMat = new THREE.MeshStandardMaterial({
      color: 0x4b311e,
      map: createWoodPlankTexture('#5c3c24', isHighDetail),
      roughness: 0.72,
      metalness: 0.06,
    });
    const roofWoodMat = new THREE.MeshStandardMaterial({
      color: 0x7a5435,
      map: createWoodPlankTexture('#855c3a', isHighDetail),
      roughness: 0.85,
    });
    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffe19c,
      emissive: 0xd99b38,
      emissiveIntensity: 0.8,
      roughness: 0.25,
    });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 16.5), pitchWoodMat);
    hull.position.y = 1.6;
    hull.castShadow = enableShadows;
    hull.receiveShadow = enableShadows;
    ark.add(hull);

    // Tapered bow & stern
    const bow = new THREE.Mesh(new THREE.ConeGeometry(3.3, 4.4, 4), pitchWoodMat);
    bow.rotation.set(Math.PI / 2, Math.PI / 4, 0);
    bow.scale.set(1.12, 1, 0.72);
    bow.position.set(0, 1.6, 10.4);
    ark.add(bow);
    const stern = bow.clone();
    stern.rotation.set(-Math.PI / 2, Math.PI / 4, 0);
    stern.position.z = -10.4;
    ark.add(stern);

    // Upper window band + pitched roof
    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.45, 0.65, 16.8), windowGlowMat);
    deck.position.y = 3.45;
    ark.add(deck);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 17.8, 3), roofWoodMat);
    roof.rotation.z = Math.PI / 2;
    roof.rotation.y = Math.PI / 2;
    roof.scale.set(1, 1, 0.42);
    roof.position.y = 4.35;
    roof.castShadow = enableShadows;
    ark.add(roof);

    // Side loading door
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 1.7), roofWoodMat);
    door.position.set(-2.64, 1.4, 0);
    ark.add(door);

    group.add(ark);
    animatedRefs.ark = ark;
  }

  if (profile.hasRainbow) {
    // Sweeping 7-band covenant rainbow arch across the sky!
    const rbTex = createRainbowTexture();
    const rbGeo = new THREE.TorusGeometry(46, 3.2, 8, 56, Math.PI);
    const rbMat = new THREE.MeshBasicMaterial({
      map: rbTex,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rainbow = new THREE.Mesh(rbGeo, rbMat);
    rainbow.position.set(0, -2, -32);
    group.add(rainbow);
    animatedRefs.rainbow = rainbow;
  }

  if (profile.hasBabelTower) {
    // Stepped baked-brick Tower of Babel ziggurat on the Shinar plain
    const tx = -12.5;
    const tz = 14.5;
    const ty = profile.groundHeightAt(tx, tz);
    const tower = new THREE.Group();
    tower.position.set(tx, ty - 0.3, tz);

    const brickMat = new THREE.MeshStandardMaterial({
      color: 0xc29264,
      map: createStoneMasonryTexture('#c89a6e', isHighDetail),
      roughness: 0.9,
      metalness: 0.04,
    });
    const mortarMat = new THREE.MeshStandardMaterial({
      color: 0x453b31,
      roughness: 0.85,
    });

    const tiers = [
      { w: 9.8, h: 2.2, y: 1.1 },
      { w: 7.8, h: 2.1, y: 3.25 },
      { w: 5.9, h: 2.0, y: 5.3 },
      { w: 4.1, h: 1.9, y: 7.25 },
      { w: 2.6, h: 1.7, y: 9.0 },
    ];
    tiers.forEach((t, i) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.w), i % 2 === 0 ? brickMat : brickMat);
      m.position.y = t.y;
      m.castShadow = enableShadows;
      m.receiveShadow = enableShadows;
      tower.add(m);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.18, 0.22, t.w + 0.18), mortarMat);
      trim.position.y = t.y + t.h * 0.5;
      tower.add(trim);
    });

    // External staircase ramp
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 7.2), mortarMat);
    ramp.position.set(3.2, 2.2, 2.4);
    ramp.rotation.x = -0.45;
    tower.add(ramp);

    // Scattered brick piles
    for (let b = 0; b < 5; b++) {
      const stack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 0.5), brickMat);
      stack.position.set(5.8 + (b % 2) * 1.1, 0.22, -2 + b * 1.1);
      stack.rotation.y = b * 0.4;
      tower.add(stack);
    }

    group.add(tower);
    colliders.push({ x: tx, z: tz, radius: 5.2 });
  }

  if (profile.hasOasisPalms) {
    // Distant sandstone mesas + glowing desert pillar of cloud/fire
    const px = -10.5;
    const pz = -10.5;
    const py = profile.groundHeightAt(px, pz);
    const pillar = new THREE.Group();
    pillar.position.set(px, py, pz);

    const sandstoneMat = new THREE.MeshStandardMaterial({
      color: 0xc29362,
      map: createStoneMasonryTexture('#be8f5d', isHighDetail),
      roughness: 0.92,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 0.45, 8), sandstoneMat);
    base.position.y = 0.22;
    pillar.add(base);

    const pillarGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.42, 11.5, isHighDetail ? 14 : 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffe4b2,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillarGlow.position.y = 6.0;
    pillar.add(pillarGlow);
    animatedRefs.pillarGlow = pillarGlow;
    group.add(pillar);

    // Distant horizon mesas framing the desert
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.5;
      const mesa = new THREE.Mesh(
        new THREE.CylinderGeometry(4.5 + i, 7.5 + i * 1.2, 6 + (i % 2) * 3, 7),
        sandstoneMat
      );
      mesa.position.set(Math.cos(ang) * 44, 2.2, Math.sin(ang) * 44);
      group.add(mesa);
    }
  }

  if (profile.hasCrystalArch) {
    // Twelve-jewel Heavenly City Archway framing the summit pavilion
    const archGroup = new THREE.Group();
    const az = 12;
    archGroup.position.set(0, profile.groundHeightAt(0, az), az);
    const pearlMat = new THREE.MeshStandardMaterial({
      color: 0xf7f4ed,
      roughness: 0.22,
      metalness: 0.25,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf2c96b,
      roughness: 0.2,
      metalness: 0.86,
    });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.34, 12, 32, Math.PI), pearlMat);
    arch.position.y = 0.2;
    archGroup.add(arch);
    const jewels: THREE.Mesh[] = [];
    const jewelColors = [0x4cc9f0, 0xf72585, 0x72efdd, 0xffd166, 0x9b5de5, 0x06d6a0];
    for (let i = 0; i < 12; i++) {
      const t = (i / 11) * Math.PI;
      const j = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({
          color: jewelColors[i % jewelColors.length],
          emissive: jewelColors[i % jewelColors.length],
          emissiveIntensity: 1.1,
          roughness: 0.15,
          metalness: 0.3,
        })
      );
      j.position.set(Math.cos(t) * 4.6, Math.sin(t) * 4.6 + 0.2, 0.26);
      archGroup.add(j);
      jewels.push(j);
    }
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 8, 20), goldMat);
    crown.position.y = 5.35;
    archGroup.add(crown);
    animatedRefs.jewels = jewels;
    group.add(archGroup);
  }

  if (profile.hasFishingPier) {
    // Timber coastal pier extending into the Sea of Galilee
    const pierMat = new THREE.MeshStandardMaterial({
      color: 0x735235,
      map: createWoodPlankTexture('#7b583a', isHighDetail),
      roughness: 0.88,
    });
    const pier = new THREE.Group();
    pier.position.set(16.2, 0.05, 8.8);
    pier.rotation.y = 0.52;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 7.6), pierMat);
    deck.position.y = 0.55;
    deck.castShadow = enableShadows;
    deck.receiveShadow = enableShadows;
    pier.add(deck);
    for (let p = 0; p < 4; p++) {
      for (const sx of [-0.88, 0.88]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 2.1, 8), pierMat);
        post.position.set(sx, 0.25, -2.8 + p * 1.85);
        pier.add(post);
      }
    }
    const lanternPost = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.MeshBasicMaterial({ color: accentHex })
    );
    lanternPost.position.set(0.88, 1.5, 2.8);
    pier.add(lanternPost);
    group.add(pier);
  }

  const update = (elapsed: number, _dt: number, unlockedCount: number) => {
    if (animatedRefs.ark) {
      animatedRefs.ark.position.y =
        Math.max(0.12, profile.groundHeightAt(15.5, -17.5)) +
        Math.sin(elapsed * 0.9) * (profile.physics.waveAmplitude * 0.65);
      animatedRefs.ark.rotation.z = Math.sin(elapsed * 0.72) * 0.03;
    }
    if (animatedRefs.edenAura) {
      animatedRefs.edenAura.scale.setScalar(1 + Math.sin(elapsed * 1.6) * 0.06);
      (animatedRefs.edenAura.material as THREE.MeshBasicMaterial).opacity =
        0.28 + Math.sin(elapsed * 2.0) * 0.1;
    }
    if (animatedRefs.pillarGlow) {
      const s = 1 + unlockedCount * 0.06 + Math.sin(elapsed * 2.4) * 0.06;
      animatedRefs.pillarGlow.scale.set(s, 1, s);
      (animatedRefs.pillarGlow.material as THREE.MeshBasicMaterial).opacity =
        0.18 + Math.sin(elapsed * 1.8) * 0.06;
    }
    if (animatedRefs.rainbow) {
      (animatedRefs.rainbow.material as THREE.MeshBasicMaterial).opacity =
        0.52 + Math.min(0.28, unlockedCount * 0.05) + Math.sin(elapsed * 0.7) * 0.05;
    }
    if (animatedRefs.jewels) {
      animatedRefs.jewels.forEach((j, i) => {
        j.rotation.y = elapsed * 1.4 + i * 0.5;
      });
    }
  };

  return { group, colliders, update };
}

export interface WeatherSystemHandle {
  points: THREE.Points;
  update: (elapsed: number, dt: number) => void;
}

/**
 * Lightweight zero-GC particle weather system tailored to chapter storyline.
 */
export function createStoryWeather(
  weather: WeatherKind,
  isHighDetail: boolean
): WeatherSystemHandle | null {
  if (weather === 'none') return null;
  const count =
    weather === 'rain'
      ? isHighDetail
        ? 460
        : 180
      : isHighDetail
        ? 220
        : 90;
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 1] = Math.random() * 22 + 0.5;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60;
    speeds[i] = 0.65 + Math.random() * 0.9;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const colorMap: Record<Exclude<WeatherKind, 'none'>, number> = {
    rain: 0xcbe6ff,
    mist: 0xeaf4ff,
    dust: 0xe3c291,
    sun_motes: 0xffe49e,
    petals: 0xffd6e0,
  };
  const sizeMap: Record<Exclude<WeatherKind, 'none'>, number> = {
    rain: isHighDetail ? 0.34 : 0.42,
    mist: isHighDetail ? 0.62 : 0.55,
    dust: isHighDetail ? 0.24 : 0.28,
    sun_motes: isHighDetail ? 0.30 : 0.32,
    petals: isHighDetail ? 0.28 : 0.30,
  };

  const mat = new THREE.PointsMaterial({
    color: colorMap[weather],
    size: sizeMap[weather],
    transparent: true,
    opacity: weather === 'mist' ? 0.32 : weather === 'rain' ? 0.68 : 0.62,
    depthWrite: false,
  });

  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  const update = (elapsed: number, dt: number) => {
    const pos = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);
      const sp = speeds[i];

      if (weather === 'rain') {
        y -= dt * 22 * sp;
        x += dt * 1.4;
        if (y < -0.5) {
          y = 22;
          x = (Math.random() - 0.5) * 60;
          z = (Math.random() - 0.5) * 60;
        }
      } else if (weather === 'dust') {
        x += dt * 3.8 * sp;
        y += Math.sin(elapsed * 1.3 + i) * dt * 0.35;
        if (x > 30) x = -30;
      } else if (weather === 'mist') {
        y += dt * 0.55 * sp;
        x += Math.sin(elapsed * 0.5 + i) * dt * 0.3;
        if (y > 9) {
          y = 0.2;
          x = (Math.random() - 0.5) * 52;
        }
      } else {
        // sun_motes & petals drift gracefully downward/sideways
        y -= dt * (weather === 'petals' ? 0.85 : -0.45) * sp;
        x += Math.sin(elapsed * 1.1 + i * 0.7) * dt * 0.75;
        z += Math.cos(elapsed * 0.9 + i * 0.5) * dt * 0.55;
        if (y < 0.2) y = 18;
        if (y > 20) y = 0.8;
      }

      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
  };

  return { points, update };
}
