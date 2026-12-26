import * as THREE from 'three';
import { ModelLoader, SkinnedActorController } from './ModelLoader';
import {
  AnimalSpecies,
  DetailedAnimalRig,
  DetailedHumanRig,
  HumanBuild,
  HumanProp,
  buildDetailedAnimal,
  buildDetailedBoat,
  buildDetailedDolphin,
  buildDetailedFish,
  buildDetailedHuman,
  buildDetailedTurtle,
  buildDetailedWhale,
} from './ProceduralActors';
import {
  createFoamTexture,
  createStoneMasonryTexture,
  createWaterTextures,
} from './ProceduralTextures';
import { StoryCollider, StoryEnvironmentProfile } from './StoryEnvironment';

const _tmpDir = new THREE.Vector3();

export type InteractionKind = 'human' | 'animal' | 'sea' | 'object';

export interface WorldInteraction {
  id: string;
  kind: InteractionKind;
  name: string;
  actionLabel: string;
  message: string;
  position: { x: number; z: number };
}

interface SeaFishActor {
  group: THREE.Group;
  tail: THREE.Mesh;
  radius: number;
  baseAngle: number;
  speed: number;
  depth: number;
  phase: number;
  dir: number;
}

interface DolphinActor {
  group: THREE.Group;
  tail: THREE.Mesh;
  splashRing: THREE.Mesh;
  radius: number;
  angleOffset: number;
  speed: number;
  phase: number;
}

interface WhaleActor {
  group: THREE.Group;
  tail: THREE.Mesh;
  spout: THREE.Mesh;
  radius: number;
  speed: number;
  phase: number;
}

interface TurtleActor {
  group: THREE.Group;
  flippers: THREE.Mesh[];
  radius: number;
  speed: number;
  phase: number;
}

interface LandAnimalActor extends DetailedAnimalRig {
  id: string;
  species: AnimalSpecies;
  name: string;
  message: string;
  homeX: number;
  homeZ: number;
  wanderR: number;
  angle: number;
  speed: number;
  phase: number;
  greetPulse: number;
  followTimer: number;
  glbCtrl?: SkinnedActorController | null;
}

interface HumanActor extends DetailedHumanRig {
  id: string;
  name: string;
  role: string;
  message: string;
  homeX: number;
  homeZ: number;
  walkR: number;
  angle: number;
  speed: number;
  phase: number;
  wavePulse: number;
  glbCtrl?: SkinnedActorController | null;
}

export interface LivingWorldReveal {
  waterReady: boolean;
  springReady: boolean;
  seaReady: boolean;
  animalsReady: boolean;
  humansReady: boolean;
  companionsReady: boolean;
  altarReady: boolean;
  boatReady: boolean;
}

export interface RaycastTarget {
  id: string;
  object: THREE.Object3D;
}

export interface LivingWorldHandle {
  root: THREE.Group;
  shoreFoam: THREE.Mesh;
  boatGroup: THREE.Group;
  altarFlame: THREE.Mesh;
  altarGlow: THREE.Mesh;
  springRing: THREE.Mesh;
  raycastTargets: RaycastTarget[];
  getDynamicColliders: () => StoryCollider[];
  update: (params: {
    elapsed: number;
    dt: number;
    playerX: number;
    playerZ: number;
    unlockedCount: number;
    celebratePulse: number;
    waterLevel: number;
    waveAmplitude: number;
    waveSpeed: number;
    reveal: LivingWorldReveal;
    groundHeightAt: (x: number, z: number) => number;
  }) => { nearbyInteraction: WorldInteraction | null };
  triggerInteraction: (id: string) => WorldInteraction | null;
  dispose: () => void;
}

export interface LivingWorldOptions {
  bookName: string;
  chapter: number;
  primaryHex: string;
  accentHex: string;
  groundHex: string;
  enableShadows: boolean;
  isMobileLite: boolean;
  maxAnisotropy: number;
  envProfile: StoryEnvironmentProfile;
  initialReveal: LivingWorldReveal;
  groundHeightAt: (x: number, z: number) => number;
}

export function createLivingWorld(
  waterMat: THREE.MeshStandardMaterial,
  opts: LivingWorldOptions
): LivingWorldHandle {
  const isHighDetail = !opts.isMobileLite;
  const root = new THREE.Group();
  const raycastTargets: RaycastTarget[] = [];
  const dynamicColliders: StoryCollider[] = [];
  const glbControllers: SkinnedActorController[] = [];
  let disposed = false;

  // Upgrade water surface with procedural shimmer albedo + bump map (bump enabled on PC High)
  const waterTex = createWaterTextures(isHighDetail, opts.maxAnisotropy);
  waterMat.map = waterTex.ripple;
  if (isHighDetail) {
    waterMat.bumpMap = waterTex.bump;
    waterMat.bumpScale = 0.08;
  }
  waterMat.needsUpdate = true;

  const initRev = opts.initialReveal;

  // Coastal shore foam ring
  const foamTex = createFoamTexture();
  const shoreFoam = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 54),
    new THREE.MeshBasicMaterial({
      map: foamTex,
      transparent: true,
      opacity: initRev.waterReady ? 0.72 : 0.0,
      depthWrite: false,
    })
  );
  shoreFoam.rotation.x = -Math.PI / 2;
  shoreFoam.position.y = opts.envProfile.physics.waterLevel + 0.04;
  root.add(shoreFoam);

  // Sea creatures container (fish, dolphins, whale, sea turtles)
  const seaGroup = new THREE.Group();
  seaGroup.visible = initRev.seaReady;
  root.add(seaGroup);

  const fishes: SeaFishActor[] = [];
  const fishCount = isHighDetail ? 22 : 12;
  const fishPalette = [
    [0xf49d37, 0xffd27a],
    [0x4eb8d9, 0xa8e6f7],
    [0xe96b59, 0xffb3a1],
    [0x6ed49c, 0xc3f4d8],
  ];
  for (let i = 0; i < fishCount; i++) {
    const [bCol, fCol] = fishPalette[i % fishPalette.length];
    const fish = buildDetailedFish(bCol, fCol, isHighDetail);
    seaGroup.add(fish.group);
    fishes.push({
      ...fish,
      radius: 17.6 + (i % 5) * 1.75,
      baseAngle: (i / fishCount) * Math.PI * 2,
      speed: 0.34 + (i % 3) * 0.08,
      depth: 0.04 + (i % 2) * 0.04,
      phase: i * 0.7,
      dir: i % 2 === 0 ? 1 : -1,
    });
  }

  const dolphins: DolphinActor[] = [];
  const dolphinCount = isHighDetail ? 4 : 3;
  for (let i = 0; i < dolphinCount; i++) {
    const d = buildDetailedDolphin(isHighDetail);
    const splashRing = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 0.75, isHighDetail ? 24 : 16),
      new THREE.MeshBasicMaterial({
        color: 0xe8f7ff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    splashRing.rotation.x = -Math.PI / 2;
    splashRing.position.y = opts.envProfile.physics.waterLevel + 0.05;
    seaGroup.add(d.group, splashRing);
    dolphins.push({
      ...d,
      splashRing,
      radius: 21.5 + i * 2.5,
      angleOffset: i * 1.65,
      speed: 0.24 + i * 0.03,
      phase: i * 1.7,
    });
  }

  const whaleBuilt = buildDetailedWhale(isHighDetail);
  seaGroup.add(whaleBuilt.group);
  const whale: WhaleActor = {
    ...whaleBuilt,
    radius: 30,
    speed: 0.11,
    phase: 0.8,
  };

  const turtles: TurtleActor[] = [];
  const turtleCount = isHighDetail ? 4 : 3;
  for (let i = 0; i < turtleCount; i++) {
    const t = buildDetailedTurtle(isHighDetail);
    seaGroup.add(t.group);
    turtles.push({
      ...t,
      radius: 16.5 + i * 1.25,
      speed: 0.13 + i * 0.02,
      phase: i * 2.1,
    });
  }

  // Storyline-aware land animals
  const animalConfigs: {
    id: string;
    species: AnimalSpecies;
    name: string;
    message: string;
    x: number;
    z: number;
    wanderR: number;
  }[] = [
    {
      id: 'animal_lamb_1',
      species: 'sheep',
      name: 'Gentle Lamb',
      message: `The gentle lamb trots peacefully near your feet in ${opts.bookName} ${opts.chapter}, echoing how the Lord shepherds His flock.`,
      x: -5.2,
      z: 6.8,
      wanderR: 1.8,
    },
    {
      id: 'animal_sheep_2',
      species: 'sheep',
      name: 'Flock Sheep',
      message: `Woolly sheep graze together across ${opts.envProfile.biomeLabel}, resting beneath God’s watchful care.`,
      x: -6.8,
      z: 4.5,
      wanderR: 1.5,
    },
    {
      id: 'animal_lion',
      species: 'lion',
      name: 'Noble Lion',
      message: `The lion strides in calm strength, honoring God’s majesty over every living creature in ${opts.bookName} ${opts.chapter}.`,
      x: 7.4,
      z: -3.2,
      wanderR: 2.2,
    },
    {
      id: 'animal_deer',
      species: 'deer',
      name: 'Graceful Stag',
      message: `The stag lifts its branching antlers across ${opts.envProfile.biomeLabel}, alert to every wonder God speaks in ${opts.bookName} ${opts.chapter}.`,
      x: -8.0,
      z: -3.0,
      wanderR: 2.5,
    },
    {
      id: 'animal_ox',
      species: 'ox',
      name: 'Strong Ox',
      message: `The ox stands faithfully along the ridge, representing steady labor and provision in ${opts.bookName} ${opts.chapter}.`,
      x: 5.2,
      z: 5.6,
      wanderR: 1.6,
    },
    {
      id: 'animal_fawn',
      species: 'fawn',
      name: 'Spotted Fawn',
      message: `The young fawn bounds lightly through ${opts.envProfile.biomeLabel} alongside the elders of the field.`,
      x: 2.8,
      z: -13.0,
      wanderR: 2.0,
    },
  ];

  if (opts.envProfile.hasCamel) {
    animalConfigs.push({
      id: 'animal_camel',
      species: 'camel',
      name: 'Caravan Camel',
      message: `Built for long desert journeys, the camel carries travelers steadily through the wilderness of ${opts.bookName} ${opts.chapter}.`,
      x: -3.6,
      z: -10.8,
      wanderR: 1.9,
    });
  }

  if (opts.envProfile.hasSerpent) {
    animalConfigs.push({
      id: 'animal_serpent',
      species: 'serpent',
      name: 'Cunning Serpent',
      message: `In Genesis 3, the serpent questioned God’s command beside the garden tree—remind yourself to trust God’s true word.`,
      x: 2.1,
      z: -4.2,
      wanderR: 1.2,
    });
  }

  const animalsGroup = new THREE.Group();
  animalsGroup.scale.setScalar(initRev.animalsReady ? 1 : 0.001);
  animalsGroup.visible = initRev.animalsReady;
  root.add(animalsGroup);

  const animals: LandAnimalActor[] = animalConfigs.map((cfg, i) => {
    const built = buildDetailedAnimal(cfg.species, isHighDetail, opts.enableShadows);
    built.group.position.set(cfg.x, opts.groundHeightAt(cfg.x, cfg.z), cfg.z);
    animalsGroup.add(built.group);
    raycastTargets.push({ id: cfg.id, object: built.group });
    return {
      ...built,
      id: cfg.id,
      species: cfg.species,
      name: cfg.name,
      message: cfg.message,
      homeX: cfg.x,
      homeZ: cfg.z,
      wanderR: cfg.wanderR,
      angle: i * 1.1,
      speed: cfg.species === 'serpent' ? 0.55 : 0.42 + (i % 3) * 0.1,
      phase: i * 0.9,
      greetPulse: 0,
      followTimer: 0,
    };
  });

  // Anatomically distinct human companions (elder, female, male builds)
  const humanConfigs: {
    id: string;
    build: HumanBuild;
    name: string;
    role: string;
    prop: HumanProp;
    robeHex: number;
    cloakHex: number;
    sashHex: number;
    skinHex: number;
    x: number;
    z: number;
    message: string;
  }[] = [
    {
      id: 'human_keeper',
      build: 'elder',
      name: opts.envProfile.hasFloodArk ? 'Noah, Builder of Faith' : 'Elder Witness',
      role: 'Scroll Keeper',
      prop: 'scroll',
      robeHex: 0xefe5d2,
      cloakHex: 0x4b5c78,
      sashHex: 0xd4a853,
      skinHex: 0xc99672,
      x: -3.2,
      z: -4.2,
      message: `Welcome to ${opts.envProfile.biomeLabel}. Walk from beacon to beacon to witness every sign and wonder God performs in ${opts.bookName} Chapter ${opts.chapter}.`,
    },
    {
      id: 'human_water',
      build: 'female',
      name: opts.bookName === 'Genesis' && opts.chapter <= 3 ? 'Eve by the River' : 'Miriam by the Spring',
      role: 'Water Bearer',
      prop: 'jar',
      robeHex: 0xf0e4d8,
      cloakHex: 0x8f4e48,
      sashHex: 0xe6c373,
      skinHex: 0xd4a17c,
      x: 4.8,
      z: -0.6,
      message: `Pause by the shining waters—fish, sea turtles, leaping dolphins, and the great whale all reflect God’s living craftsmanship.`,
    },
    {
      id: 'human_shepherd',
      build: 'male',
      name: 'Watchful Shepherd',
      role: 'Keeper of Flocks',
      prop: 'staff',
      robeHex: 0xe5dac6,
      cloakHex: 0x5c6e4b,
      sashHex: 0xc29349,
      skinHex: 0xc9936d,
      x: -5.5,
      z: 2.2,
      message: `Approach the lamb, lion, stag, ox${opts.envProfile.hasCamel ? ', or camel' : ''} and click or press E to greet them—some will happily trot beside you.`,
    },
    {
      id: 'human_harvester',
      build: 'male',
      name: 'Pavilion Steward',
      role: 'Host of the Summit',
      prop: 'sheaf',
      robeHex: 0xf2eadb,
      cloakHex: 0x6f553b,
      sashHex: 0xd4a853,
      skinHex: 0xc8926e,
      x: 2.9,
      z: 10.6,
      message: `Once all six beacons shine brightly, complete the ${opts.bookName} ${opts.chapter} quiz to record your progress.`,
    },
  ];

  const humans: HumanActor[] = humanConfigs.map((cfg, i) => {
    const built = buildDetailedHuman({
      build: cfg.build,
      robeHex: cfg.robeHex,
      cloakHex: cfg.cloakHex,
      sashHex: cfg.sashHex,
      skinHex: cfg.skinHex,
      prop: cfg.prop,
      isHighDetail,
      castShadow: opts.enableShadows,
    });
    built.group.position.set(cfg.x, opts.groundHeightAt(cfg.x, cfg.z), cfg.z);
    const startOn = i === 0 ? initRev.humansReady : initRev.companionsReady;
    built.group.scale.setScalar(startOn ? 1 : 0.001);
    built.group.visible = startOn;
    root.add(built.group);
    raycastTargets.push({ id: cfg.id, object: built.group });
    return {
      ...built,
      id: cfg.id,
      name: cfg.name,
      role: cfg.role,
      message: cfg.message,
      homeX: cfg.x,
      homeZ: cfg.z,
      walkR: i === 3 ? 0.55 : 1.05,
      angle: i * 1.4,
      speed: 0.48,
      phase: i * 1.3,
      wavePulse: 0,
    };
  });

  // Optional custom .glb skeletal models (silently keep procedural actors if files aren't provided)
  const swapProceduralForGlb = (
    parent: THREE.Group,
    ctrl: SkinnedActorController
  ) => {
    parent.children.forEach((child) => {
      child.visible = false;
    });
    parent.add(ctrl.root);
    glbControllers.push(ctrl);
  };

  animals.forEach((a) => {
    if (a.species === 'serpent') return; // preserve undulating Genesis 3 serpent
    const targetHeight =
      a.species === 'camel'
        ? 1.95
        : a.species === 'ox'
        ? 1.35
        : a.species === 'deer'
        ? 1.4
        : a.species === 'lion'
        ? 1.05
        : a.species === 'fawn'
        ? 0.85
        : 0.92;
    void ModelLoader.instantiateActor('animal', {
      targetHeight,
      castShadow: opts.enableShadows,
      receiveShadow: opts.enableShadows,
      initialState: 'idle',
    }).then((ctrl) => {
      if (!ctrl) return;
      if (disposed) {
        ctrl.dispose();
        return;
      }
      a.glbCtrl = ctrl;
      swapProceduralForGlb(a.group, ctrl);
    });
  });

  humans.forEach((h, idx) => {
    void ModelLoader.instantiateActor('npc', {
      targetHeight: humanConfigs[idx]?.build === 'female' ? 1.76 : 1.88,
      castShadow: opts.enableShadows,
      receiveShadow: opts.enableShadows,
      initialState: 'idle',
    }).then((ctrl) => {
      if (!ctrl) return;
      if (disposed) {
        ctrl.dispose();
        return;
      }
      h.glbCtrl = ctrl;
      swapProceduralForGlb(h.group, ctrl);
    });
  });

  // Detailed coastal wooden boat gently bobbing offshore
  const boatGroup = buildDetailedBoat(opts.accentHex, isHighDetail, opts.enableShadows);
  boatGroup.position.set(17.5, opts.envProfile.physics.waterLevel, 11.5);
  boatGroup.rotation.y = -0.6;
  boatGroup.scale.setScalar(initRev.boatReady ? 1 : 0.001);
  boatGroup.visible = initRev.boatReady;
  root.add(boatGroup);
  raycastTargets.push({ id: 'object_boat', object: boatGroup });

  // Interactive fresh-water spring pool near the eastern path
  const springGroup = new THREE.Group();
  const spX = 5.6;
  const spZ = 0.6;
  const spY = opts.groundHeightAt(spX, spZ);
  springGroup.position.set(spX, spY + 0.06, spZ);
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(1.45, isHighDetail ? 26 : 18),
    new THREE.MeshStandardMaterial({
      color: 0x3b96c4,
      emissive: 0x164a66,
      emissiveIntensity: 0.42,
      roughness: 0.12,
      metalness: 0.35,
    })
  );
  pool.rotation.x = -Math.PI / 2;
  springGroup.add(pool);
  const springRing = new THREE.Mesh(
    new THREE.RingGeometry(0.65, 0.88, isHighDetail ? 28 : 20),
    new THREE.MeshBasicMaterial({
      color: 0xdff5ff,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  springRing.rotation.x = -Math.PI / 2;
  springRing.position.y = 0.02;
  springGroup.add(springRing);
  springGroup.scale.setScalar(initRev.springReady ? 1 : 0.001);
  springGroup.visible = initRev.springReady;
  root.add(springGroup);
  raycastTargets.push({ id: 'object_spring', object: springGroup });

  // Dressed stone altar with animated flame near the summit pavilion
  const altarGroup = new THREE.Group();
  const alX = 0;
  const alZ = 8.4;
  altarGroup.position.set(alX, opts.groundHeightAt(alX, alZ), alZ);
  const altarBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.66, 1.02),
    new THREE.MeshStandardMaterial({
      color: 0xb2a692,
      map: createStoneMasonryTexture('#a39784', isHighDetail),
      roughness: 0.9,
    })
  );
  altarBase.position.y = 0.33;
  altarBase.castShadow = opts.enableShadows;
  altarGroup.add(altarBase);
  const altarTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.56, 0.12, 1.14),
    new THREE.MeshStandardMaterial({ color: 0xc2b6a1, roughness: 0.84 })
  );
  altarTop.position.y = 0.7;
  altarGroup.add(altarTop);
  const altarFlame = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.76, isHighDetail ? 12 : 7),
    new THREE.MeshBasicMaterial({ color: 0xffc65c })
  );
  altarFlame.position.y = 1.04;
  altarGroup.add(altarFlame);
  const altarGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.58, 12, 8),
    new THREE.MeshBasicMaterial({
      color: 0xff9b38,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
    })
  );
  altarGlow.position.y = 1.02;
  altarGroup.add(altarGlow);
  altarGroup.scale.setScalar(initRev.altarReady ? 1 : 0.001);
  altarGroup.visible = initRev.altarReady;
  root.add(altarGroup);
  raycastTargets.push({ id: 'object_altar', object: altarGroup });

  let seaScale = initRev.seaReady ? 1 : 0.001;
  let animalScale = initRev.animalsReady ? 1 : 0.001;
  let primaryHumanScale = initRev.humansReady ? 1 : 0.001;
  let companionScale = initRev.companionsReady ? 1 : 0.001;
  let springScale = initRev.springReady ? 1 : 0.001;
  let altarScale = initRev.altarReady ? 1 : 0.001;
  let boatScale = initRev.boatReady ? 1 : 0.001;

  const staticObjects: WorldInteraction[] = [
    {
      id: 'object_spring',
      kind: 'object',
      name: 'Living Water Spring',
      actionLabel: 'Inspect',
      message: `Crystal water bubbles up across ${opts.envProfile.biomeLabel}, nourishing every tree, animal, and traveler in ${opts.bookName} ${opts.chapter}.`,
      position: { x: spX, z: spZ },
    },
    {
      id: 'object_altar',
      kind: 'object',
      name: 'Altar of Witness',
      actionLabel: 'Approach',
      message: `The altar flame climbs higher with every sign and wonder God performs across ${opts.bookName} ${opts.chapter}.`,
      position: { x: alX, z: alZ },
    },
    {
      id: 'object_boat',
      kind: 'object',
      name: 'Coastal Vessel',
      actionLabel: 'Observe',
      message: `A timber vessel rocks upon the waves as fish, sea turtles, and dolphins glide beneath the sunlit surface.`,
      position: { x: 16.5, z: 10.5 },
    },
    {
      ...opts.envProfile.landmarkInteraction,
      kind: 'object',
    },
  ];

  const triggerInteraction = (id: string): WorldInteraction | null => {
    const human = humans.find((h) => h.id === id);
    if (human) {
      human.wavePulse = 1.0;
      return {
        id: human.id,
        kind: 'human',
        name: human.name,
        actionLabel: 'Speak',
        message: human.message,
        position: { x: human.group.position.x, z: human.group.position.z },
      };
    }
    const animal = animals.find((a) => a.id === id);
    if (animal) {
      animal.greetPulse = 1.0;
      if (animal.species !== 'serpent') {
        animal.followTimer = 9.0; // playfully trots after the traveler after greeting!
      }
      return {
        id: animal.id,
        kind: 'animal',
        name: animal.name,
        actionLabel: 'Greet',
        message: animal.message,
        position: { x: animal.group.position.x, z: animal.group.position.z },
      };
    }
    const obj = staticObjects.find((o) => o.id === id);
    if (obj) return obj;
    return null;
  };

  const getDynamicColliders = () => dynamicColliders;

  const update: LivingWorldHandle['update'] = ({
    elapsed,
    dt,
    playerX,
    playerZ,
    unlockedCount,
    celebratePulse,
    waterLevel,
    waveAmplitude,
    waveSpeed,
    reveal,
    groundHeightAt,
  }) => {
    dynamicColliders.length = 0;

    // Smooth creation reveal damping
    seaScale = THREE.MathUtils.damp(seaScale, reveal.seaReady ? 1 : 0.001, 2.2, dt);
    seaGroup.visible = seaScale > 0.02;
    seaGroup.scale.setScalar(seaScale);

    animalScale = THREE.MathUtils.damp(animalScale, reveal.animalsReady ? 1 : 0.001, 2.2, dt);
    animalsGroup.visible = animalScale > 0.02;
    animalsGroup.scale.setScalar(animalScale);

    primaryHumanScale = THREE.MathUtils.damp(
      primaryHumanScale,
      reveal.humansReady ? 1 : 0.001,
      2.2,
      dt
    );
    companionScale = THREE.MathUtils.damp(
      companionScale,
      reveal.companionsReady ? 1 : 0.001,
      2.2,
      dt
    );

    springScale = THREE.MathUtils.damp(springScale, reveal.springReady ? 1 : 0.001, 2.4, dt);
    springGroup.visible = springScale > 0.02;
    springGroup.scale.setScalar(springScale);

    altarScale = THREE.MathUtils.damp(altarScale, reveal.altarReady ? 1 : 0.001, 2.4, dt);
    altarGroup.visible = altarScale > 0.02;
    altarGroup.scale.setScalar(altarScale);
    if (altarGroup.visible) {
      dynamicColliders.push({ x: alX, z: alZ, radius: 1.05 });
    }

    boatScale = THREE.MathUtils.damp(boatScale, reveal.boatReady ? 1 : 0.001, 2.0, dt);
    boatGroup.visible = boatScale > 0.02;
    boatGroup.scale.setScalar(boatScale);

    // Scroll water ripple + bump textures gently
    waterTex.ripple.offset.x = (elapsed * 0.028 * waveSpeed) % 1;
    waterTex.ripple.offset.y = (elapsed * 0.019 * waveSpeed) % 1;
    waterTex.bump.offset.x = (-elapsed * 0.022 * waveSpeed) % 1;
    waterTex.bump.offset.y = (elapsed * 0.024 * waveSpeed) % 1;

    // Coastal foam pulse anchored to dynamic storyline water level
    shoreFoam.position.y = waterLevel + 0.04;
    const foamMat = shoreFoam.material as THREE.MeshBasicMaterial;
    foamMat.opacity = THREE.MathUtils.damp(
      foamMat.opacity,
      reveal.waterReady ? 0.72 : 0.0,
      2.0,
      dt
    );
    shoreFoam.scale.setScalar(1 + Math.sin(elapsed * waveSpeed) * 0.024);

    // Animate sea creatures
    if (seaGroup.visible) {
      fishes.forEach((f) => {
        const a = f.baseAngle + elapsed * f.speed * f.dir;
        f.group.position.set(
          Math.cos(a) * f.radius,
          waterLevel + f.depth + Math.sin(elapsed * 2.8 + f.phase) * 0.08,
          Math.sin(a) * f.radius
        );
        f.group.rotation.y = f.dir > 0 ? -a : -a + Math.PI;
        f.tail.rotation.y = Math.sin(elapsed * 10 + f.phase) * 0.45;
      });

      dolphins.forEach((d) => {
        const a = elapsed * d.speed + d.angleOffset;
        const dx = Math.cos(a) * d.radius;
        const dz = Math.sin(a) * d.radius;
        const leapCycle = (elapsed * 0.55 + d.phase) % 1;
        const isLeaping = leapCycle < 0.42;
        const y = isLeaping
          ? waterLevel - 0.15 + Math.sin((leapCycle / 0.42) * Math.PI) * 2.55
          : waterLevel - 0.2 + Math.sin(elapsed * 2.4 + d.phase) * 0.14;
        d.group.position.set(dx, y, dz);
        d.group.rotation.y = -a;
        d.group.rotation.x = isLeaping ? Math.cos((leapCycle / 0.42) * Math.PI) * -0.58 : 0;
        d.tail.rotation.x = Math.sin(elapsed * 8 + d.phase) * 0.3;

        const ringMat = d.splashRing.material as THREE.MeshBasicMaterial;
        if (leapCycle >= 0.42 && leapCycle < 0.72) {
          const s = (leapCycle - 0.42) / 0.3;
          d.splashRing.position.set(dx, waterLevel + 0.05, dz);
          d.splashRing.scale.setScalar(0.6 + s * 2.6);
          ringMat.opacity = (1 - s) * 0.72;
        } else {
          ringMat.opacity = 0;
        }
      });

      const wa = elapsed * whale.speed + whale.phase;
      whale.group.position.set(
        Math.cos(wa) * whale.radius,
        waterLevel - 0.22 + Math.sin(elapsed * 0.8) * 0.42,
        Math.sin(wa) * whale.radius
      );
      whale.group.rotation.y = -wa;
      whale.tail.rotation.x = Math.sin(elapsed * 2.2) * 0.18;
      const spoutPulse = Math.max(0, Math.sin(elapsed * 0.75));
      whale.spout.scale.set(
        0.7 + spoutPulse * 0.55,
        0.25 + spoutPulse * 1.15,
        0.7 + spoutPulse * 0.55
      );
      (whale.spout.material as THREE.MeshBasicMaterial).opacity = spoutPulse * 0.55;

      turtles.forEach((t) => {
        const a = elapsed * t.speed + t.phase;
        t.group.position.set(
          Math.cos(a) * t.radius,
          waterLevel + 0.01 + Math.sin(elapsed * 1.9 + t.phase) * 0.05,
          Math.sin(a) * t.radius
        );
        t.group.rotation.y = -a;
        t.flippers.forEach((f, fi) => {
          f.rotation.z = Math.sin(elapsed * 3.5 + t.phase + fi * 0.8) * 0.28;
        });
      });
    }

    // Wooden vessel buoyancy matched to storyline wave height
    if (boatGroup.visible) {
      boatGroup.position.y =
        waterLevel + 0.08 + Math.sin(elapsed * waveSpeed * 1.1) * (waveAmplitude * 1.1 + 0.06);
      boatGroup.rotation.z = Math.sin(elapsed * waveSpeed * 0.85) * (0.04 + waveAmplitude * 0.16);
      boatGroup.rotation.x = Math.cos(elapsed * waveSpeed * 0.72) * (0.025 + waveAmplitude * 0.12);
    }

    if (springGroup.visible) {
      const spPulse = (elapsed * 0.75) % 1;
      springRing.scale.setScalar(0.55 + spPulse * 1.1);
      (springRing.material as THREE.MeshBasicMaterial).opacity = (1 - spPulse) * 0.65;
    }

    if (altarGroup.visible) {
      const flameBoost = 1 + unlockedCount * 0.14 + celebratePulse * 0.8;
      altarFlame.scale.set(
        1 + Math.sin(elapsed * 12) * 0.08,
        flameBoost + Math.sin(elapsed * 9.5) * 0.15,
        1 + Math.cos(elapsed * 11) * 0.08
      );
      altarGlow.scale.setScalar(flameBoost * (1 + Math.sin(elapsed * 6) * 0.08));
    }

    // Animate land animals, follow behavior & collision bounds
    let nearbyInteraction: WorldInteraction | null = null;
    let bestDist = 3.25;

    if (animalsGroup.visible) {
      animals.forEach((a) => {
        if (a.greetPulse > 0) a.greetPulse = Math.max(0, a.greetPulse - dt * 1.2);
        if (a.followTimer > 0) a.followTimer = Math.max(0, a.followTimer - dt);

        const distPlayer = Math.hypot(playerX - a.group.position.x, playerZ - a.group.position.z);
        const isNear = distPlayer < 3.4;

        if (a.species !== 'serpent') {
          dynamicColliders.push({
            x: a.group.position.x,
            z: a.group.position.z,
            radius: a.species === 'ox' || a.species === 'camel' ? 0.95 : 0.68,
          });
        }

        if (a.serpentSegments) {
          // Smooth undulating serpent slither on Genesis 3
          a.angle += dt * a.speed;
          const sx = a.homeX + Math.cos(a.angle) * a.wanderR;
          const sz = a.homeZ + Math.sin(a.angle * 1.1) * a.wanderR;
          const dx = sx - a.group.position.x;
          const dz = sz - a.group.position.z;
          a.group.position.x += dx * dt * 0.9;
          a.group.position.z += dz * dt * 0.9;
          a.group.rotation.y = Math.atan2(dx, dz);
          a.group.position.y = groundHeightAt(a.group.position.x, a.group.position.z) + 0.02;
          a.serpentSegments.forEach((segMesh, idx) => {
            segMesh.position.x = Math.sin(elapsed * 5.2 - idx * 0.7) * (0.14 + idx * 0.015);
          });
        } else {
          // Joyful follow when recently greeted, else calm wandering
          let tx = a.homeX + Math.cos(a.angle) * a.wanderR;
          let tz = a.homeZ + Math.sin(a.angle * 0.85) * a.wanderR;
          let moveSpd = 0.85;
          if (a.followTimer > 0 && distPlayer > 2.3 && Math.hypot(playerX, playerZ) < 19.5) {
            tx = playerX;
            tz = playerZ;
            moveSpd = 2.6;
          } else if (!isNear) {
            a.angle += dt * a.speed * 0.35;
          }

          const dx = tx - a.group.position.x;
          const dz = tz - a.group.position.z;
          const stepDist = Math.hypot(dx, dz);
          const shouldWalk = (a.followTimer > 0 && distPlayer > 2.3) || (!isNear && stepDist > 0.05);

          if (shouldWalk && stepDist > 0.05) {
            a.group.position.x += (dx / stepDist) * dt * moveSpd;
            a.group.position.z += (dz / stepDist) * dt * moveSpd;
            a.group.rotation.y = Math.atan2(dx, dz);
            const legSwing = Math.sin(elapsed * (a.followTimer > 0 ? 7.2 : 4.5) + a.phase) * 0.34;
            if (a.legs.length >= 4) {
              a.legs[0].rotation.x = legSwing;
              a.legs[3].rotation.x = legSwing;
              a.legs[1].rotation.x = -legSwing;
              a.legs[2].rotation.x = -legSwing;
            }
            a.headPivot.rotation.x = Math.sin(elapsed * 1.4 + a.phase) * 0.14;
          } else {
            _tmpDir.set(playerX - a.group.position.x, 0, playerZ - a.group.position.z);
            if (_tmpDir.lengthSq() > 0.01) {
              a.group.rotation.y = Math.atan2(_tmpDir.x, _tmpDir.z);
            }
            a.legs.forEach((l) => (l.rotation.x *= 0.88));
            a.headPivot.rotation.x = -0.16 - a.greetPulse * 0.25 + Math.sin(elapsed * 3) * 0.08;
          }

          const hop =
            a.greetPulse + celebratePulse * 0.6 > 0
              ? Math.abs(Math.sin(elapsed * 7 + a.phase)) *
                0.28 *
                Math.max(a.greetPulse, celebratePulse * 0.5)
              : 0;
          a.group.position.y = groundHeightAt(a.group.position.x, a.group.position.z) + hop;
          a.tailPivot.rotation.y = Math.sin(elapsed * (isNear ? 7 : 3) + a.phase) * 0.45;
          a.bodyGroup.scale.y = 1 + Math.sin(elapsed * 2.1 + a.phase) * 0.018;

          if (a.glbCtrl) {
            a.glbCtrl.setState(
              a.greetPulse > 0.25 ? 'wave' : shouldWalk && stepDist > 0.05 ? 'walk' : 'idle'
            );
            a.glbCtrl.update(dt);
          }
        }

        if (distPlayer < bestDist) {
          bestDist = distPlayer;
          nearbyInteraction = {
            id: a.id,
            kind: 'animal',
            name: a.name,
            actionLabel: 'Greet',
            message: a.message,
            position: { x: a.group.position.x, z: a.group.position.z },
          };
        }
      });
    }

    // Animate detailed human companions with breathing, greeting & celebration
    humans.forEach((h, i) => {
      const hScale = i === 0 ? primaryHumanScale : companionScale;
      h.group.visible = hScale > 0.02;
      h.group.scale.setScalar(hScale);
      if (!h.group.visible) return;

      dynamicColliders.push({ x: h.group.position.x, z: h.group.position.z, radius: 0.65 });

      if (h.wavePulse > 0) h.wavePulse = Math.max(0, h.wavePulse - dt * 0.85);
      const distPlayer = Math.hypot(playerX - h.group.position.x, playerZ - h.group.position.z);
      const isNear = distPlayer < 3.8;

      // Subtle living breath
      h.torsoGroup.scale.set(
        1 + Math.sin(elapsed * 2.2 + h.phase) * 0.015,
        1 + Math.sin(elapsed * 2.2 + h.phase) * 0.012,
        1 + Math.sin(elapsed * 2.2 + h.phase) * 0.018
      );

      if (!isNear) {
        h.angle += dt * h.speed * 0.5;
        const hx = h.homeX + Math.cos(h.angle) * h.walkR;
        const hz = h.homeZ + Math.sin(h.angle) * h.walkR;
        const dx = hx - h.group.position.x;
        const dz = hz - h.group.position.z;
        h.group.position.x = hx;
        h.group.position.z = hz;
        h.group.rotation.y = Math.atan2(dx, dz);
        const swing = Math.sin(elapsed * 4.2 + h.phase) * 0.28;
        h.leftLeg.rotation.x = swing;
        h.rightLeg.rotation.x = -swing;
        h.leftArm.rotation.x = -swing * 0.7;
        h.rightArm.rotation.x = swing * 0.5;
        h.leftArm.rotation.z = 0;
        h.rightArm.rotation.z = 0;
        h.headGroup.rotation.y = Math.sin(elapsed * 0.9 + h.phase) * 0.14;
      } else {
        h.group.rotation.y = Math.atan2(playerX - h.group.position.x, playerZ - h.group.position.z);
        h.leftLeg.rotation.x *= 0.85;
        h.rightLeg.rotation.x *= 0.85;
        h.leftArm.rotation.z = -1.65 - Math.sin(elapsed * 6.5) * 0.35;
        h.leftArm.rotation.x = -0.25;
        h.rightArm.rotation.x = -0.35 - h.wavePulse * 0.8;
        h.headGroup.rotation.y = 0;
      }

      if (celebratePulse > 0.05) {
        h.leftArm.rotation.z = -2.4 + Math.sin(elapsed * 9 + h.phase) * 0.2;
        h.rightArm.rotation.z = 2.4 - Math.sin(elapsed * 9 + h.phase) * 0.2;
      }

      const hHop =
        Math.max(h.wavePulse * 0.6, celebratePulse) > 0.05
          ? Math.abs(Math.sin(elapsed * 6.5 + h.phase)) *
            0.22 *
            Math.max(h.wavePulse * 0.5, celebratePulse)
          : 0;
      h.group.position.y = groundHeightAt(h.group.position.x, h.group.position.z) + hHop;

      if (h.glbCtrl) {
        h.glbCtrl.setState(
          h.wavePulse > 0.2 || celebratePulse > 0.1 || isNear ? 'wave' : 'walk'
        );
        h.glbCtrl.update(dt);
      }

      if (distPlayer < bestDist) {
        bestDist = distPlayer;
        nearbyInteraction = {
          id: h.id,
          kind: 'human',
          name: h.name,
          actionLabel: 'Speak',
          message: h.message,
          position: { x: h.group.position.x, z: h.group.position.z },
        };
      }
    });

    // Interactive world & storyline landmark objects
    staticObjects.forEach((o) => {
      if (o.id === 'object_spring' && !springGroup.visible) return;
      if (o.id === 'object_altar' && !altarGroup.visible) return;
      if (o.id === 'object_boat' && !boatGroup.visible) return;
      const d = Math.hypot(playerX - o.position.x, playerZ - o.position.z);
      if (d < bestDist + (o.id.startsWith('landmark_') ? 1.6 : 0)) {
        bestDist = d;
        nearbyInteraction = o;
      }
    });

    return { nearbyInteraction };
  };

  const dispose = () => {
    disposed = true;
    glbControllers.forEach((ctrl) => ctrl.dispose());
    glbControllers.length = 0;
  };

  return {
    root,
    shoreFoam,
    boatGroup,
    altarFlame,
    altarGlow,
    springRing,
    raycastTargets,
    getDynamicColliders,
    update,
    triggerInteraction,
    dispose,
  };
}
