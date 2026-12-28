import * as THREE from 'three';
import {
  TerrainBiome,
  createPlasterBrickPBR,
  createRainbowTexture,
  createSandstonePyramidPBR,
  createStoneMasonryPBR,
  createStripedTentTexture,
  createWoodPlankPBR,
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
  hasPatriarchCamp: boolean;
  hasStoneWell: boolean;
  hasFieldAltar: boolean;
  isCovenantTorch: boolean;
  hasJacobLadder: boolean;
  hasSodomSmoke: boolean;
  hasMizpahCairn: boolean;
  hasEgyptMonuments: boolean;
  hasJosephCistern: boolean;
  hasTabernacle: boolean;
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
const TABERNACLE_BOOKS = new Set(['exodus', 'leviticus', 'numbers', 'deuteronomy']);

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
      biomeLabel =
        chapter === 7
          ? 'Great Flood Waters'
          : chapter === 9
          ? 'Rainbow Covenant Shore'
          : 'Ark Sanctuary';
    } else if (chapter === 10 || chapter === 11) {
      biome = 'babel_plain';
      biomeLabel = chapter === 11 ? 'Plain of Shinar & Babel' : 'Nations Plain';
    } else if (chapter === 12 || chapter === 13) {
      biome = 'pastoral_hills';
      biomeLabel = 'Shechem & Bethel Camp';
    } else if (chapter === 15 || chapter === 17) {
      biome = 'pastoral_hills';
      biomeLabel = 'Covenant Plains';
    } else if (chapter === 16 || chapter === 21 || chapter === 24 || chapter === 26 || chapter === 29) {
      biome = 'pastoral_hills';
      biomeLabel = 'Desert Well & Tents';
    } else if (chapter === 18) {
      biome = 'pastoral_hills';
      biomeLabel = 'Oaks of Mamre';
    } else if (chapter === 19) {
      biome = 'desert_exodus';
      biomeLabel = 'Valley of Sodom';
    } else if (chapter === 22) {
      biome = 'pastoral_hills';
      biomeLabel = 'Mount Moriah Altar';
    } else if (chapter === 28) {
      biome = 'pastoral_hills';
      biomeLabel = 'Bethel Stairway';
    } else if (chapter === 31) {
      biome = 'pastoral_hills';
      biomeLabel = 'Mizpah Ridge';
    } else if (chapter >= 37) {
      biome = 'desert_exodus';
      biomeLabel = chapter === 37 ? 'Dothan Fields & Egypt Road' : 'Egypt & Pharaoh’s Court';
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

  const isGen = bookId === 'genesis';
  const hasPatriarchCamp =
    isGen && [12, 13, 14, 16, 17, 18, 20, 21, 22, 23, 24, 25, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36].includes(chapter);
  const hasStoneWell = isGen && [16, 21, 24, 26, 29].includes(chapter);
  const hasFieldAltar = isGen && [12, 13, 15, 17, 18, 22, 26, 33, 35].includes(chapter);
  const isCovenantTorch = isGen && (chapter === 15 || chapter === 17);
  const hasJacobLadder = isGen && chapter === 28;
  const hasSodomSmoke = isGen && chapter === 19;
  const hasMizpahCairn = isGen && chapter === 31;
  const hasEgyptMonuments = isGen && (chapter === 12 || chapter >= 39);
  const hasJosephCistern = isGen && chapter === 37;
  const hasTabernacle = TABERNACLE_BOOKS.has(bookId);

  const isFloodRain = isGen && (chapter === 7 || chapter === 8);
  const isFloodCovenant = isGen && chapter === 9;

  // Deterministic terrain height tailored per biome (keeps all 6 beacon slots safely above water!)
  const groundHeightAt = (x: number, z: number): number => {
    const dist = Math.hypot(x, z);
    const islandRadius = biome === 'babel_plain' ? 28 : biome === 'flood_waters' ? 24 : 26;
    const islandMask = 1 - THREE.MathUtils.smoothstep(dist, 15, islandRadius);

    let rolling =
      Math.sin(x * 0.14) * Math.cos(z * 0.13) * 0.72 +
      Math.sin((x + z) * 0.08) * 0.42 +
      Math.cos(dist * 0.25) * 0.22;

    if (biome === 'babel_plain') {
      rolling *= 0.28;
    } else if (biome === 'desert_exodus') {
      rolling = Math.sin(x * 0.18 + Math.cos(z * 0.1) * 1.1) * 0.95 + Math.cos(z * 0.16) * 0.55;
    } else if (biome === 'temple_citadel' || biome === 'heavenly_city') {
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
        weather: hasSodomSmoke ? 'dust' : 'dust',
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
      weather: biome === 'creation_island' ? 'none' : hasJacobLadder || isCovenantTorch ? 'sun_motes' : 'petals',
    };
  })();

  const landmarkInteraction = (() => {
    if (hasJacobLadder) {
      return {
        id: 'landmark_bethel_ladder',
        name: 'Stairway at Bethel',
        actionLabel: 'Behold',
        message:
          'At Bethel Jacob dreamed of a heavenly ladder set upon the earth whose top reached to heaven, and anointed the stone pillar calling it the house of God.',
        position: { x: -8.5, z: -7.0 },
      };
    }
    if (hasSodomSmoke) {
      return {
        id: 'landmark_sodom',
        name: 'Pillar of Salt',
        actionLabel: 'Reflect',
        message:
          'Smoke rises like a furnace over the valley of Sodom and Gomorrah, reminding Lot’s family to press forward in God’s mercy without looking back.',
        position: { x: 10.5, z: -7.5 },
      };
    }
    if (hasMizpahCairn) {
      return {
        id: 'landmark_mizpah',
        name: 'Heap of Witness (Galeed)',
        actionLabel: 'Inspect',
        message:
          'Jacob and Laban piled these stones together as a covenant witness at Mizpah: “May the Lord watch between you and me when we are absent.”',
        position: { x: 7.8, z: -5.2 },
      };
    }
    if (hasJosephCistern) {
      return {
        id: 'landmark_cistern',
        name: 'Dry Cistern of Dothan',
        actionLabel: 'Inspect',
        message:
          'Thrown into an empty pit by his jealous brothers, Joseph was still watched over by God, who would lift him from suffering to save many lives.',
        position: { x: 7.8, z: 5.2 },
      };
    }
    if (hasEgyptMonuments && bookId === 'genesis' && chapter >= 39) {
      return {
        id: 'landmark_egypt_granary',
        name: 'Pharaoh’s Royal Granaries',
        actionLabel: 'Inspect',
        message:
          chapter >= 41
            ? 'Guided by Joseph’s God-given wisdom, storehouses filled with grain during seven abundant years prepare Egypt and the nations for famine.'
            : 'In the land of Egypt, the Lord remains faithful to Joseph through hardship, prison, and royal service.',
        position: { x: -10.5, z: 6.2 },
      };
    }
    if (hasStoneWell) {
      return {
        id: 'landmark_stone_well',
        name:
          chapter === 24
            ? 'Well at Nahor'
            : chapter === 29
            ? 'Well of Haran'
            : chapter === 16
            ? 'Beer Lahai Roi'
            : 'Covenant Well',
        actionLabel: 'Draw Water',
        message:
          chapter === 24
            ? 'Beside this stone well at evening, Rebekah kindly drew water for Abraham’s servant and all ten camels, answering his prayer.'
            : chapter === 29
            ? 'Jacob rolled away the heavy stone from the mouth of the well and watered Rachel’s flock as God guided him safely to Haran.'
            : 'In the dry lands of the patriarchs, each well marked God’s living provision and faithfulness to His promises.',
        position: { x: 9.2, z: 4.8 },
      };
    }
    if (hasFieldAltar) {
      return {
        id: 'landmark_altar',
        name:
          chapter === 22
            ? 'Altar on Mount Moriah'
            : isCovenantTorch
            ? 'Covenant Altar & Flame'
            : 'Altar of the Lord',
        actionLabel: 'Behold',
        message:
          chapter === 22
            ? 'Abraham built this altar on Mount Moriah, where the Lord provided a ram caught in the thicket—declaring, “The Lord Will Provide.”'
            : isCovenantTorch
            ? 'Beneath a sky full of stars, the smoking oven and burning torch sealed God’s everlasting covenant with Abraham.'
            : `At this field altar in Genesis ${chapter}, the patriarch called upon the name of the Lord and remembered His promise.`,
        position: { x: 8.5, z: -5.5 },
      };
    }
    if (hasTabernacle) {
      return {
        id: 'landmark_tabernacle',
        name: 'Wilderness Tabernacle',
        actionLabel: 'Behold',
        message: `In the wilderness of ${bookName} ${chapter}, the tent of meeting and guiding pillar stand at the center of Israel’s camp.`,
        position: { x: -10.5, z: -10.5 },
      };
    }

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
    hasSerpent: isGen && chapter === 3,
    hasCamel: biome === 'desert_exodus' || hasPatriarchCamp,
    hasFloodArk: biome === 'flood_waters',
    hasRainbow: biome === 'flood_waters' && chapter === 9,
    hasEdenTrees: biome === 'eden_garden',
    hasBabelTower: biome === 'babel_plain',
    hasOasisPalms: biome === 'desert_exodus' && !hasEgyptMonuments && !hasSodomSmoke,
    hasTempleColonnade: biome === 'temple_citadel',
    hasCrystalArch: biome === 'heavenly_city',
    hasFishingPier: biome === 'galilee_coast',
    hasPatriarchCamp,
    hasStoneWell,
    hasFieldAltar,
    isCovenantTorch,
    hasJacobLadder,
    hasSodomSmoke,
    hasMizpahCairn,
    hasEgyptMonuments,
    hasJosephCistern,
    hasTabernacle,
    isPalmOrCypress:
      biome === 'desert_exodus' || biome === 'galilee_coast' || biome === 'temple_citadel',
    physics,
    landmarkInteraction,
    groundHeightAt,
  };
}

export interface StoryLandmarkHandle {
  group: THREE.Group;
  colliders: StoryCollider[];
  update: (elapsed: number, dt: number, unlockedCount: number) => void;
  dispose: () => void;
}

/**
 * Builds composite 3–12+ part hero storyline landmarks directly grounded in each biome & chapter.
 */
export function buildStoryLandmarks(
  profile: StoryEnvironmentProfile,
  enableShadows: boolean,
  isHighDetail: boolean,
  accentHex: string
): StoryLandmarkHandle {
  const group = new THREE.Group();
  const colliders: StoryCollider[] = [];
  const disposables: { dispose: () => void }[] = [];

  const animatedRefs: {
    ark?: THREE.Group;
    rainbow?: THREE.Mesh;
    pillarGlow?: THREE.Mesh;
    edenAura?: THREE.Mesh;
    jewels?: THREE.Mesh[];
    flames?: THREE.Mesh[];
    ladderRungs?: THREE.Mesh[];
    smokePlumes?: { mesh: THREE.Mesh; baseY: number; phase: number }[];
    fishingBoat?: THREE.Group;
    wellWater?: THREE.Mesh;
  } = {};

  // Shared paired PBR texture helpers
  const stonePBR = createStoneMasonryPBR('#c2b59e', isHighDetail, isHighDetail ? 4 : 1);
  const woodPBR = createWoodPlankPBR('#6d4b2d', isHighDetail, isHighDetail ? 4 : 1);
  disposables.push(stonePBR, woodPBR);

  const masonryMat = new THREE.MeshStandardMaterial({
    map: stonePBR.map,
    bumpMap: stonePBR.bumpMap,
    bumpScale: 0.28,
    roughness: 0.88,
  });
  const timberMat = new THREE.MeshStandardMaterial({
    map: woodPBR.map,
    bumpMap: woodPBR.bumpMap,
    bumpScale: 0.22,
    roughness: 0.84,
  });
  const terracottaMat = new THREE.MeshStandardMaterial({
    color: 0xb66a45,
    roughness: 0.78,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf0c75e,
    roughness: 0.22,
    metalness: 0.86,
  });

  // ── 1. Garden of Eden Tree of Life & Four Rivers ──
  if (profile.hasEdenTrees) {
    const tx = 0;
    const tz = -3.2;
    const ty = profile.groundHeightAt(tx, tz);
    const treeGroup = new THREE.Group();
    treeGroup.position.set(tx, ty - 0.1, tz);

    const goldLeafMat = new THREE.MeshStandardMaterial({
      color: 0x4b9358,
      emissive: 0x205428,
      emissiveIntensity: 0.3,
      roughness: 0.68,
    });
    const fruitMat = new THREE.MeshStandardMaterial({
      color: 0xf4c85b,
      emissive: 0xd99b2a,
      emissiveIntensity: 0.78,
      roughness: 0.24,
      metalness: 0.42,
    });

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.58, 3.6, isHighDetail ? 14 : 8),
      timberMat
    );
    trunk.position.y = 1.8;
    trunk.castShadow = enableShadows;
    treeGroup.add(trunk);

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.35;
      const root = new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.4, 7), timberMat);
      root.position.set(Math.cos(a) * 0.55, 0.32, Math.sin(a) * 0.55);
      root.rotation.z = -Math.cos(a) * 0.75;
      root.rotation.x = Math.sin(a) * 0.75;
      treeGroup.add(root);
    }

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

  // ── 2. Patriarch Bedouin Tent Camp (Genesis 12–36) ──
  if (profile.hasPatriarchCamp) {
    const cx = -9.5;
    const cz = 5.2;
    const cy = profile.groundHeightAt(cx, cz);
    const camp = new THREE.Group();
    camp.position.set(cx, cy - 0.06, cz);
    camp.rotation.y = 0.65;

    const tentPBR = createStripedTentTexture('#8a4b32', '#4a2b1d', '#d9b57e', isHighDetail);
    disposables.push(tentPBR);
    const tentMat = new THREE.MeshStandardMaterial({
      map: tentPBR.map,
      bumpMap: tentPBR.bumpMap,
      bumpScale: 0.16,
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const rugPBR = createStripedTentTexture('#9e382e', '#d6a449', '#2b4a62', isHighDetail);
    disposables.push(rugPBR);
    const rugMat = new THREE.MeshStandardMaterial({
      map: rugPBR.map,
      roughness: 0.92,
    });

    // Pitched Bedouin ridge tent roof
    const roofGeo = new THREE.ConeGeometry(3.2, 1.9, 4);
    roofGeo.rotateY(Math.PI / 4);
    const roof = new THREE.Mesh(roofGeo, tentMat);
    roof.scale.set(1.38, 1, 0.95);
    roof.position.y = 2.05;
    roof.castShadow = enableShadows;
    camp.add(roof);

    // Side woven curtains
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.45, 0.12), tentMat);
    backWall.position.set(0, 0.72, -1.75);
    backWall.castShadow = enableShadows;
    camp.add(backWall);

    // Timber corner & ridge poles
    for (const [px, pz, ph] of [
      [-2.2, 1.4, 1.75],
      [2.2, 1.4, 1.75],
      [-2.2, -1.7, 1.85],
      [2.2, -1.7, 1.85],
      [0, 0, 2.95],
    ]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, ph, 6), timberMat);
      pole.position.set(px, ph * 0.5, pz);
      camp.add(pole);
    }

    // Woven hospitality carpet in tent doorway
    const rug = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 2.2), rugMat);
    rug.position.set(0, 0.03, 0.75);
    rug.receiveShadow = enableShadows;
    camp.add(rug);

    // Terracotta water amphora jars beside entrance
    for (let j = 0; j < 2; j++) {
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.62, 10), terracottaMat);
      jar.position.set(-1.65 + j * 0.5, 0.31, 1.25 + j * 0.18);
      jar.castShadow = enableShadows;
      camp.add(jar);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.22, 8), terracottaMat);
      neck.position.set(-1.65 + j * 0.5, 0.68, 1.25 + j * 0.18);
      camp.add(neck);
    }

    // Campfire stone ring + warm animated flame
    const fireX = 0.2;
    const fireZ = 2.95;
    for (let s = 0; s < 8; s++) {
      const a = (s / 8) * Math.PI * 2;
      const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), masonryMat);
      st.position.set(fireX + Math.cos(a) * 0.48, 0.1, fireZ + Math.sin(a) * 0.48);
      camp.add(st);
    }
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.26, 0.72, 7),
      new THREE.MeshBasicMaterial({ color: 0xffa83c })
    );
    flame.position.set(fireX, 0.42, fireZ);
    camp.add(flame);
    if (!animatedRefs.flames) animatedRefs.flames = [];
    animatedRefs.flames.push(flame);

    group.add(camp);
    colliders.push({ x: cx, z: cz, radius: 2.3 });
  }

  // ── 3. Dressed Stone Field Altar & Covenant Torch ──
  if (profile.hasFieldAltar) {
    const ax = 8.5;
    const az = -5.5;
    const ay = profile.groundHeightAt(ax, az);
    const altar = new THREE.Group();
    altar.position.set(ax, ay - 0.08, az);

    const step = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.36, 2.6), masonryMat);
    step.position.y = 0.18;
    step.receiveShadow = enableShadows;
    altar.add(step);

    const body = new THREE.Mesh(new THREE.BoxGeometry(2.3, 1.05, 1.8), masonryMat);
    body.position.y = 0.88;
    body.castShadow = enableShadows;
    body.receiveShadow = enableShadows;
    altar.add(body);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.2, 2.05), masonryMat);
    cap.position.y = 1.48;
    altar.add(cap);

    // Classic four altar corner horns
    for (const hx of [-1.1, 1.1]) {
      for (const hz of [-0.85, 0.85]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.36, 4), masonryMat);
        horn.position.set(hx, 1.72, hz);
        altar.add(horn);
      }
    }

    // Stacked offering wood logs + animated altar fire
    for (let l = 0; l < 3; l++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.3, 6), timberMat);
      log.rotation.z = Math.PI / 2;
      log.rotation.y = (l - 1) * 0.45;
      log.position.set(0, 1.65 + l * 0.04, 0);
      altar.add(log);
    }

    const flameH = profile.isCovenantTorch ? 1.75 : 0.95;
    const altarFlame = new THREE.Mesh(
      new THREE.ConeGeometry(profile.isCovenantTorch ? 0.46 : 0.32, flameH, 8),
      new THREE.MeshBasicMaterial({ color: profile.isCovenantTorch ? 0xffdd78 : 0xff9d33 })
    );
    altarFlame.position.set(0, 1.7 + flameH * 0.45, 0);
    altar.add(altarFlame);
    if (!animatedRefs.flames) animatedRefs.flames = [];
    animatedRefs.flames.push(altarFlame);

    if (profile.isCovenantTorch) {
      const halo = new THREE.Mesh(
        new THREE.RingGeometry(1.5, 2.2, 28),
        new THREE.MeshBasicMaterial({
          color: 0xffd268,
          transparent: true,
          opacity: 0.36,
          side: THREE.DoubleSide,
          depthWrite: false,
        })
      );
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = 0.08;
      altar.add(halo);
    }

    group.add(altar);
    colliders.push({ x: ax, z: az, radius: 1.8 });
  }

  // ── 4. Masonry Stone Well, Winch & Camel Drinking Trough (Gen 16, 21, 24, 26, 29) ──
  if (profile.hasStoneWell) {
    const wx = 9.2;
    const wz = 4.8;
    const wy = profile.groundHeightAt(wx, wz);
    const well = new THREE.Group();
    well.position.set(wx, wy - 0.08, wz);
    well.rotation.y = -0.45;

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.48, 1.05, 14, 1, false), masonryMat);
    rim.position.y = 0.52;
    rim.castShadow = enableShadows;
    rim.receiveShadow = enableShadows;
    well.add(rim);

    // Shimmering interior water disc
    const wellWater = new THREE.Mesh(
      new THREE.CircleGeometry(1.12, 16),
      new THREE.MeshStandardMaterial({
        color: 0x2d8dbf,
        emissive: 0x0f3b54,
        emissiveIntensity: 0.45,
        roughness: 0.12,
        metalness: 0.55,
      })
    );
    wellWater.rotation.x = -Math.PI / 2;
    wellWater.position.y = 1.07;
    well.add(wellWater);
    animatedRefs.wellWater = wellWater;

    // Timber winch posts + crossbeam + hanging bucket rope
    for (const px of [-1.25, 1.25]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.75, 8), timberMat);
      post.position.set(px, 1.55, 0);
      post.castShadow = enableShadows;
      well.add(post);
    }
    const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3.0, 8), timberMat);
    cross.rotation.z = Math.PI / 2;
    cross.position.set(0, 2.72, 0);
    well.add(cross);
    const rope = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.5, 6),
      new THREE.MeshStandardMaterial({ color: 0xc2a16b, roughness: 0.95 })
    );
    rope.position.set(0, 1.98, 0);
    well.add(rope);

    // Carved stone camel watering trough beside well
    const trough = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.55, 0.9), masonryMat);
    trough.position.set(0.3, 0.28, 2.05);
    trough.castShadow = enableShadows;
    well.add(trough);
    const tWater = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x3b9cc9, roughness: 0.15, metalness: 0.5 })
    );
    tWater.rotation.x = -Math.PI / 2;
    tWater.position.set(0.3, 0.57, 2.05);
    well.add(tWater);

    // Clay pitcher resting beside the well
    const pitcher = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.26, 0.64, 10), terracottaMat);
    pitcher.position.set(-1.55, 0.32, 0.8);
    pitcher.castShadow = enableShadows;
    well.add(pitcher);

    group.add(well);
    colliders.push({ x: wx, z: wz, radius: 1.65 });
  }

  // ── 5. Bethel Heavenly Ladder & Anointed Pillar (Genesis 28) ──
  if (profile.hasJacobLadder) {
    const lx = -8.5;
    const lz = -7.0;
    const ly = profile.groundHeightAt(lx, lz);
    const bethel = new THREE.Group();
    bethel.position.set(lx, ly - 0.1, lz);
    bethel.rotation.y = 0.55;

    // Anointed standing stone pillar at base
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.48, 2.1, 9),
      new THREE.MeshStandardMaterial({
        map: stonePBR.map,
        bumpMap: stonePBR.bumpMap,
        bumpScale: 0.24,
        roughness: 0.42,
        metalness: 0.18,
      })
    );
    pillar.position.set(1.4, 1.05, 0.8);
    pillar.castShadow = enableShadows;
    bethel.add(pillar);
    const oilCap = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), goldMat);
    oilCap.scale.set(1, 0.35, 1);
    oilCap.position.set(1.4, 2.12, 0.8);
    bethel.add(oilCap);

    // Ascending golden heavenly ladder
    const ladderGroup = new THREE.Group();
    ladderGroup.rotation.x = -0.22;
    const railH = 14.5;
    for (const rx of [-0.95, 0.95]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, railH, 8), goldMat);
      rail.position.set(rx, railH * 0.5, 0);
      ladderGroup.add(rail);
    }
    const ladderRungs: THREE.Mesh[] = [];
    for (let r = 1; r <= 11; r++) {
      const rung = new THREE.Mesh(
        new THREE.BoxGeometry(1.9, 0.11, 0.16),
        new THREE.MeshStandardMaterial({
          color: 0xffe89e,
          emissive: 0xf4c44e,
          emissiveIntensity: 0.95,
          roughness: 0.2,
          metalness: 0.5,
        })
      );
      rung.position.set(0, r * 1.18, 0);
      ladderGroup.add(rung);
      ladderRungs.push(rung);
    }
    // Soft vertical shaft of light
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 1.1, 15, 12, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfff0be,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    shaft.position.y = 7.2;
    ladderGroup.add(shaft);
    animatedRefs.ladderRungs = ladderRungs;

    bethel.add(ladderGroup);
    group.add(bethel);
    colliders.push({ x: lx, z: lz, radius: 1.4 });
  }

  // ── 6. Sodom & Gomorrah Smoking Ridge & Pillar of Salt (Genesis 19) ──
  if (profile.hasSodomSmoke) {
    const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x38322e, roughness: 0.96 });
    const emberMat = new THREE.MeshBasicMaterial({ color: 0xe86425 });
    const smokeMat = new THREE.MeshBasicMaterial({
      color: 0x615954,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
    });
    const smokePlumes: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];

    for (let i = 0; i < 3; i++) {
      const rx = 18 + i * 7.5;
      const rz = -30 - (i % 2) * 5;
      const crag = new THREE.Mesh(new THREE.ConeGeometry(4.2 + i * 0.6, 6.5 + (i % 2) * 2.5, 6), ridgeMat);
      crag.position.set(rx, 2.2, rz);
      group.add(crag);

      const ember = new THREE.Mesh(new THREE.SphereGeometry(0.95, 8, 6), emberMat);
      ember.position.set(rx, 0.9, rz + 2.8);
      group.add(ember);

      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5 + p * 0.5, 0), smokeMat);
        puff.position.set(rx + (p - 1) * 0.9, 5.5 + p * 2.4, rz);
        group.add(puff);
        smokePlumes.push({ mesh: puff, baseY: 5.5, phase: i * 1.4 + p * 2.1 });
      }
    }
    animatedRefs.smokePlumes = smokePlumes;

    // Crystalline White Pillar of Salt overlooking the valley
    const sx = 10.5;
    const sz = -7.5;
    const sy = profile.groundHeightAt(sx, sz);
    const saltPillar = new THREE.Group();
    saltPillar.position.set(sx, sy - 0.05, sz);
    const saltMat = new THREE.MeshStandardMaterial({
      color: 0xf4f3ef,
      roughness: 0.28,
      metalness: 0.14,
    });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.52, 2.2, 7), saltMat);
    body.position.y = 1.1;
    body.castShadow = enableShadows;
    saltPillar.add(body);
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), saltMat);
    head.position.y = 2.38;
    saltPillar.add(head);
    group.add(saltPillar);
    colliders.push({ x: sx, z: sz, radius: 0.8 });
  }

  // ── 7. Mizpah / Galeed Covenant Cairn (Genesis 31) ──
  if (profile.hasMizpahCairn) {
    const mx = 7.8;
    const mz = -5.2;
    const my = profile.groundHeightAt(mx, mz);
    const cairn = new THREE.Group();
    cairn.position.set(mx, my - 0.08, mz);

    for (let layer = 0; layer < 3; layer++) {
      const count = 6 - layer * 2;
      const rad = 1.1 - layer * 0.3;
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + layer * 0.5;
        const st = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42 - layer * 0.06, 0), masonryMat);
        st.scale.set(1.2, 0.72, 1.0);
        st.position.set(Math.cos(a) * rad, 0.28 + layer * 0.44, Math.sin(a) * rad);
        st.castShadow = enableShadows;
        cairn.add(st);
      }
    }
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.4, 7), masonryMat);
    pillar.position.set(0, 1.45, -1.65);
    pillar.castShadow = enableShadows;
    cairn.add(pillar);
    group.add(cairn);
    colliders.push({ x: mx, z: mz, radius: 1.5 });
  }

  // ── 8. Egypt Pyramids, Pharaoh's Granaries, Palace Gate & Joseph's Cistern (Gen 12, 37, 39–41) ──
  if (profile.hasEgyptMonuments) {
    const pyrPBR = createSandstonePyramidPBR(isHighDetail);
    const plasterPBR = createPlasterBrickPBR('#d8bc8e', isHighDetail);
    disposables.push(pyrPBR, plasterPBR);

    const pyramidMat = new THREE.MeshStandardMaterial({
      map: pyrPBR.map,
      bumpMap: pyrPBR.bumpMap,
      bumpScale: 0.35,
      roughness: 0.9,
    });
    const palaceMat = new THREE.MeshStandardMaterial({
      map: plasterPBR.map,
      bumpMap: plasterPBR.bumpMap,
      bumpScale: 0.22,
      roughness: 0.85,
    });
    const bannerMat = new THREE.MeshStandardMaterial({
      color: 0xa62f2c,
      roughness: 0.75,
      side: THREE.DoubleSide,
    });

    // Twin golden-sandstone pyramids framing the horizon
    const makePyramid = (px: number, pz: number, baseR: number, h: number) => {
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(baseR, h, 4), pyramidMat);
      pyr.rotation.y = Math.PI / 4;
      pyr.position.set(px, h * 0.42 - 1.0, pz);
      group.add(pyr);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(baseR * 0.12, h * 0.12, 4), goldMat);
      cap.rotation.y = Math.PI / 4;
      cap.position.set(px, h * 0.86 - 1.0, pz);
      group.add(cap);
    };
    makePyramid(-26, -38, 12.5, 16.5);
    makePyramid(24, -40, 9.5, 12.8);

    // Pharaoh's mudbrick domed grain storehouses
    const gx = -10.5;
    const gz = 6.2;
    const gy = profile.groundHeightAt(gx, gz);
    const granary = new THREE.Group();
    granary.position.set(gx, gy - 0.1, gz);
    granary.rotation.y = 0.55;
    for (let s = 0; s < 3; s++) {
      const ox = (s - 1) * 2.15;
      const silo = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.08, 2.2, 12), palaceMat);
      silo.position.set(ox, 1.1, 0);
      silo.castShadow = enableShadows;
      granary.add(silo);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.96, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2),
        palaceMat
      );
      dome.position.set(ox, 2.2, 0);
      granary.add(dome);
      const chute = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.72, 0.25),
        new THREE.MeshStandardMaterial({ color: 0x3b2a19, roughness: 0.95 })
      );
      chute.position.set(ox, 0.52, 1.02);
      granary.add(chute);
    }
    group.add(granary);
    colliders.push({ x: gx, z: gz, radius: 2.3 });

    // Royal courtyard pylon gate with crimson & gold banners
    const px = 10.2;
    const pz = -5.8;
    const py = profile.groundHeightAt(px, pz);
    const pylon = new THREE.Group();
    pylon.position.set(px, py - 0.1, pz);
    pylon.rotation.y = -0.6;
    for (const sx of [-1.75, 1.75]) {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(1.45, 4.2, 1.25), palaceMat);
      tower.position.set(sx, 2.1, 0);
      tower.castShadow = enableShadows;
      pylon.add(tower);
      const banner = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 2.2), bannerMat);
      banner.position.set(sx, 2.4, 0.68);
      pylon.add(banner);
    }
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(5.1, 0.65, 1.35), goldMat);
    lintel.position.set(0, 4.15, 0);
    pylon.add(lintel);
    group.add(pylon);
    colliders.push({ x: px, z: pz, radius: 2.0 });
  }

  if (profile.hasJosephCistern) {
    const dx = 7.8;
    const dz = 5.2;
    const dy = profile.groundHeightAt(dx, dz);
    const cistern = new THREE.Group();
    cistern.position.set(dx, dy - 0.08, dz);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.55, 0.62, 12), masonryMat);
    ring.position.y = 0.3;
    ring.castShadow = enableShadows;
    cistern.add(ring);
    const voidDisk = new THREE.Mesh(
      new THREE.CircleGeometry(1.08, 12),
      new THREE.MeshBasicMaterial({ color: 0x16120e })
    );
    voidDisk.rotation.x = -Math.PI / 2;
    voidDisk.position.y = 0.63;
    cistern.add(voidDisk);
    group.add(cistern);
    colliders.push({ x: dx, z: dz, radius: 1.5 });
  }

  // ── 9. Noah's Ark (with hull ribs & gangplank) ──
  if (profile.hasFloodArk) {
    const ark = new THREE.Group();
    const ax = 15.5;
    const az = -17.5;
    const ay = profile.groundHeightAt(ax, az);
    ark.position.set(ax, Math.max(0.15, ay), az);
    ark.rotation.y = -0.7;

    const pitchPBR = createWoodPlankPBR('#5a3922', isHighDetail, 4);
    const roofPBR = createWoodPlankPBR('#855c3a', isHighDetail, 4);
    disposables.push(pitchPBR, roofPBR);

    const pitchWoodMat = new THREE.MeshStandardMaterial({
      map: pitchPBR.map,
      bumpMap: pitchPBR.bumpMap,
      bumpScale: 0.25,
      roughness: 0.72,
      metalness: 0.06,
    });
    const roofWoodMat = new THREE.MeshStandardMaterial({
      map: roofPBR.map,
      bumpMap: roofPBR.bumpMap,
      bumpScale: 0.2,
      roughness: 0.85,
    });
    const windowGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffe19c,
      emissive: 0xd99b38,
      emissiveIntensity: 0.85,
      roughness: 0.25,
    });

    const hull = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.2, 16.5), pitchWoodMat);
    hull.position.y = 1.6;
    hull.castShadow = enableShadows;
    hull.receiveShadow = enableShadows;
    ark.add(hull);

    // Structural exterior ribs along the gopherwood hull
    for (let r = -6; r <= 6; r += 3) {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(5.45, 3.25, 0.3), timberMat);
      rib.position.set(0, 1.6, r);
      ark.add(rib);
    }

    const bow = new THREE.Mesh(new THREE.ConeGeometry(3.3, 4.4, 4), pitchWoodMat);
    bow.rotation.set(Math.PI / 2, Math.PI / 4, 0);
    bow.scale.set(1.12, 1, 0.72);
    bow.position.set(0, 1.6, 10.4);
    ark.add(bow);
    const stern = bow.clone();
    stern.rotation.set(-Math.PI / 2, Math.PI / 4, 0);
    stern.position.z = -10.4;
    ark.add(stern);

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

    const door = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.2, 1.7), roofWoodMat);
    door.position.set(-2.64, 1.4, 0);
    ark.add(door);

    const gangplank = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.16, 1.6), roofWoodMat);
    gangplank.position.set(-4.6, 0.55, 0);
    gangplank.rotation.z = 0.28;
    ark.add(gangplank);

    group.add(ark);
    animatedRefs.ark = ark;
  }

  // ── 10. Covenant Rainbow Arch ──
  if (profile.hasRainbow) {
    const rbTex = createRainbowTexture();
    disposables.push(rbTex);
    const rbGeo = new THREE.TorusGeometry(46, 3.2, 8, 56, Math.PI);
    const rbMat = new THREE.MeshBasicMaterial({
      map: rbTex,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rainbow = new THREE.Mesh(rbGeo, rbMat);
    rainbow.position.set(0, -2, -32);
    group.add(rainbow);
    animatedRefs.rainbow = rainbow;
  }

  // ── 11. Tower of Babel Ziggurat ──
  if (profile.hasBabelTower) {
    const tx = -12.5;
    const tz = 14.5;
    const ty = profile.groundHeightAt(tx, tz);
    const tower = new THREE.Group();
    tower.position.set(tx, ty - 0.3, tz);

    const brickPBR = createStoneMasonryPBR('#c89a6e', isHighDetail, 4, 3, 1);
    disposables.push(brickPBR);
    const brickMat = new THREE.MeshStandardMaterial({
      map: brickPBR.map,
      bumpMap: brickPBR.bumpMap,
      bumpScale: 0.32,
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
    tiers.forEach((t) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.w), brickMat);
      m.position.y = t.y;
      m.castShadow = enableShadows;
      m.receiveShadow = enableShadows;
      tower.add(m);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(t.w + 0.18, 0.22, t.w + 0.18), mortarMat);
      trim.position.y = t.y + t.h * 0.5;
      tower.add(trim);
    });

    // Glowing summit brazier
    const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.42, 0.55, 8), goldMat);
    brazier.position.y = 10.12;
    tower.add(brazier);
    const bFlame = new THREE.Mesh(
      new THREE.ConeGeometry(0.45, 1.35, 8),
      new THREE.MeshBasicMaterial({ color: 0xffb347 })
    );
    bFlame.position.y = 10.95;
    tower.add(bFlame);
    if (!animatedRefs.flames) animatedRefs.flames = [];
    animatedRefs.flames.push(bFlame);

    const ramp = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 7.2), mortarMat);
    ramp.position.set(3.2, 2.2, 2.4);
    ramp.rotation.x = -0.45;
    tower.add(ramp);

    for (let b = 0; b < 5; b++) {
      const stack = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.45, 0.5), brickMat);
      stack.position.set(5.8 + (b % 2) * 1.1, 0.22, -2 + b * 1.1);
      stack.rotation.y = b * 0.4;
      tower.add(stack);
    }

    group.add(tower);
    colliders.push({ x: tx, z: tz, radius: 5.2 });
  }

  // ── 12. Wilderness Pillar of Cloud/Fire & Tabernacle Courtyard ──
  if (profile.hasOasisPalms || profile.hasTabernacle) {
    const px = -10.5;
    const pz = -10.5;
    const py = profile.groundHeightAt(px, pz);
    const pillar = new THREE.Group();
    pillar.position.set(px, py, pz);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.45, 0.45, 8), masonryMat);
    base.position.y = 0.22;
    pillar.add(base);

    const pillarGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.44, 12.5, isHighDetail ? 14 : 8, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xffe4b2,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    pillarGlow.position.y = 6.4;
    pillar.add(pillarGlow);
    animatedRefs.pillarGlow = pillarGlow;
    group.add(pillar);

    if (profile.hasTabernacle) {
      const tab = new THREE.Group();
      tab.position.set(px, py - 0.06, pz + 3.8);
      const linenMat = new THREE.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.9, side: THREE.DoubleSide });
      const sanct = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.1, 2.2), goldMat);
      sanct.position.y = 1.05;
      sanct.castShadow = enableShadows;
      tab.add(sanct);
      const roofCover = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.35, 2.45), new THREE.MeshStandardMaterial({ color: 0x6c422c, roughness: 0.9 }));
      roofCover.position.y = 2.2;
      tab.add(roofCover);
      // Courtyard fence curtains
      const fenceL = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.0), linenMat);
      fenceL.position.set(-2.9, 0.5, 0.2);
      fenceL.rotation.y = Math.PI / 2;
      tab.add(fenceL);
      const fenceR = fenceL.clone();
      fenceR.position.x = 2.9;
      tab.add(fenceR);
      group.add(tab);
      colliders.push({ x: px, z: pz + 3.8, radius: 1.8 });
    }

    // Distant horizon sandstone mesas framing the desert
    const mesaMat = new THREE.MeshStandardMaterial({
      color: 0xc29362,
      map: stonePBR.map,
      bumpMap: stonePBR.bumpMap,
      bumpScale: 0.25,
      roughness: 0.92,
    });
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + 0.5;
      const mesa = new THREE.Mesh(
        new THREE.CylinderGeometry(4.5 + i, 7.5 + i * 1.2, 6 + (i % 2) * 3, 7),
        mesaMat
      );
      mesa.position.set(Math.cos(ang) * 44, 2.2, Math.sin(ang) * 44);
      group.add(mesa);
    }
  }

  // ── 13. Temple Colonnade Twin Brass Pillars (Jachin & Boaz) ──
  if (profile.hasTempleColonnade) {
    const tz = 12;
    const ty = profile.groundHeightAt(0, tz);
    for (const px of [-2.4, 2.4]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 4.1, 14), goldMat);
      p.position.set(px, ty + 2.05, tz - 3.6);
      p.castShadow = enableShadows;
      group.add(p);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 8), goldMat);
      cap.position.set(px, ty + 4.25, tz - 3.6);
      group.add(cap);
    }
  }

  // ── 14. Heavenly City Jewel Archway ──
  if (profile.hasCrystalArch) {
    const archGroup = new THREE.Group();
    const az = 12;
    archGroup.position.set(0, profile.groundHeightAt(0, az), az);
    const pearlMat = new THREE.MeshStandardMaterial({
      color: 0xf7f4ed,
      roughness: 0.22,
      metalness: 0.25,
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
          emissiveIntensity: 1.15,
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

  // ── 15. Sea of Galilee Timber Pier & Moored Fishing Boat ──
  if (profile.hasFishingPier) {
    const pier = new THREE.Group();
    pier.position.set(16.2, 0.05, 8.8);
    pier.rotation.y = 0.52;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 7.6), timberMat);
    deck.position.y = 0.55;
    deck.castShadow = enableShadows;
    deck.receiveShadow = enableShadows;
    pier.add(deck);
    for (let p = 0; p < 4; p++) {
      for (const sx of [-0.88, 0.88]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 2.1, 8), timberMat);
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

    // Moored wooden Galilean fishing boat bobbing gently beside pier
    const boat = new THREE.Group();
    boat.position.set(20.6, profile.physics.waterLevel + 0.18, 11.2);
    boat.rotation.y = -0.35;
    const boatHull = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.65, 4.4), timberMat);
    boatHull.position.y = 0.25;
    boatHull.castShadow = enableShadows;
    boat.add(boatHull);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 3.3, 6), timberMat);
    mast.position.set(0, 1.8, -0.2);
    boat.add(mast);
    const sail = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.7),
      new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.9, side: THREE.DoubleSide })
    );
    sail.position.set(0, 2.15, -0.1);
    sail.rotation.y = 0.25;
    boat.add(sail);
    group.add(boat);
    animatedRefs.fishingBoat = boat;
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
        0.54 + Math.min(0.26, unlockedCount * 0.05) + Math.sin(elapsed * 0.7) * 0.05;
    }
    if (animatedRefs.jewels) {
      animatedRefs.jewels.forEach((j, i) => {
        j.rotation.y = elapsed * 1.4 + i * 0.5;
      });
    }
    if (animatedRefs.flames) {
      animatedRefs.flames.forEach((f, i) => {
        const flicker = 0.88 + Math.sin(elapsed * 11.0 + i * 2.3) * 0.14;
        f.scale.set(0.95 + Math.sin(elapsed * 8.0 + i) * 0.06, flicker, 0.95);
        f.rotation.y = elapsed * 1.8 + i;
      });
    }
    if (animatedRefs.ladderRungs) {
      animatedRefs.ladderRungs.forEach((rung, i) => {
        const mat = rung.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.72 + Math.sin(elapsed * 2.6 - i * 0.55) * 0.42;
      });
    }
    if (animatedRefs.smokePlumes) {
      animatedRefs.smokePlumes.forEach((sp) => {
        const cycle = (elapsed * 0.45 + sp.phase) % 1;
        sp.mesh.position.y = sp.baseY + cycle * 9.5;
        sp.mesh.scale.setScalar(0.85 + cycle * 1.2);
      });
    }
    if (animatedRefs.fishingBoat) {
      animatedRefs.fishingBoat.position.y =
        profile.physics.waterLevel + 0.16 + Math.sin(elapsed * 1.4) * 0.08;
      animatedRefs.fishingBoat.rotation.z = Math.sin(elapsed * 1.1) * 0.045;
    }
    if (animatedRefs.wellWater) {
      (animatedRefs.wellWater.material as THREE.MeshStandardMaterial).emissiveIntensity =
        0.38 + Math.sin(elapsed * 2.2) * 0.12;
    }
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose());
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
    if (group.parent) group.parent.remove(group);
  };

  return { group, colliders, update, dispose };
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
    weather === 'rain' ? (isHighDetail ? 460 : 180) : isHighDetail ? 220 : 90;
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
    sun_motes: isHighDetail ? 0.3 : 0.32,
    petals: isHighDetail ? 0.28 : 0.3,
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
