import * as THREE from 'three';

export type CharacterArchetype =
  | 'patriarch'   // Genesis - Job (earth tones, staff, long beard)
  | 'prophet'     // Exodus - Malachi (camel-hair/woven cloak, shepherd staff)
  | 'king'        // 1 Samuel - Chronicles (royal purple/gold robe, crown)
  | 'disciple'    // Gospels - Acts (Galilean tunic, sash, sandals)
  | 'woman'       // Eve, Sarah, Ruth, Esther, Mary (draped shawl, veil)
  | 'angel';      // Revelation & heavenly messengers (radiant white, wings, halo)

export interface CharacterConfig {
  archetype: CharacterArchetype;
  skinColor?: string;
  tunicColor?: string;
  cloakColor?: string;
  hasStaff?: boolean;
  isPCMode?: boolean;
}

export interface AnimatedBibleCharacter {
  root: THREE.Group;
  update: (delta: number, isMoving: boolean, isWaving: boolean) => void;
  dispose: () => void;
}

export function createBibleCharacter(config: CharacterConfig): AnimatedBibleCharacter {
  const {
    archetype,
    skinColor = '#c68642',
    tunicColor = '#f4efe6',
    cloakColor = '#8b5a2b',
    hasStaff = archetype === 'patriarch' || archetype === 'prophet' || archetype === 'disciple',
    isPCMode = false,
  } = config;

  const seg = isPCMode ? 20 : 10; // High detail on PC, lightweight on Mobile Lite
  const root = new THREE.Group();

  // Reusable Materials
  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.7 });
  const tunicMat = new THREE.MeshStandardMaterial({
    color: archetype === 'angel' ? '#ffffff' : archetype === 'king' ? '#4b1d52' : tunicColor,
    roughness: 0.85,
  });
  const cloakMat = new THREE.MeshStandardMaterial({
    color: archetype === 'angel' ? '#e6f2ff' : archetype === 'king' ? '#d4af37' : cloakColor,
    roughness: 0.8,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: archetype === 'patriarch' ? '#dcdcdc' : '#2b1b10',
    roughness: 0.9,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: '#f5c542',
    metalness: 0.7,
    roughness: 0.25,
    emissive: archetype === 'angel' ? '#fff3b0' : '#000000',
    emissiveIntensity: archetype === 'angel' ? 0.5 : 0,
  });

  // 1. Torso & Robe
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, 1.05, seg), tunicMat);
  torso.position.y = 0.85;
  torso.castShadow = isPCMode;
  root.add(torso);

  // Outer Cloak / Shawl
  const cloak = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.39, 0.85, seg, 1, true, 0.4, Math.PI * 1.7),
    cloakMat
  );
  cloak.position.y = 0.92;
  cloak.castShadow = isPCMode;
  root.add(cloak);

  // Waist Sash
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.04, 8, seg), cloakMat);
  sash.rotation.x = Math.PI / 2;
  sash.position.y = 0.95;
  root.add(sash);

  // 2. Head, Face & Hair/Headwear
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.56;
  root.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, seg, seg), skinMat);
  head.castShadow = isPCMode;
  headGroup.add(head);

  // Eyes
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#1a1a1a' });
  const leftEye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), eyeMat);
  leftEye.position.set(-0.07, 0.03, 0.18);
  const rightEye = leftEye.clone();
  rightEye.position.x = 0.07;
  headGroup.add(leftEye, rightEye);

  // Beard for Patriarchs, Prophets, Kings, Disciples
  if (archetype !== 'woman' && archetype !== 'angel') {
    const beard = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, seg), hairMat);
    beard.rotation.x = Math.PI;
    beard.position.set(0, -0.14, 0.08);
    headGroup.add(beard);
  }

  // Head Covering / Crown / Halo
  if (archetype === 'king') {
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.1, seg), goldMat);
    crown.position.y = 0.18;
    headGroup.add(crown);
  } else if (archetype === 'angel') {
    const halo = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.02, 8, seg), goldMat);
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 0.28;
    headGroup.add(halo);
  } else {
    // Traditional woven headwrap / veil
    const headWrap = new THREE.Mesh(
      new THREE.SphereGeometry(0.215, seg, seg, 0, Math.PI * 2, 0, Math.PI * 0.65),
      cloakMat
    );
    headWrap.rotation.x = -0.2;
    headGroup.add(headWrap);
  }

  // 3. Articulated Arms (Left & Right Pivots)
  const createArm = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.31, 1.32, 0);

    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.32, seg), tunicMat);
    sleeve.position.y = -0.14;
    pivot.add(sleeve);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.3, seg), skinMat);
    forearm.position.y = -0.4;
    pivot.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), skinMat);
    hand.position.y = -0.56;
    pivot.add(hand);

    root.add(pivot);
    return pivot;
  };

  const leftArm = createArm(-1);
  const rightArm = createArm(1);

  // Optional Shepherd / Prophet Staff in Right Hand
  if (hasStaff) {
    const staffMat = new THREE.MeshStandardMaterial({ color: '#5c3a21', roughness: 0.9 });
    const staff = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.85, 8), staffMat);
    staff.position.set(0, -0.35, 0.12);
    rightArm.add(staff);
  }

  // Optional Angel Wings
  let leftWing: THREE.Mesh | null = null;
  let rightWing: THREE.Mesh | null = null;
  if (archetype === 'angel') {
    const wingGeo = new THREE.BoxGeometry(0.04, 0.9, 0.45);
    leftWing = new THREE.Mesh(wingGeo, cloakMat);
    leftWing.position.set(-0.25, 1.15, -0.22);
    leftWing.rotation.y = 0.4;

    rightWing = new THREE.Mesh(wingGeo, cloakMat);
    rightWing.position.set(0.25, 1.15, -0.22);
    rightWing.rotation.y = -0.4;
    root.add(leftWing, rightWing);
  }

  // 4. Articulated Legs (Left & Right Pivots)
  const createLeg = (side: -1 | 1) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.13, 0.42, 0);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.38, seg), skinMat);
    leg.position.y = -0.18;
    pivot.add(leg);

    const sandal = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.22), cloakMat);
    sandal.position.set(0, -0.39, 0.03);
    pivot.add(sandal);

    root.add(pivot);
    return pivot;
  };

  const leftLeg = createLeg(-1);
  const rightLeg = createLeg(1);

  // 5. Animation Loop (Idle Breathing, Walking Stride, Greeting Wave)
  let elapsed = 0;
  const update = (delta: number, isMoving: boolean, isWaving: boolean) => {
    elapsed += delta;

    if (isMoving) {
      const stride = Math.sin(elapsed * 8) * 0.55;
      leftLeg.rotation.x = stride;
      rightLeg.rotation.x = -stride;
      leftArm.rotation.x = -stride * 0.6;
      if (!isWaving) rightArm.rotation.x = stride * 0.6;
      root.position.y = Math.abs(Math.cos(elapsed * 8)) * 0.05;
    } else {
      // Gentle idle breathing
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;
      leftArm.rotation.x = Math.sin(elapsed * 2) * 0.04;
      if (!isWaving) rightArm.rotation.x = -Math.sin(elapsed * 2) * 0.04;
      headGroup.rotation.y = Math.sin(elapsed * 1.1) * 0.12;
    }

    if (isWaving) {
      rightArm.rotation.z = 2.4 + Math.sin(elapsed * 10) * 0.25;
      rightArm.rotation.x = 0.2;
    } else {
      rightArm.rotation.z = 0;
    }

    if (leftWing && rightWing) {
      const flap = Math.sin(elapsed * 4) * 0.15;
      leftWing.rotation.y = 0.4 + flap;
      rightWing.rotation.y = -0.4 - flap;
    }
  };

  // 6. Clean Memory Disposal (Prevents Mobile Browser Crashes)
  const dispose = () => {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  };

  return { root, update, dispose };
}

