import * as THREE from 'three';
import {
  createDeerCoatTexture,
  createTurtleShellTexture,
  createWoodPlankTexture,
  createWoolBumpTexture,
  createWovenFabricTexture,
} from './ProceduralTextures';

export type HumanBuild = 'male' | 'female' | 'elder';
export type HumanProp = 'staff' | 'scroll' | 'jar' | 'sheaf';
export type AnimalSpecies = 'sheep' | 'lion' | 'deer' | 'fawn' | 'ox' | 'camel' | 'serpent';

export interface DetailedHumanRig {
  group: THREE.Group;
  torsoGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  cloak?: THREE.Mesh;
}

export interface DetailedAnimalRig {
  group: THREE.Group;
  bodyGroup: THREE.Group;
  headPivot: THREE.Group;
  tailPivot: THREE.Group;
  legs: THREE.Group[];
  serpentSegments?: THREE.Mesh[];
}

function makeFabricMat(
  hex: number | string,
  trimHex: string | undefined,
  isHighDetail: boolean,
  roughness = 0.86
): THREE.Material {
  const map = createWovenFabricTexture(
    typeof hex === 'number' ? `#${hex.toString(16).padStart(6, '0')}` : hex,
    trimHex
  );
  if (isHighDetail) {
    return new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      map,
      roughness,
      metalness: 0.02,
      sheen: 0.45,
      sheenRoughness: 0.8,
      sheenColor: new THREE.Color('#fff5e4'),
    });
  }
  return new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map,
    roughness,
    metalness: 0.02,
  });
}

function makeWetMarineMat(hex: number, isHighDetail: boolean, roughness = 0.22): THREE.Material {
  if (isHighDetail) {
    return new THREE.MeshPhysicalMaterial({
      color: hex,
      roughness,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.14,
    });
  }
  return new THREE.MeshStandardMaterial({
    color: hex,
    roughness: roughness + 0.08,
    metalness: 0.2,
  });
}

/**
 * Anatomically-shaped human figure pivoted flush at y = 0.
 * Distinct silhouettes for male (broader shoulders), female (fitted waist, flowing skirt, headscarf),
 * and elder (full beard, layered mantle).
 */
export function buildDetailedHuman(opts: {
  build: HumanBuild;
  robeHex: number | string;
  cloakHex: number | string;
  sashHex: number | string;
  skinHex?: number;
  hairHex?: number;
  prop: HumanProp;
  isTraveler?: boolean;
  isHighDetail: boolean;
  castShadow: boolean;
}): DetailedHumanRig {
  const { isHighDetail, castShadow, build } = opts;
  const seg = isHighDetail ? 20 : 12;
  const smSeg = isHighDetail ? 14 : 8;
  const group = new THREE.Group();

  const robeHexStr =
    typeof opts.robeHex === 'number'
      ? `#${opts.robeHex.toString(16).padStart(6, '0')}`
      : opts.robeHex;
  const cloakHexStr =
    typeof opts.cloakHex === 'number'
      ? `#${opts.cloakHex.toString(16).padStart(6, '0')}`
      : opts.cloakHex;
  const sashHexStr =
    typeof opts.sashHex === 'number'
      ? `#${opts.sashHex.toString(16).padStart(6, '0')}`
      : opts.sashHex;

  const robeMat = makeFabricMat(robeHexStr, sashHexStr, isHighDetail, 0.88);
  const cloakMat = makeFabricMat(cloakHexStr, sashHexStr, isHighDetail, 0.8);
  const sashMat = new THREE.MeshStandardMaterial({
    color: opts.sashHex,
    roughness: 0.36,
    metalness: 0.42,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: opts.skinHex ?? 0xcf9b76,
    roughness: 0.62,
    metalness: 0.0,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: opts.hairHex ?? (build === 'elder' ? 0xcfc9be : 0x34251a),
    roughness: 0.92,
  });
  const sandalMat = new THREE.MeshStandardMaterial({ color: 0x4f3522, roughness: 0.88 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f5ef, roughness: 0.25 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x261a12, roughness: 0.15 });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x6b4b2f,
    map: createWoodPlankTexture('#6f4e31', isHighDetail),
    roughness: 0.88,
  });

  // Legs with calves, ankles & grounded leather sandals
  const buildLeg = (xPos: number): THREE.Group => {
    const legPivot = new THREE.Group();
    legPivot.position.set(xPos, 0.62, 0);

    const profilePts = [
      new THREE.Vector2(0.058, -0.54),
      new THREE.Vector2(0.072, -0.34),
      new THREE.Vector2(0.088, -0.22),
      new THREE.Vector2(0.098, 0.0),
    ];
    const legGeo = new THREE.LatheGeometry(profilePts, smSeg);
    const legMesh = new THREE.Mesh(legGeo, skinMat);
    legMesh.castShadow = castShadow;
    legPivot.add(legMesh);

    // Tunic hem cuff overlapping upper thigh
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, 0.22, smSeg), cloakMat);
    thigh.position.y = -0.1;
    legPivot.add(thigh);

    // Sculpted foot / sandal resting flush at y = 0 in world space
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.07, 0.24), sandalMat);
    foot.position.set(0, -0.585, 0.055);
    foot.castShadow = castShadow;
    legPivot.add(foot);

    const strap = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.012, 6, 12, Math.PI), sashMat);
    strap.position.set(0, -0.555, 0.07);
    strap.rotation.x = 0.25;
    legPivot.add(strap);

    return legPivot;
  };

  const leftLeg = buildLeg(-0.125);
  const rightLeg = buildLeg(0.125);
  group.add(leftLeg, rightLeg);

  // Sculpted torso group (allows subtle breathing animation)
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = 0.96;
  group.add(torsoGroup);

  const shoulderW = build === 'female' ? 0.245 : 0.295;
  const waistW = build === 'female' ? 0.165 : 0.215;
  const hipW = build === 'female' ? 0.26 : 0.225;
  const hemW = build === 'female' ? 0.39 : 0.34;

  // Continuous sculpted tunic profile via LatheGeometry
  const torsoPts = [
    new THREE.Vector2(hemW, -0.56),
    new THREE.Vector2(hipW * 1.18, -0.32),
    new THREE.Vector2(hipW, -0.14),
    new THREE.Vector2(waistW, 0.0),
    new THREE.Vector2(shoulderW * 0.92, 0.26),
    new THREE.Vector2(shoulderW, 0.39),
    new THREE.Vector2(0.135, 0.44),
    new THREE.Vector2(0.088, 0.47),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPts, seg);
  // Subtle natural chest/back flattening (wider left-right than front-back)
  torsoGeo.scale(1.06, 1, 0.78);
  const torsoMesh = new THREE.Mesh(torsoGeo, robeMat);
  torsoMesh.castShadow = castShadow;
  torsoMesh.receiveShadow = castShadow;
  torsoGroup.add(torsoMesh);

  // Woven golden sash belt + draped front knot
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(waistW * 1.08, 0.042, 8, seg),
    sashMat
  );
  belt.rotation.x = Math.PI / 2;
  belt.scale.set(1.06, 0.8, 1);
  belt.position.y = -0.02;
  torsoGroup.add(belt);

  const knotTail = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.34, 0.032), sashMat);
  knotTail.position.set(0.04, -0.2, waistW * 0.84);
  knotTail.rotation.z = -0.12;
  torsoGroup.add(knotTail);

  // Layered flowing shoulder cloak/mantle
  const cloak = new THREE.Mesh(
    new THREE.CylinderGeometry(
      shoulderW * 1.02,
      hemW * 1.14,
      0.86,
      seg,
      1,
      true,
      Math.PI * 0.14,
      Math.PI * 1.72
    ),
    cloakMat
  );
  cloak.position.set(0, -0.01, -0.035);
  cloak.rotation.y = Math.PI;
  cloak.scale.set(1.04, 1, 0.88);
  cloak.castShadow = castShadow;
  torsoGroup.add(cloak);

  // Head & neck group
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.45, 0);
  torsoGroup.add(headGroup);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.092, 0.16, smSeg), skinMat);
  neck.position.y = 0.06;
  headGroup.add(neck);

  // Oval anatomically proportioned head
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.185, smSeg + 4, smSeg + 2), skinMat);
  cranium.scale.set(0.88, 1.08, 0.96);
  cranium.position.y = 0.25;
  cranium.castShadow = castShadow;
  headGroup.add(cranium);

  // Subtle jaw / chin contour
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.12, smSeg, 8), skinMat);
  jaw.scale.set(0.88, 0.85, 0.92);
  jaw.position.set(0, 0.165, 0.055);
  headGroup.add(jaw);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.036, 6, 6);
  const earL = new THREE.Mesh(earGeo, skinMat);
  earL.position.set(-0.158, 0.24, -0.01);
  earL.scale.set(0.45, 1.1, 0.72);
  const earR = earL.clone();
  earR.position.x = 0.158;
  headGroup.add(earL, earR);

  // Nose bridge
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.08, 6), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, 0.23, 0.185);
  headGroup.add(nose);

  // Expressive eyes
  for (const sx of [-0.058, 0.058]) {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), eyeWhiteMat);
    sclera.position.set(sx, 0.268, 0.158);
    headGroup.add(sclera);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.013, 6, 6), irisMat);
    iris.position.set(sx, 0.268, 0.178);
    headGroup.add(iris);
  }

  // Hair / Headscarf / Beard according to character build
  if (build === 'female') {
    const scarf = new THREE.Mesh(
      new THREE.SphereGeometry(0.205, smSeg + 2, 10, 0, Math.PI * 2, 0, Math.PI * 0.65),
      cloakMat
    );
    scarf.scale.set(0.94, 1.05, 1.02);
    scarf.position.set(0, 0.27, -0.025);
    scarf.rotation.x = -0.22;
    headGroup.add(scarf);

    const braid = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.042, 0.34, 8), hairMat);
    braid.position.set(0, 0.1, -0.17);
    braid.rotation.x = 0.2;
    headGroup.add(braid);

    const band = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.018, 6, 18), sashMat);
    band.rotation.x = Math.PI / 2 - 0.15;
    band.position.set(0, 0.33, 0.015);
    headGroup.add(band);
  } else {
    const hair = new THREE.Mesh(
      new THREE.SphereGeometry(0.195, smSeg + 2, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
      hairMat
    );
    hair.scale.set(0.92, 1.04, 1.0);
    hair.position.set(0, 0.275, -0.022);
    hair.rotation.x = -0.22;
    headGroup.add(hair);

    if (build === 'elder' || opts.isTraveler) {
      const beard = new THREE.Mesh(
        new THREE.ConeGeometry(0.115, build === 'elder' ? 0.24 : 0.13, smSeg),
        hairMat
      );
      beard.rotation.x = Math.PI;
      beard.scale.set(0.95, 1, 0.72);
      beard.position.set(0, build === 'elder' ? 0.07 : 0.125, 0.11);
      headGroup.add(beard);
    }

    if (opts.isTraveler) {
      const circlet = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.016, 6, 20), sashMat);
      circlet.rotation.x = Math.PI / 2 - 0.1;
      circlet.position.set(0, 0.325, 0.01);
      headGroup.add(circlet);
    }
  }

  // Articulated arms (rounded deltoid shoulder, sleeve, forearm, sculpted hand)
  const buildArm = (isRight: boolean): THREE.Group => {
    const arm = new THREE.Group();
    const xPos = (isRight ? 1 : -1) * (shoulderW + 0.045);
    arm.position.set(xPos, 0.34, 0);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.088, smSeg, 8), robeMat);
    shoulder.castShadow = castShadow;
    arm.add(shoulder);

    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.06, 0.28, smSeg),
      robeMat
    );
    upper.position.y = -0.14;
    upper.castShadow = castShadow;
    arm.add(upper);

    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.046, 0.26, smSeg),
      skinMat
    );
    forearm.position.set(0, -0.37, 0.025);
    forearm.rotation.x = -0.18;
    forearm.castShadow = castShadow;
    arm.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.054, smSeg, 8), skinMat);
    hand.scale.set(0.85, 1.15, 0.72);
    hand.position.set(0, -0.5, 0.05);
    arm.add(hand);

    return arm;
  };

  const leftArm = buildArm(false);
  const rightArm = buildArm(true);
  torsoGroup.add(leftArm, rightArm);

  // Storyline held props
  if (opts.prop === 'staff') {
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, 2.02, 8), woodMat);
    staff.position.set(0.04, -0.08, 0.19);
    staff.rotation.x = 0.06;
    staff.castShadow = castShadow;
    rightArm.add(staff);

    const crook = new THREE.Mesh(
      new THREE.TorusGeometry(0.095, 0.02, 8, 16, opts.isTraveler ? Math.PI * 2 : Math.PI * 1.3),
      sashMat
    );
    crook.position.set(0.04, 0.94, 0.25);
    rightArm.add(crook);

    if (opts.isTraveler) {
      const orb = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.062, 0),
        new THREE.MeshStandardMaterial({
          color: 0xffe49c,
          emissive: opts.sashHex,
          emissiveIntensity: 1.5,
          roughness: 0.18,
        })
      );
      orb.position.set(0.04, 0.94, 0.25);
      rightArm.add(orb);
    }
  } else if (opts.prop === 'scroll') {
    const parchment = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.36, 12),
      new THREE.MeshStandardMaterial({ color: 0xf4e6c7, roughness: 0.72 })
    );
    parchment.rotation.z = Math.PI / 2;
    parchment.position.set(0.02, -0.46, 0.18);
    rightArm.add(parchment);
    for (const sx of [-0.19, 0.19]) {
      const dowel = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), woodMat);
      dowel.rotation.z = Math.PI / 2;
      dowel.position.set(0.02 + sx, -0.46, 0.18);
      rightArm.add(dowel);
    }
  } else if (opts.prop === 'jar') {
    // Turned terracotta water jar via LatheGeometry
    const jarPts = [
      new THREE.Vector2(0.0, 0),
      new THREE.Vector2(0.09, 0),
      new THREE.Vector2(0.16, 0.14),
      new THREE.Vector2(0.14, 0.26),
      new THREE.Vector2(0.07, 0.34),
      new THREE.Vector2(0.095, 0.39),
    ];
    const jar = new THREE.Mesh(
      new THREE.LatheGeometry(jarPts, isHighDetail ? 16 : 10),
      new THREE.MeshStandardMaterial({ color: 0xb97149, roughness: 0.72 })
    );
    jar.position.set(0.04, -0.52, 0.16);
    jar.castShadow = castShadow;
    rightArm.add(jar);
  } else {
    const sheaf = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.48, 8),
      new THREE.MeshStandardMaterial({ color: 0xdebe72, roughness: 0.88 })
    );
    sheaf.position.set(0.04, -0.34, 0.16);
    rightArm.add(sheaf);
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.018, 6, 12), sashMat);
    tie.rotation.x = Math.PI / 2;
    tie.position.set(0.04, -0.4, 0.16);
    rightArm.add(tie);
  }

  return { group, torsoGroup, headGroup, leftArm, rightArm, leftLeg, rightLeg, cloak };
}

/**
 * Anatomically-shaped species animals pivoted flush at y = 0.
 * Features sculpted bodies, articulated joints, hooves/paws, branching antlers, curved ox horns,
 * multi-lock lion mane, camel hump, and undulating serpent.
 */
export function buildDetailedAnimal(
  species: AnimalSpecies,
  isHighDetail: boolean,
  castShadow: boolean
): DetailedAnimalRig {
  const group = new THREE.Group();
  const bodyGroup = new THREE.Group();
  group.add(bodyGroup);
  const headPivot = new THREE.Group();
  const tailPivot = new THREE.Group();
  const legs: THREE.Group[] = [];
  const seg = isHighDetail ? 16 : 9;

  if (species === 'serpent') {
    const segMat = new THREE.MeshStandardMaterial({
      color: 0x456b3f,
      roughness: isHighDetail ? 0.32 : 0.45,
      metalness: 0.18,
    });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0x8ea668, roughness: 0.55 });
    const serpentSegments: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const t = i / 9;
      const r = THREE.MathUtils.lerp(0.11, 0.032, t);
      const sMesh = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), i % 2 === 0 ? segMat : bellyMat);
      sMesh.scale.set(1.0, 0.72, 1.45);
      sMesh.position.set(Math.sin(t * Math.PI * 2.2) * 0.25, r * 0.75, -i * 0.21);
      sMesh.castShadow = castShadow;
      bodyGroup.add(sMesh);
      serpentSegments.push(sMesh);
    }
    headPivot.position.set(0, 0.12, 0.12);
    const sHead = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 8), segMat);
    sHead.rotation.x = Math.PI / 2;
    sHead.scale.set(1.15, 1, 0.58);
    headPivot.add(sHead);
    bodyGroup.add(headPivot);
    bodyGroup.add(tailPivot);
    return { group, bodyGroup, headPivot, tailPivot, legs, serpentSegments };
  }

  const woolBump = species === 'sheep' ? createWoolBumpTexture() : null;
  const deerTex =
    species === 'deer' || species === 'fawn' ? createDeerCoatTexture(species === 'fawn') : null;

  const coatHex = {
    sheep: 0xf4efe4,
    lion: 0xca9447,
    deer: 0xffffff,
    fawn: 0xffffff,
    ox: 0x624430,
    camel: 0xc9a36f,
  }[species];
  const limbHex = {
    sheep: 0x3b342d,
    lion: 0xaa7734,
    deer: 0x704929,
    fawn: 0x855933,
    ox: 0x36261b,
    camel: 0xa17c4c,
  }[species];
  const accentHex =
    species === 'lion' ? 0x6a3e19 : species === 'ox' ? 0xe8dfd0 : 0xdccbb2;

  const coatMat =
    isHighDetail && species === 'sheep'
      ? new THREE.MeshPhysicalMaterial({
          color: coatHex,
          bumpMap: woolBump ?? undefined,
          bumpScale: 0.04,
          roughness: 0.96,
          sheen: 0.65,
          sheenRoughness: 0.85,
          sheenColor: new THREE.Color('#fffaf0'),
        })
      : new THREE.MeshStandardMaterial({
          color: coatHex,
          map: deerTex ?? undefined,
          bumpMap: woolBump ?? undefined,
          bumpScale: woolBump ? 0.035 : 0,
          roughness: species === 'sheep' ? 0.96 : 0.82,
        });

  const limbMat = new THREE.MeshStandardMaterial({ color: limbHex, roughness: 0.78 });
  const hoofMat = new THREE.MeshStandardMaterial({ color: 0x241d17, roughness: 0.55 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.84 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1e1610, roughness: 0.15 });
  const noseMat = new THREE.MeshStandardMaterial({ color: 0x2c201b, roughness: 0.35 });

  // Sculpted anatomically proportioned torso via LatheGeometry
  const len =
    species === 'ox' ? 1.55 : species === 'camel' ? 1.48 : species === 'lion' ? 1.38 : species === 'deer' ? 1.18 : species === 'fawn' ? 0.86 : 0.98;
  const heightY =
    species === 'camel' ? 1.34 : species === 'ox' ? 0.95 : species === 'deer' ? 0.98 : species === 'lion' ? 0.78 : species === 'fawn' ? 0.68 : 0.62;

  let torsoPts: THREE.Vector2[];
  if (species === 'lion') {
    // Deep muscular chest, lean tucked waist, athletic haunches
    torsoPts = [
      new THREE.Vector2(0.0, -len * 0.52),
      new THREE.Vector2(0.24, -len * 0.36),
      new THREE.Vector2(0.22, -len * 0.05),
      new THREE.Vector2(0.29, len * 0.25),
      new THREE.Vector2(0.27, len * 0.44),
      new THREE.Vector2(0.0, len * 0.52),
    ];
  } else if (species === 'ox') {
    // Heavy barrel torso with sturdy shoulders
    torsoPts = [
      new THREE.Vector2(0.0, -len * 0.5),
      new THREE.Vector2(0.38, -len * 0.36),
      new THREE.Vector2(0.42, 0.0),
      new THREE.Vector2(0.46, len * 0.3),
      new THREE.Vector2(0.34, len * 0.47),
      new THREE.Vector2(0.0, len * 0.52),
    ];
  } else if (species === 'sheep') {
    // Plump oval fleecy body
    torsoPts = [
      new THREE.Vector2(0.0, -len * 0.5),
      new THREE.Vector2(0.3, -len * 0.32),
      new THREE.Vector2(0.36, 0.0),
      new THREE.Vector2(0.32, len * 0.32),
      new THREE.Vector2(0.0, len * 0.5),
    ];
  } else {
    // Sleek deer / fawn / camel torso
    const rScale = species === 'camel' ? 1.25 : species === 'fawn' ? 0.68 : 0.92;
    torsoPts = [
      new THREE.Vector2(0.0, -len * 0.5),
      new THREE.Vector2(0.22 * rScale, -len * 0.34),
      new THREE.Vector2(0.25 * rScale, 0.0),
      new THREE.Vector2(0.26 * rScale, len * 0.32),
      new THREE.Vector2(0.0, len * 0.5),
    ];
  }

  const bodyGeo = new THREE.LatheGeometry(torsoPts, seg);
  bodyGeo.rotateX(Math.PI / 2);
  const bodyMesh = new THREE.Mesh(bodyGeo, coatMat);
  bodyMesh.position.y = heightY;
  bodyMesh.castShadow = castShadow;
  bodyGroup.add(bodyMesh);

  // Distinct species anatomical features on the torso
  if (species === 'sheep') {
    // Extra fluffy wool tufts so sheep unmistakably read as woolly
    const tuftCoords: [number, number, number, number][] = [
      [0.2, heightY + 0.14, 0.12, 0.22],
      [-0.2, heightY + 0.14, 0.12, 0.22],
      [0.18, heightY + 0.15, -0.18, 0.21],
      [-0.18, heightY + 0.15, -0.18, 0.21],
      [0, heightY + 0.26, -0.02, 0.24],
    ];
    tuftCoords.forEach(([x, y, z, r]) => {
      const tuft = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), coatMat);
      tuft.position.set(x, y, z);
      tuft.castShadow = castShadow;
      bodyGroup.add(tuft);
    });
  } else if (species === 'ox') {
    // Characteristic shoulder hump & hanging throat dewlap
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.32, seg, 10), coatMat);
    hump.scale.set(0.85, 0.72, 1.15);
    hump.position.set(0, heightY + 0.38, len * 0.24);
    bodyGroup.add(hump);
  } else if (species === 'camel') {
    const hump = new THREE.Mesh(new THREE.SphereGeometry(0.34, seg, 12), coatMat);
    hump.scale.set(0.85, 1.18, 1.05);
    hump.position.set(0, heightY + 0.36, -0.05);
    hump.castShadow = castShadow;
    bodyGroup.add(hump);
  }

  // Articulated legs with upper thigh, lower cannon & cloven hooves or paws
  const legLen = heightY - 0.08;
  const spreadX =
    species === 'ox' ? 0.26 : species === 'camel' ? 0.22 : species === 'fawn' ? 0.14 : 0.18;
  const spreadZ = len * 0.34;
  const legCoords: [number, number][] = [
    [-spreadX, -spreadZ],
    [spreadX, -spreadZ],
    [-spreadX, spreadZ],
    [spreadX, spreadZ],
  ];
  legCoords.forEach(([lx, lz], i) => {
    const lp = new THREE.Group();
    lp.position.set(lx, legLen + 0.04, lz);
    const topR = species === 'ox' ? 0.1 : species === 'lion' ? 0.092 : species === 'camel' ? 0.075 : 0.058;
    const midR = topR * 0.65;
    const upper = new THREE.Mesh(
      new THREE.CylinderGeometry(topR, midR, legLen * 0.56, 8),
      species === 'lion' ? coatMat : limbMat
    );
    upper.position.y = -legLen * 0.26;
    upper.castShadow = castShadow;
    lp.add(upper);

    const lower = new THREE.Mesh(
      new THREE.CylinderGeometry(midR, midR * 0.85, legLen * 0.5, 8),
      limbMat
    );
    lower.position.set(0, -legLen * 0.72, i < 2 ? -0.02 : 0.02);
    lower.castShadow = castShadow;
    lp.add(lower);

    if (species === 'lion') {
      const paw = new THREE.Mesh(new THREE.SphereGeometry(0.082, 8, 6), coatMat);
      paw.scale.set(0.95, 0.58, 1.25);
      paw.position.set(0, -legLen, 0.05);
      lp.add(paw);
    } else {
      const hoof = new THREE.Mesh(
        new THREE.CylinderGeometry(midR * 0.85, midR * 1.15, 0.08, 8),
        hoofMat
      );
      hoof.position.set(0, -legLen, 0.02);
      lp.add(hoof);
    }

    bodyGroup.add(lp);
    legs.push(lp);
  });

  // Neck & sculpted head pivot
  headPivot.position.set(0, heightY + 0.12, len * 0.42);
  bodyGroup.add(headPivot);

  const neckLen =
    species === 'camel' ? 0.85 : species === 'deer' ? 0.56 : species === 'fawn' ? 0.36 : 0.28;
  const neckMat = species === 'sheep' ? coatMat : coatMat;
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(
      species === 'ox' ? 0.2 : 0.11,
      species === 'ox' ? 0.28 : 0.16,
      neckLen,
      seg
    ),
    neckMat
  );
  neck.position.set(0, neckLen * 0.45, species === 'camel' ? 0.24 : 0.12);
  neck.rotation.x = species === 'camel' ? 0.22 : species === 'deer' ? 0.32 : 0.65;
  neck.castShadow = castShadow;
  headPivot.add(neck);

  const headY = species === 'camel' ? 0.82 : species === 'deer' ? 0.56 : species === 'fawn' ? 0.38 : 0.26;
  const headZ = species === 'camel' ? 0.38 : species === 'deer' ? 0.28 : 0.28;

  if (species === 'lion') {
    // Layered radial sculpted mane locks
    const lockCount = isHighDetail ? 12 : 8;
    for (let m = 0; m < lockCount; m++) {
      const a = (m / lockCount) * Math.PI * 2;
      const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 6), accentMat);
      tuft.position.set(Math.cos(a) * 0.2, headY + Math.sin(a) * 0.2, headZ - 0.12);
      tuft.rotation.z = a - Math.PI / 2;
      tuft.rotation.x = -0.35;
      tuft.castShadow = castShadow;
      headPivot.add(tuft);
    }
    const coreMane = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 1), accentMat);
    coreMane.position.set(0, headY, headZ - 0.12);
    headPivot.add(coreMane);
  }

  // Sculpted skull + tapered snout/muzzle
  const skullR = species === 'ox' ? 0.22 : species === 'fawn' ? 0.125 : 0.16;
  const skull = new THREE.Mesh(
    new THREE.SphereGeometry(skullR, seg, 10),
    species === 'sheep' ? limbMat : coatMat
  );
  skull.scale.set(0.92, 0.88, 1.15);
  skull.position.set(0, headY, headZ);
  skull.castShadow = castShadow;
  headPivot.add(skull);

  const snout = new THREE.Mesh(
    new THREE.CylinderGeometry(skullR * 0.45, skullR * 0.68, skullR * 1.45, 10),
    species === 'sheep' ? limbMat : species === 'ox' ? limbMat : coatMat
  );
  snout.rotation.x = Math.PI / 2 + 0.15;
  snout.position.set(0, headY - 0.04, headZ + skullR * 1.15);
  headPivot.add(snout);

  const nose = new THREE.Mesh(new THREE.SphereGeometry(skullR * 0.28, 8, 6), noseMat);
  nose.scale.set(1.25, 0.8, 0.7);
  nose.position.set(0, headY - 0.02, headZ + skullR * 1.82);
  headPivot.add(nose);

  for (const sx of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), eyeMat);
    eye.position.set(sx * skullR * 0.72, headY + 0.04, headZ + skullR * 0.55);
    headPivot.add(eye);
  }

  // Species ears, antlers, or sweeping curved horns
  if (species === 'deer') {
    // Graceful branching antlers via TubeGeometry
    for (const sx of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.08, headY + 0.14, headZ - 0.02),
        new THREE.Vector3(sx * 0.24, headY + 0.36, headZ - 0.08),
        new THREE.Vector3(sx * 0.34, headY + 0.58, headZ + 0.04),
      ]);
      const mainBeam = new THREE.Mesh(
        new THREE.TubeGeometry(curve, isHighDetail ? 12 : 6, 0.018, 6, false),
        accentMat
      );
      headPivot.add(mainBeam);
      const tine1 = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.18, 6), accentMat);
      tine1.position.set(sx * 0.22, headY + 0.42, headZ + 0.05);
      tine1.rotation.set(0.7, 0, -sx * 0.35);
      const tine2 = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.16, 6), accentMat);
      tine2.position.set(sx * 0.32, headY + 0.56, headZ - 0.04);
      tine2.rotation.set(-0.4, 0, -sx * 0.45);
      headPivot.add(tine1, tine2);
    }
  } else if (species === 'ox') {
    // Sweeping curved ivory horns via TubeGeometry
    for (const sx of [-1, 1]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sx * 0.16, headY + 0.12, headZ - 0.04),
        new THREE.Vector3(sx * 0.42, headY + 0.2, headZ + 0.02),
        new THREE.Vector3(sx * 0.48, headY + 0.4, headZ + 0.12),
      ]);
      const horn = new THREE.Mesh(
        new THREE.TubeGeometry(curve, isHighDetail ? 10 : 6, 0.036, 6, false),
        accentMat
      );
      headPivot.add(horn);
    }
  }

  // Ears
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(
      new THREE.ConeGeometry(0.055, species === 'deer' || species === 'fawn' ? 0.18 : 0.13, 6),
      species === 'sheep' ? limbMat : coatMat
    );
    ear.position.set(sx * skullR * 0.95, headY + 0.1, headZ - 0.05);
    ear.rotation.z = species === 'sheep' ? -sx * 2.1 : -sx * 0.6;
    headPivot.add(ear);
  }

  // Tail pivot
  tailPivot.position.set(0, heightY + 0.06, -len * 0.46);
  bodyGroup.add(tailPivot);
  if (species === 'lion' || species === 'ox' || species === 'camel') {
    const tailLen = species === 'lion' ? 0.72 : 0.52;
    const tCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, -tailLen * 0.45, -0.18),
      new THREE.Vector3(0, -tailLen * 0.85, -0.12),
    ]);
    const tailTube = new THREE.Mesh(new THREE.TubeGeometry(tCurve, 8, 0.024, 6, false), coatMat);
    const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 6), accentMat);
    tuft.position.set(0, -tailLen * 0.85, -0.12);
    tailPivot.add(tailTube, tuft);
  } else {
    const stub = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 6), coatMat);
    stub.position.set(0, -0.05, -0.08);
    stub.rotation.x = -0.9;
    tailPivot.add(stub);
  }

  return { group, bodyGroup, headPivot, tailPivot, legs };
}

export function buildDetailedFish(
  colorHex: number,
  finHex: number,
  isHighDetail: boolean
): { group: THREE.Group; tail: THREE.Mesh } {
  const group = new THREE.Group();
  const bodyMat = makeWetMarineMat(colorHex, isHighDetail, 0.22);
  const finMat = new THREE.MeshStandardMaterial({
    color: finHex,
    roughness: 0.42,
    side: THREE.DoubleSide,
  });

  const bodyPts = [
    new THREE.Vector2(0.0, -0.44),
    new THREE.Vector2(0.06, -0.28),
    new THREE.Vector2(0.18, -0.02),
    new THREE.Vector2(0.19, 0.2),
    new THREE.Vector2(0.0, 0.42),
  ];
  const bodyGeo = new THREE.LatheGeometry(bodyPts, isHighDetail ? 14 : 9);
  bodyGeo.rotateX(Math.PI / 2);
  bodyGeo.scale(0.55, 1.05, 1);
  group.add(new THREE.Mesh(bodyGeo, bodyMat));

  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 4), finMat);
  dorsal.position.set(0, 0.22, -0.04);
  dorsal.rotation.x = -0.55;
  dorsal.scale.set(0.25, 1, 1);
  group.add(dorsal);

  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.lineTo(-0.24, 0.22);
  tailShape.lineTo(-0.14, 0);
  tailShape.lineTo(-0.24, -0.22);
  tailShape.closePath();
  const tailGeo = new THREE.ShapeGeometry(tailShape);
  tailGeo.rotateY(Math.PI / 2);
  const tail = new THREE.Mesh(tailGeo, finMat);
  tail.position.set(0, 0, -0.4);
  group.add(tail);

  return { group, tail };
}

export function buildDetailedDolphin(isHighDetail: boolean): { group: THREE.Group; tail: THREE.Mesh } {
  const group = new THREE.Group();
  const skinMat = makeWetMarineMat(0x5282af, isHighDetail, 0.18);
  const bellyMat = makeWetMarineMat(0xdcebf7, isHighDetail, 0.28);

  const bodyPts = [
    new THREE.Vector2(0.0, -0.96),
    new THREE.Vector2(0.11, -0.7),
    new THREE.Vector2(0.24, -0.35),
    new THREE.Vector2(0.32, 0.1),
    new THREE.Vector2(0.28, 0.45),
    new THREE.Vector2(0.14, 0.72),
    new THREE.Vector2(0.06, 0.96),
    new THREE.Vector2(0.0, 1.06),
  ];
  const bodyGeo = new THREE.LatheGeometry(bodyPts, isHighDetail ? 18 : 11);
  bodyGeo.rotateX(Math.PI / 2);
  group.add(new THREE.Mesh(bodyGeo, skinMat));

  const belly = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, isHighDetail ? 14 : 9, 10),
    bellyMat
  );
  belly.scale.set(0.84, 0.65, 2.35);
  belly.position.set(0, -0.1, 0.1);
  group.add(belly);

  // Curved falcate dorsal fin
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.48, 6), skinMat);
  dorsal.position.set(0, 0.42, -0.08);
  dorsal.rotation.x = -0.55;
  dorsal.scale.set(0.28, 1, 1);
  group.add(dorsal);

  for (const sx of [-1, 1]) {
    const pec = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.54, 6), skinMat);
    pec.rotation.z = -sx * Math.PI * 0.42;
    pec.rotation.y = sx * 0.35;
    pec.scale.set(0.32, 1, 0.9);
    pec.position.set(sx * 0.34, -0.08, 0.25);
    group.add(pec);
  }

  // Horizontal forked crescent fluke
  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0.08);
  flukeShape.quadraticCurveTo(0.36, 0.08, 0.52, -0.18);
  flukeShape.quadraticCurveTo(0.18, -0.04, 0, -0.08);
  flukeShape.quadraticCurveTo(-0.18, -0.04, -0.52, -0.18);
  flukeShape.quadraticCurveTo(-0.36, 0.08, 0, 0.08);
  const flukeGeo = new THREE.ExtrudeGeometry(flukeShape, { depth: 0.04, bevelEnabled: false });
  flukeGeo.rotateX(-Math.PI / 2);
  const tail = new THREE.Mesh(flukeGeo, skinMat);
  tail.position.set(0, 0, -0.92);
  group.add(tail);

  return { group, tail };
}

export function buildDetailedWhale(isHighDetail: boolean): {
  group: THREE.Group;
  tail: THREE.Mesh;
  spout: THREE.Mesh;
} {
  const group = new THREE.Group();
  const bodyMat = makeWetMarineMat(0x284769, isHighDetail, 0.28);
  const bellyMat = makeWetMarineMat(0xb6cadc, isHighDetail, 0.42);

  const whalePts = [
    new THREE.Vector2(0.0, -2.55),
    new THREE.Vector2(0.34, -1.9),
    new THREE.Vector2(0.75, -0.9),
    new THREE.Vector2(1.08, 0.2),
    new THREE.Vector2(1.05, 1.35),
    new THREE.Vector2(0.72, 2.15),
    new THREE.Vector2(0.0, 2.45),
  ];
  const bodyGeo = new THREE.LatheGeometry(whalePts, isHighDetail ? 20 : 12);
  bodyGeo.rotateX(Math.PI / 2);
  group.add(new THREE.Mesh(bodyGeo, bodyMat));

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.86, 14, 10), bellyMat);
  belly.scale.set(0.92, 0.6, 2.2);
  belly.position.set(0, -0.35, 0.35);
  group.add(belly);

  for (const sx of [-1, 1]) {
    const fin = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.8, 6), bodyMat);
    fin.rotation.z = -sx * Math.PI * 0.45;
    fin.rotation.y = sx * 0.4;
    fin.scale.set(0.28, 1, 1);
    fin.position.set(sx * 1.28, -0.25, 0.6);
    group.add(fin);
  }

  const flukeShape = new THREE.Shape();
  flukeShape.moveTo(0, 0.25);
  flukeShape.quadraticCurveTo(0.95, 0.28, 1.45, -0.52);
  flukeShape.quadraticCurveTo(0.55, -0.1, 0, -0.22);
  flukeShape.quadraticCurveTo(-0.55, -0.1, -1.45, -0.52);
  flukeShape.quadraticCurveTo(-0.95, 0.28, 0, 0.25);
  const flukeGeo = new THREE.ExtrudeGeometry(flukeShape, { depth: 0.12, bevelEnabled: false });
  flukeGeo.rotateX(-Math.PI / 2);
  const tail = new THREE.Mesh(flukeGeo, bodyMat);
  tail.position.set(0, 0.04, -2.35);
  group.add(tail);

  const spout = new THREE.Mesh(
    new THREE.ConeGeometry(0.65, 2.9, 10),
    new THREE.MeshBasicMaterial({
      color: 0xeaf6ff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
  );
  spout.position.set(0, 2.2, 1.35);
  spout.rotation.x = Math.PI;
  group.add(spout);

  return { group, tail, spout };
}

export function buildDetailedTurtle(isHighDetail: boolean): {
  group: THREE.Group;
  flippers: THREE.Mesh[];
} {
  const group = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: createTurtleShellTexture(),
    roughness: isHighDetail ? 0.42 : 0.56,
  });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0x6f8d5d, roughness: 0.72 });

  const shell = new THREE.Mesh(
    new THREE.SphereGeometry(0.54, isHighDetail ? 16 : 10, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
    shellMat
  );
  shell.scale.set(0.96, 0.58, 1.22);
  group.add(shell);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), skinMat);
  head.scale.set(0.88, 0.85, 1.25);
  head.position.set(0, 0.06, 0.68);
  group.add(head);

  const flippers: THREE.Mesh[] = [];
  const fCoords: [number, number, number, number][] = [
    [0.54, -0.02, 0.24, 1.0],
    [-0.54, -0.02, 0.24, 1.0],
    [0.4, -0.04, -0.36, 0.65],
    [-0.4, -0.04, -0.36, 0.65],
  ];
  fCoords.forEach(([fx, fy, fz, sc]) => {
    const f = new THREE.Mesh(new THREE.BoxGeometry(0.56 * sc, 0.055, 0.24 * sc), skinMat);
    f.position.set(fx, fy, fz);
    group.add(f);
    flippers.push(f);
  });

  return { group, flippers };
}

export function buildDetailedBird(isHighDetail: boolean): {
  group: THREE.Group;
  wingL: THREE.Group;
  wingR: THREE.Group;
} {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf7f5ef, roughness: 0.68 });
  const tipMat = new THREE.MeshStandardMaterial({ color: 0x3b4d63, roughness: 0.75 });
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xe3a84b, roughness: 0.5 });

  const bodyPts = [
    new THREE.Vector2(0.0, -0.28),
    new THREE.Vector2(0.09, -0.1),
    new THREE.Vector2(0.11, 0.1),
    new THREE.Vector2(0.07, 0.24),
    new THREE.Vector2(0.0, 0.3),
  ];
  const bodyGeo = new THREE.LatheGeometry(bodyPts, isHighDetail ? 12 : 8);
  bodyGeo.rotateX(Math.PI / 2);
  group.add(new THREE.Mesh(bodyGeo, bodyMat));

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.11, 5), beakMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 0.02, 0.34);
  group.add(beak);

  const tailFan = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 4), bodyMat);
  tailFan.rotation.x = -Math.PI / 2;
  tailFan.scale.set(1.2, 1, 0.2);
  tailFan.position.set(0, 0, -0.36);
  group.add(tailFan);

  const makeWing = (sign: number) => {
    const w = new THREE.Group();
    const inner = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.035, 0.24), bodyMat);
    inner.position.x = sign * 0.21;
    const outer = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.028, 0.16), tipMat);
    outer.position.set(sign * 0.54, 0.02, -0.04);
    outer.rotation.y = -sign * 0.28;
    w.add(inner, outer);
    return w;
  };

  const wingL = makeWing(1);
  const wingR = makeWing(-1);
  group.add(wingL, wingR);

  return { group, wingL, wingR };
}

export function buildDetailedBoat(
  accentHex: string,
  isHighDetail: boolean,
  castShadow: boolean
): THREE.Group {
  const boat = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({
    color: 0x6e4728,
    map: createWoodPlankTexture('#744b2a', isHighDetail),
    roughness: 0.82,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.35, metalness: 0.4 });
  const sailMat = new THREE.MeshStandardMaterial({
    color: 0xf4ebd9,
    roughness: 0.88,
    side: THREE.DoubleSide,
  });

  const hull = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.84, 4.6), hullMat);
  hull.position.y = 0.28;
  hull.castShadow = castShadow;
  boat.add(hull);

  const bow = new THREE.Mesh(new THREE.ConeGeometry(1.22, 1.65, 4), hullMat);
  bow.rotation.set(Math.PI / 2, Math.PI / 4, 0);
  bow.position.set(0, 0.28, 2.95);
  boat.add(bow);

  const stern = bow.clone();
  stern.rotation.set(-Math.PI / 2, Math.PI / 4, 0);
  stern.position.z = -2.95;
  boat.add(stern);

  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.88, 1.8), trimMat);
  cabin.position.set(0, 1.0, -0.45);
  boat.add(cabin);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 4.1, 8), hullMat);
  mast.position.set(0, 2.35, 0.85);
  boat.add(mast);

  const sailGeo = new THREE.PlaneGeometry(2.4, 2.3, 6, 4);
  const sPos = sailGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < sPos.count; i++) {
    const sy = sPos.getY(i) / 1.15;
    sPos.setZ(i, Math.cos(sy * Math.PI * 0.5) * 0.28);
  }
  sailGeo.computeVertexNormals();
  const sail = new THREE.Mesh(sailGeo, sailMat);
  sail.position.set(0, 2.75, 1.02);
  boat.add(sail);

  const lantern = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshBasicMaterial({ color: 0xffd97a })
  );
  lantern.position.set(0, 1.8, -1.55);
  boat.add(lantern);

  return boat;
}
