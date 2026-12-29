import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Gamepad2,
  Smartphone,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GENESIS_1_MISSIONS } from '../data/bibleCatalog';
import {
  buildMissionDialogue,
  formatStorySceneLabel,
} from '../data/storyDialogueBuilder';
import { SceneManager } from '../engine/SceneManager';
import { ControlMode, CreationMission, GraphicsQuality } from '../types/game';
import { soundEngine } from '../utils/audio';
import { narrationManager } from '../utils/narration';
import { CustomChapterText } from '../utils/storage';
import { StoryDialogueView } from './StoryDialogueView';

interface GenesisWorld3DProps {
  controlMode: ControlMode;
  graphicsQuality: GraphicsQuality;
  soundEnabled: boolean;
  savedChapterText?: CustomChapterText;
  onSaveChapterText: (text: string, label: string) => void;
  onClearChapterText: () => void;
  onToggleControlMode: (mode: ControlMode) => void;
  onToggleGraphicsQuality: (quality: GraphicsQuality) => void;
  onToggleSound: () => void;
  onExit: () => void;
  onStartQuiz: () => void;
}

// Pre-allocated math helpers (zero GC inside animation loop)
const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _camDesired = new THREE.Vector3();
const _camLook = new THREE.Vector3();
const _colorA = new THREE.Color();
const _colorB = new THREE.Color();
const _dummy = new THREE.Object3D();

// Shared deterministic terrain height function so every object sits flush on ground
function groundHeightAt(x: number, z: number): number {
  const dist = Math.hypot(x, z);
  const islandMask = 1 - THREE.MathUtils.smoothstep(dist, 15, 27);
  const rolling =
    Math.sin(x * 0.14) * Math.cos(z * 0.13) * 0.75 +
    Math.sin((x + z) * 0.08) * 0.45 +
    Math.cos(dist * 0.25) * 0.25;
  const summit = Math.exp(-Math.pow(dist / 10, 2)) * 1.15;
  const northRidge = Math.exp(-Math.pow((x + 12) / 6, 2) - Math.pow((z + 13) / 6, 2)) * 1.0;
  const eastHill = Math.exp(-Math.pow((x - 13) / 6.5, 2) - Math.pow((z + 10) / 6, 2)) * 1.1;
  const westCrest = Math.exp(-Math.pow((x + 14) / 6, 2) - Math.pow((z - 4) / 6, 2)) * 1.05;
  const southCove = Math.exp(-Math.pow((x - 12) / 6, 2) - Math.pow((z - 7) / 6, 2)) * 0.65;
  const pavilionHill = Math.exp(-Math.pow(x / 6.5, 2) - Math.pow((z - 12) / 6.5, 2)) * 1.35;
  const landH = 0.25 + rolling * 0.55 + summit + northRidge + eastHill + westCrest + southCove + pavilionHill;
  return THREE.MathUtils.lerp(-1.55, landH, islandMask);
}

// Create a soft procedural canvas texture for radial contact shadow / glow
function createRadialTexture(innerHex: string, outerRgba: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(1, outerRgba);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Procedural mottled stone/grass albedo texture for terrain surface richness
function createTerrainTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 1 + Math.random() * 6;
    const v = 195 + Math.floor(Math.random() * 55);
    ctx.fillStyle = `rgba(${v}, ${v - 4}, ${v - 10}, 0.22)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Composite playable traveler avatar (bottom-center pivot at y = 0)
function buildTravelerGroup(): {
  group: THREE.Group;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  cloak: THREE.Mesh;
} {
  const group = new THREE.Group();

  const robeMat = new THREE.MeshStandardMaterial({
    color: 0xe8dfd0,
    roughness: 0.85,
    metalness: 0.02,
  });
  const cloakMat = new THREE.MeshStandardMaterial({
    color: 0x355c7d,
    roughness: 0.78,
    metalness: 0.04,
  });
  const sashMat = new THREE.MeshStandardMaterial({
    color: 0xd4a853,
    roughness: 0.42,
    metalness: 0.35,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xd4a37f,
    roughness: 0.65,
    metalness: 0.0,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x3a2a1d,
    roughness: 0.9,
    metalness: 0.0,
  });
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0x6b4b2f,
    roughness: 0.88,
    metalness: 0.05,
  });
  const orbMat = new THREE.MeshStandardMaterial({
    color: 0xffe096,
    emissive: 0xf4b942,
    emissiveIntensity: 1.6,
    roughness: 0.2,
    metalness: 0.1,
  });

  // Legs
  const legGeo = new THREE.CylinderGeometry(0.11, 0.09, 0.6, 10);
  const leftLeg = new THREE.Mesh(legGeo, cloakMat);
  leftLeg.position.set(-0.14, 0.3, 0);
  leftLeg.castShadow = true;
  group.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, cloakMat);
  rightLeg.position.set(0.14, 0.3, 0);
  rightLeg.castShadow = true;
  group.add(rightLeg);

  // Tunic torso
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.34, 0.95, 14),
    robeMat
  );
  torso.position.y = 0.95;
  torso.castShadow = true;
  group.add(torso);

  // Gold sash belt
  const belt = new THREE.Mesh(
    new THREE.TorusGeometry(0.27, 0.055, 8, 18),
    sashMat
  );
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.92;
  group.add(belt);

  // Mantle / shoulder cloak
  const cloak = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.42, 0.65, 12, 1, true, Math.PI * 0.15, Math.PI * 1.7),
    cloakMat
  );
  cloak.position.set(0, 1.05, -0.02);
  cloak.rotation.y = Math.PI;
  cloak.castShadow = true;
  group.add(cloak);

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), skinMat);
  head.position.y = 1.62;
  head.castShadow = true;
  group.add(head);

  // Hair / traveler wrap
  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.225, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hair.position.set(0, 1.65, -0.03);
  hair.rotation.x = -0.2;
  group.add(hair);

  // Left arm
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.31, 1.32, 0);
  const armGeo = new THREE.CylinderGeometry(0.075, 0.065, 0.55, 10);
  const leftArmMesh = new THREE.Mesh(armGeo, robeMat);
  leftArmMesh.position.y = -0.25;
  leftArmMesh.castShadow = true;
  leftArm.add(leftArmMesh);
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), skinMat);
  leftHand.position.y = -0.52;
  leftArm.add(leftHand);
  group.add(leftArm);

  // Right arm holding lantern staff
  const rightArm = new THREE.Group();
  rightArm.position.set(0.31, 1.32, 0);
  const rightArmMesh = new THREE.Mesh(armGeo, robeMat);
  rightArmMesh.position.y = -0.24;
  rightArmMesh.castShadow = true;
  rightArm.add(rightArmMesh);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), skinMat);
  rightHand.position.y = -0.5;
  rightArm.add(rightHand);

  const staff = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.036, 1.95, 8),
    woodMat
  );
  staff.position.set(0.05, -0.1, 0.22);
  staff.rotation.x = 0.08;
  staff.castShadow = true;
  rightArm.add(staff);

  const crookRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.09, 0.02, 8, 14),
    sashMat
  );
  crookRing.position.set(0.05, 0.88, 0.3);
  rightArm.add(crookRing);

  const lanternOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), orbMat);
  lanternOrb.position.set(0.05, 0.88, 0.3);
  rightArm.add(lanternOrb);

  group.add(rightArm);

  return { group, leftLeg, rightLeg, leftArm, rightArm, cloak };
}

// Composite grazing deer/lamb sculpture for Day 6
function buildLandCreature(colorHex: number): THREE.Group {
  const g = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.9,
    metalness: 0.0,
  });
  const hoofMat = new THREE.MeshStandardMaterial({
    color: 0x3b2f26,
    roughness: 0.75,
    metalness: 0.05,
  });

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.58, 6, 12), coatMat);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.65;
  body.castShadow = true;
  g.add(body);

  const legGeo = new THREE.CylinderGeometry(0.05, 0.04, 0.55, 8);
  [
    [-0.16, -0.26],
    [0.16, -0.26],
    [-0.16, 0.26],
    [0.16, 0.26],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(legGeo, hoofMat);
    leg.position.set(lx, 0.27, lz);
    leg.castShadow = true;
    g.add(leg);
  });

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.42, 8), coatMat);
  neck.position.set(0, 0.94, 0.34);
  neck.rotation.x = 0.42;
  neck.castShadow = true;
  g.add(neck);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.34), coatMat);
  head.position.set(0, 1.15, 0.48);
  head.castShadow = true;
  g.add(head);

  const earGeo = new THREE.ConeGeometry(0.05, 0.16, 6);
  const eL = new THREE.Mesh(earGeo, coatMat);
  eL.position.set(-0.11, 1.28, 0.4);
  eL.rotation.z = 0.4;
  g.add(eL);
  const eR = new THREE.Mesh(earGeo, coatMat);
  eR.position.set(0.11, 1.28, 0.4);
  eR.rotation.z = -0.4;
  g.add(eR);

  return g;
}

// Composite winged seabird for Day 5
function buildBirdGroup(): { group: THREE.Group; wingL: THREE.Mesh; wingR: THREE.Mesh } {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xf7f5ef,
    roughness: 0.7,
    metalness: 0.0,
  });
  const tipMat = new THREE.MeshStandardMaterial({
    color: 0x3b4d63,
    roughness: 0.75,
  });
  const body = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.55, 8), bodyMat);
  body.rotation.x = Math.PI / 2;
  group.add(body);

  const wingGeo = new THREE.BoxGeometry(0.65, 0.04, 0.24);
  wingGeo.translate(0.32, 0, 0);
  const wingL = new THREE.Mesh(wingGeo, tipMat);
  wingL.position.set(0.05, 0.02, 0);
  group.add(wingL);

  const wingGeoR = new THREE.BoxGeometry(0.65, 0.04, 0.24);
  wingGeoR.translate(-0.32, 0, 0);
  const wingR = new THREE.Mesh(wingGeoR, tipMat);
  wingR.position.set(-0.05, 0.02, 0);
  group.add(wingR);

  return { group, wingL, wingR };
}

export function GenesisWorld3D({
  controlMode,
  graphicsQuality,
  soundEnabled,
  savedChapterText,
  onSaveChapterText,
  onClearChapterText,
  onToggleControlMode,
  onToggleGraphicsQuality,
  onToggleSound,
  onExit,
  onStartQuiz,
}: GenesisWorld3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [unlockedDays, setUnlockedDays] = useState<number[]>([]);
  const [activeMissionModal, setActiveMissionModal] = useState<CreationMission | null>(null);
  const [showChapterReader, setShowChapterReader] = useState<boolean>(false);
  const [nearbyDay, setNearbyDay] = useState<number | null>(null);
  const [hudExpanded, setHudExpanded] = useState<boolean>(true);
  const [contextLost, setContextLost] = useState<boolean>(false);

  // Refs synced with React state so the WebGL loop never restarts
  const unlockedDaysRef = useRef<number[]>([]);
  const interactTriggerRef = useRef<boolean>(false);
  const jumpTriggerRef = useRef<boolean>(false);
  const touchInteractStampRef = useRef<number>(0);
  const touchJumpStampRef = useRef<number>(0);
  const joystickRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const modalOpenRef = useRef<boolean>(false);
  const joystickOriginRef = useRef<{ id: number; cx: number; cy: number } | null>(null);
  const [joystickKnob, setJoystickKnob] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    modalOpenRef.current = Boolean(activeMissionModal) || showChapterReader;
    if (!activeMissionModal && !showChapterReader) {
      narrationManager.stop();
    }
  }, [activeMissionModal, showChapterReader]);

  useEffect(() => {
    return () => {
      narrationManager.stop();
    };
  }, []);

  const completedCount = unlockedDays.length;
  const allDaysComplete = completedCount >= GENESIS_1_MISSIONS.length;
  const nextMission = GENESIS_1_MISSIONS.find((m) => !unlockedDays.includes(m.day)) ?? null;

  const activateDay = (day: number) => {
    if (unlockedDaysRef.current.includes(day)) return;
    const mission = GENESIS_1_MISSIONS.find((m) => m.day === day);
    if (!mission) return;
    const next = [...unlockedDaysRef.current, day].sort((a, b) => a - b);
    unlockedDaysRef.current = next;
    setUnlockedDays(next);
    setActiveMissionModal(mission);
    soundEngine.playDayUnlocked(day);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, isSoftwareGl, settings } = SceneManager.createRenderer(
      container,
      graphicsQuality
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1020);
    scene.fog = new THREE.FogExp2(0x0b1020, 0.017);

    const camera = new THREE.PerspectiveCamera(
      56,
      container.clientWidth / Math.max(1, container.clientHeight),
      0.1,
      260
    );

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Environment reflection map (skipped in Mobile Lite for peak Android GPU stability)
    if (settings.useEnvMap) {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
      pmremGenerator.dispose();
    }

    // Lighting rig (warm key, cool hemisphere fill, soft rim)
    const hemiLight = new THREE.HemisphereLight(0x4b6399, 0x1b2430, 0.65);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xffdfb0, 0.9);
    sunLight.position.set(28, 36, -24);
    if (settings.enableShadows) {
      sunLight.castShadow = true;
      sunLight.shadow.mapSize.set(settings.shadowMapSize, settings.shadowMapSize);
      sunLight.shadow.camera.near = 4;
      sunLight.shadow.camera.far = 110;
      const d = 30;
      sunLight.shadow.camera.left = -d;
      sunLight.shadow.camera.right = d;
      sunLight.shadow.camera.top = d;
      sunLight.shadow.camera.bottom = -d;
      sunLight.shadow.bias = -0.0004;
      sunLight.shadow.normalBias = 0.02;
    }
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7ca2d6, 0.45);
    rimLight.position.set(-22, 18, 26);
    scene.add(rimLight);

    // Terrain mesh extending naturally beneath water
    const terrainTex = createTerrainTexture();
    const terrainGeo = new THREE.PlaneGeometry(92, 92, 72, 72);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(posAttr.count * 3);
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const vy = groundHeightAt(vx, vz);
      posAttr.setY(i, vy);
      // Initial vertex colors (quiet stone/earth before Day 3)
      const c = vy < 0.05 ? new THREE.Color(0x5d5a52) : new THREE.Color(0x6d685c);
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: terrainTex,
      roughness: 0.92,
      metalness: 0.02,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = true;
    scene.add(terrainMesh);

    // Primordial sea stretching to horizon fog
    const waterGeo = new THREE.PlaneGeometry(340, 340, 28, 28);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x16324f,
      roughness: 0.22,
      metalness: 0.35,
      transparent: true,
      opacity: 0.88,
    });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.y = -0.15;
    waterMesh.receiveShadow = true;
    scene.add(waterMesh);

    // Traveler avatar + contact shadow
    const traveler = buildTravelerGroup();
    const startX = 0;
    const startZ = -1;
    traveler.group.position.set(startX, groundHeightAt(startX, startZ), startZ);
    scene.add(traveler.group);

    const shadowTex = createRadialTexture('rgba(0,0,0,0.52)', 'rgba(0,0,0,0)');
    const playerShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.5, 1.5),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    playerShadow.rotation.x = -Math.PI / 2;
    scene.add(playerShadow);

    // Stone Summit Pavilion (Day 6 landmark)
    const pavilion = new THREE.Group();
    const pavX = 0;
    const pavZ = 12;
    const pavY = groundHeightAt(pavX, pavZ);
    pavilion.position.set(pavX, pavY - 0.15, pavZ);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xc2b8a3,
      roughness: 0.86,
      metalness: 0.04,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xc89a44,
      roughness: 0.28,
      metalness: 0.82,
    });
    const basePlatform = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.1, 0.4, 8), stoneMat);
    basePlatform.position.y = 0.2;
    basePlatform.receiveShadow = true;
    basePlatform.castShadow = true;
    pavilion.add(basePlatform);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.0, 10), stoneMat);
      col.position.set(Math.cos(ang) * 2.75, 1.85, Math.sin(ang) * 2.75);
      col.castShadow = true;
      pavilion.add(col);
    }
    const roofRing = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.2, 8, 24), bronzeMat);
    roofRing.rotation.x = Math.PI / 2;
    roofRing.position.y = 3.35;
    pavilion.add(roofRing);
    scene.add(pavilion);

    // Day 2 — Drifting sky clouds
    const cloudGroup = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xf4f0e8,
      roughness: 0.95,
      metalness: 0.0,
    });
    for (let i = 0; i < 12; i++) {
      const cg = new THREE.Group();
      const ang = (i / 12) * Math.PI * 2;
      const rad = 28 + (i % 3) * 14;
      cg.position.set(Math.cos(ang) * rad, 19 + (i % 4) * 3.5, Math.sin(ang) * rad);
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(
          new THREE.DodecahedronGeometry(2.4 + Math.random() * 1.6, 1),
          cloudMat
        );
        puff.scale.set(1.4, 0.65, 1.0);
        puff.position.set((p - 1) * 2.6, p === 1 ? 0.5 : 0, (Math.random() - 0.5) * 1.2);
        cg.add(puff);
      }
      cloudGroup.add(cg);
    }
    cloudGroup.scale.setScalar(0.001);
    scene.add(cloudGroup);

    // Day 3 — Instanced Cedar/Olive Trees + Rocks (hidden until Day 3 unlocks!)
    const treeCount = 46;
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.26, 2.2, 8);
    trunkGeo.translate(0, 1.1, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x614732, roughness: 0.92 });
    const canopyGeo = new THREE.ConeGeometry(1.45, 2.9, 8);
    canopyGeo.translate(0, 2.9, 0);
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });

    const trunksMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const canopiesMesh = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
    trunksMesh.castShadow = !isSoftwareGl;
    canopiesMesh.castShadow = !isSoftwareGl;
    const treePositions: { x: number; y: number; z: number; s: number; rot: number }[] = [];
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    let placed = 0;
    let tries = 0;
    while (placed < treeCount && tries < 600) {
      tries++;
      const ang = rand() * Math.PI * 2;
      const rad = 7 + rand() * 14.5;
      const tx = Math.cos(ang) * rad;
      const tz = Math.sin(ang) * rad;
      const ty = groundHeightAt(tx, tz);
      if (ty < 0.35) continue;
      // Avoid beacons and pavilion
      const nearBeacon = GENESIS_1_MISSIONS.some(
        (m) => Math.hypot(m.position.x - tx, m.position.z - tz) < 3.4
      );
      if (nearBeacon || Math.hypot(tx - pavX, tz - pavZ) < 5.2) continue;
      treePositions.push({ x: tx, y: ty - 0.1, z: tz, s: 0.78 + rand() * 0.55, rot: rand() * Math.PI * 2 });
      const tint = new THREE.Color().setHSL(0.26 + (rand() - 0.5) * 0.06, 0.36, 0.31 + rand() * 0.12);
      canopiesMesh.setColorAt(placed, tint);
      placed++;
    }
    trunksMesh.count = treePositions.length;
    canopiesMesh.count = treePositions.length;
    trunksMesh.frustumCulled = false;
    canopiesMesh.frustumCulled = false;
    for (let i = 0; i < treePositions.length; i++) {
      const t = treePositions[i];
      _dummy.position.set(t.x, t.y, t.z);
      _dummy.rotation.set(0, t.rot, 0);
      _dummy.scale.setScalar(0.001);
      _dummy.updateMatrix();
      trunksMesh.setMatrixAt(i, _dummy.matrix);
      canopiesMesh.setMatrixAt(i, _dummy.matrix);
    }
    trunksMesh.instanceMatrix.needsUpdate = true;
    canopiesMesh.instanceMatrix.needsUpdate = true;
    if (canopiesMesh.instanceColor) {
      canopiesMesh.instanceColor.needsUpdate = true;
    }
    const treesGroup = new THREE.Group();
    treesGroup.add(trunksMesh, canopiesMesh);
    scene.add(treesGroup);

    // Scenic boulders always grounded around the island
    const rockGeo = new THREE.DodecahedronGeometry(0.85, 0);
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x77736a, roughness: 0.92, metalness: 0.04 });
    const rocksMesh = new THREE.InstancedMesh(rockGeo, rockMat, 24);
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 + rand() * 0.25;
      const rad = 14 + rand() * 7;
      const rx = Math.cos(ang) * rad;
      const rz = Math.sin(ang) * rad;
      const ry = groundHeightAt(rx, rz);
      _dummy.position.set(rx, ry + 0.15, rz);
      _dummy.rotation.set(rand(), rand() * Math.PI, rand());
      _dummy.scale.set(0.8 + rand() * 0.9, 0.5 + rand() * 0.6, 0.8 + rand() * 0.8);
      _dummy.updateMatrix();
      rocksMesh.setMatrixAt(i, _dummy.matrix);
    }
    rocksMesh.computeBoundingSphere();
    scene.add(rocksMesh);

    // Day 4 — Sun, Crescent Moon & Stars
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xffe099 })
    );
    sunDisc.position.set(42, -10, -56);
    scene.add(sunDisc);

    const moonDisc = new THREE.Mesh(
      new THREE.SphereGeometry(2.3, 18, 14),
      new THREE.MeshStandardMaterial({ color: 0xdfe6f2, emissive: 0x8ea4cc, emissiveIntensity: 0.6, roughness: 0.8 })
    );
    moonDisc.position.set(-48, -10, 42);
    scene.add(moonDisc);

    const starCount = 160;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = rand() * Math.PI * 2;
      const phi = rand() * Math.PI * 0.42;
      const r = 95;
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) + 10;
      starPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({ color: 0xf7e7be, size: 1.15, transparent: true, opacity: 0.0 });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // Day 5 — Circling Seabirds & Swimming Fish
    const birdsGroup = new THREE.Group();
    const birds: { group: THREE.Group; wingL: THREE.Mesh; wingR: THREE.Mesh; r: number; h: number; spd: number; ph: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const b = buildBirdGroup();
      birdsGroup.add(b.group);
      birds.push({ ...b, r: 10 + i * 1.9, h: 9.5 + (i % 3) * 2.2, spd: 0.35 + (i % 3) * 0.08, ph: i * 0.9 });
    }
    birdsGroup.visible = false;
    scene.add(birdsGroup);

    const fishGroup = new THREE.Group();
    const fishMat = new THREE.MeshStandardMaterial({ color: 0xf0aa4f, roughness: 0.35, metalness: 0.3 });
    const fishes: { mesh: THREE.Mesh; r: number; spd: number; ph: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const fm = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.72, 6), fishMat);
      fm.rotation.x = Math.PI / 2;
      fishGroup.add(fm);
      fishes.push({ mesh: fm, r: 22.5 + (i % 4) * 2.4, spd: 0.28 + (i % 3) * 0.07, ph: i * 0.48 });
    }
    fishGroup.visible = false;
    scene.add(fishGroup);

    // Day 6 — Grazing Land Creatures
    const creaturesGroup = new THREE.Group();
    const creatureSpecs = [
      { x: -4.8, z: 7.2, rot: 0.8, col: 0xd9c2a3 },
      { x: 5.1, z: 6.4, rot: -1.1, col: 0xe8e2d5 },
      { x: -7.5, z: -2.2, rot: 0.4, col: 0xc2a178 },
      { x: 7.2, z: -3.5, rot: -0.6, col: 0xede8dc },
      { x: 2.2, z: -13.5, rot: 2.4, col: 0xd4ba96 },
    ];
    creatureSpecs.forEach((spec) => {
      const c = buildLandCreature(spec.col);
      c.position.set(spec.x, groundHeightAt(spec.x, spec.z), spec.z);
      c.rotation.y = spec.rot;
      creaturesGroup.add(c);
    });
    creaturesGroup.scale.setScalar(0.001);
    scene.add(creaturesGroup);

    // 6 Creation Mission Beacons
    const beacons: {
      mission: CreationMission;
      group: THREE.Group;
      crystal: THREE.Mesh;
      ring: THREE.Mesh;
      glowMesh: THREE.Mesh;
    }[] = [];

    const glowTex = createRadialTexture('rgba(244,200,104,0.8)', 'rgba(244,200,104,0)');

    GENESIS_1_MISSIONS.forEach((mission) => {
      const g = new THREE.Group();
      const bx = mission.position.x;
      const bz = mission.position.z;
      const by = groundHeightAt(bx, bz);
      g.position.set(bx, by, bz);

      const plinth = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65, 0.85, 0.55, 8),
        stoneMat
      );
      plinth.position.y = 0.27;
      plinth.castShadow = true;
      plinth.receiveShadow = true;
      g.add(plinth);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.92, 0.06, 8, 24),
        new THREE.MeshStandardMaterial({
          color: mission.colorHex,
          emissive: mission.colorHex,
          emissiveIntensity: 0.65,
          roughness: 0.25,
          metalness: 0.7,
        })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.62;
      g.add(ring);

      const crystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.45, 0),
        new THREE.MeshStandardMaterial({
          color: mission.colorHex,
          emissive: mission.colorHex,
          emissiveIntensity: 1.05,
          roughness: 0.15,
          metalness: 0.35,
        })
      );
      crystal.position.y = 1.65;
      crystal.castShadow = true;
      g.add(crystal);

      const glowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 3.4),
        new THREE.MeshBasicMaterial({
          map: glowTex,
          color: mission.colorHex,
          transparent: true,
          opacity: 0.65,
          depthWrite: false,
        })
      );
      glowMesh.rotation.x = -Math.PI / 2;
      glowMesh.position.y = 0.05;
      g.add(glowMesh);

      scene.add(g);
      beacons.push({ mission, group: g, crystal, ring, glowMesh });
    });

    // Player movement, jump & camera orbit state
    const keys = new Set<string>();
    const playerPos = { x: startX, y: groundHeightAt(startX, startZ), z: startZ, vy: 0, yaw: Math.PI };
    let isGrounded = true;
    let walkPhase = 0;
    let camYaw = 0;
    let camPitch = 0.36;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let day3Growth = 0;
    let day2Growth = 0;
    let day6Growth = 0;
    let terrainGreenMix = 0;
    let currentNearby: number | null = null;

    // Input listeners
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') {
        return;
      }
      const code = e.code;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
        e.preventDefault();
      }
      keys.add(code);
      if (code === 'Space' && !modalOpenRef.current) jumpTriggerRef.current = true;
      if ((code === 'KeyE' || code === 'Enter') && !modalOpenRef.current) {
        interactTriggerRef.current = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);

    const onPointerDown = (e: PointerEvent) => {
      if (e.target !== renderer.domElement) return;
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      camYaw -= dx * 0.006;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0045, 0.14, 0.85);
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(1, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Color targets for smooth sky transitions across Creation Days
    const skyVoid = new THREE.Color(0x0b1020);
    const skyDay1 = new THREE.Color(0x3a4f78);
    const skyDay2 = new THREE.Color(0x6da6d9);
    const skyDay4 = new THREE.Color(0x78b2e2);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const status = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (status === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const unlocked = unlockedDaysRef.current;

      const hasDay1 = unlocked.includes(1);
      const hasDay2 = unlocked.includes(2);
      const hasDay3 = unlocked.includes(3);
      const hasDay4 = unlocked.includes(4);
      const hasDay5 = unlocked.includes(5);
      const hasDay6 = unlocked.includes(6);

      // Compute movement input
      let moveX = joystickRef.current.x;
      let moveZ = joystickRef.current.y;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) moveX -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) moveX += 1;
      if (keys.has('KeyW') || keys.has('ArrowUp')) moveZ -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) moveZ += 1;

      if (modalOpenRef.current) {
        moveX = 0;
        moveZ = 0;
      }

      const len = Math.hypot(moveX, moveZ);
      if (len > 1) {
        moveX /= len;
        moveZ /= len;
      }

      // Camera-relative movement direction
      const speed = 7.4;
      const sinY = Math.sin(camYaw);
      const cosY = Math.cos(camYaw);
      const worldVx = (moveX * cosY + moveZ * sinY) * speed;
      const worldVz = (-moveX * sinY + moveZ * cosY) * speed;

      const nextX = playerPos.x + worldVx * dt;
      const nextZ = playerPos.z + worldVz * dt;
      const radial = Math.hypot(nextX, nextZ);
      if (radial < 22.5) {
        playerPos.x = nextX;
        playerPos.z = nextZ;
      } else {
        const clampScale = 22.5 / radial;
        playerPos.x = nextX * clampScale;
        playerPos.z = nextZ * clampScale;
      }

      // Grounding & jumping
      const groundY = Math.max(-0.18, groundHeightAt(playerPos.x, playerPos.z));
      if (jumpTriggerRef.current && isGrounded) {
        playerPos.vy = 7.2;
        isGrounded = false;
        soundEngine.playJump();
      }
      jumpTriggerRef.current = false;

      playerPos.vy -= 18.5 * dt;
      playerPos.y += playerPos.vy * dt;
      if (playerPos.y <= groundY) {
        playerPos.y = groundY;
        playerPos.vy = 0;
        isGrounded = true;
      }

      // Avatar rotation & walk cycle
      const moveMag = Math.hypot(worldVx, worldVz);
      if (moveMag > 0.25) {
        const targetYaw = Math.atan2(worldVx, worldVz);
        let diff = targetYaw - playerPos.yaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        playerPos.yaw += diff * Math.min(1, dt * 11);
        walkPhase += dt * moveMag * 1.45;
      } else {
        walkPhase *= 0.85;
      }

      traveler.group.position.set(playerPos.x, playerPos.y, playerPos.z);
      traveler.group.rotation.y = playerPos.yaw;
      const swing = Math.sin(walkPhase) * 0.5 * Math.min(1, moveMag / 4);
      traveler.leftLeg.rotation.x = swing;
      traveler.rightLeg.rotation.x = -swing;
      traveler.leftArm.rotation.x = -swing * 0.8;
      traveler.rightArm.rotation.x = swing * 0.45 - 0.12;
      traveler.cloak.rotation.x = 0.08 + Math.min(0.28, moveMag * 0.03);

      playerShadow.position.set(playerPos.x, groundY + 0.04, playerPos.z);
      const shadowScale = THREE.MathUtils.clamp(1 - (playerPos.y - groundY) * 0.18, 0.45, 1.0);
      playerShadow.scale.setScalar(shadowScale);

      // Smooth sky & lighting progression
      const targetSky = hasDay4 ? skyDay4 : hasDay2 ? skyDay2 : hasDay1 ? skyDay1 : skyVoid;
      (scene.background as THREE.Color).lerp(targetSky, dt * 1.1);
      (scene.fog as THREE.FogExp2).color.copy(scene.background as THREE.Color);
      (scene.fog as THREE.FogExp2).density = THREE.MathUtils.damp(
        (scene.fog as THREE.FogExp2).density,
        hasDay2 ? 0.0085 : hasDay1 ? 0.011 : 0.017,
        2.0,
        dt
      );
      sunLight.intensity = THREE.MathUtils.damp(
        sunLight.intensity,
        hasDay4 ? 2.45 : hasDay1 ? 1.85 : 0.9,
        1.8,
        dt
      );
      hemiLight.intensity = THREE.MathUtils.damp(
        hemiLight.intensity,
        hasDay2 ? 1.05 : hasDay1 ? 0.85 : 0.62,
        1.8,
        dt
      );

      // Water subtle pulse color transition
      waterMesh.position.y = -0.15 + Math.sin(elapsed * 1.2) * 0.04;
      _colorA.setHex(hasDay1 ? 0x1e6091 : 0x132b45);
      waterMat.color.lerp(_colorA, dt * 1.2);

      // Day 2 clouds
      day2Growth = THREE.MathUtils.damp(day2Growth, hasDay2 ? 1 : 0.001, 1.8, dt);
      cloudGroup.scale.setScalar(day2Growth);
      cloudGroup.rotation.y += dt * 0.02;

      // Day 3 trees & green terrain
      day3Growth = THREE.MathUtils.damp(day3Growth, hasDay3 ? 1 : 0.001, 2.2, dt);
      for (let i = 0; i < treePositions.length; i++) {
        const t = treePositions[i];
        _dummy.position.set(t.x, t.y, t.z);
        _dummy.rotation.set(0, t.rot, 0);
        _dummy.scale.setScalar(t.s * day3Growth);
        _dummy.updateMatrix();
        trunksMesh.setMatrixAt(i, _dummy.matrix);
        canopiesMesh.setMatrixAt(i, _dummy.matrix);
      }
      trunksMesh.instanceMatrix.needsUpdate = true;
      canopiesMesh.instanceMatrix.needsUpdate = true;

      if (hasDay3 && terrainGreenMix < 0.995) {
        terrainGreenMix = Math.min(1, terrainGreenMix + dt * 0.9);
        const colAttr = terrainGeo.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < colAttr.count; i++) {
          const vy = posAttr.getY(i);
          if (vy < 0.12) {
            _colorA.setHex(0xcab78c); // warm sandy shore
          } else {
            _colorA.setHex(vy > 1.7 ? 0x567d46 : 0x6f9452); // lush olive-green slopes
          }
          _colorB.setHex(0x6d685c).lerp(_colorA, terrainGreenMix);
          colAttr.setXYZ(i, _colorB.r, _colorB.g, _colorB.b);
        }
        colAttr.needsUpdate = true;
      }

      // Day 4 sun, moon & stars
      sunDisc.position.y = THREE.MathUtils.damp(sunDisc.position.y, hasDay4 ? 32 : -10, 1.4, dt);
      moonDisc.position.y = THREE.MathUtils.damp(moonDisc.position.y, hasDay4 ? 26 : -10, 1.4, dt);
      starsMat.opacity = THREE.MathUtils.damp(starsMat.opacity, hasDay4 ? 0.72 : 0.0, 1.6, dt);

      // Day 5 birds & fish
      birdsGroup.visible = hasDay5;
      if (hasDay5) {
        birds.forEach((b) => {
          const a = elapsed * b.spd + b.ph;
          b.group.position.set(Math.cos(a) * b.r, b.h + Math.sin(elapsed * 2 + b.ph) * 0.5, Math.sin(a) * b.r);
          b.group.rotation.y = -a;
          const flap = Math.sin(elapsed * 7.5 + b.ph) * 0.45;
          b.wingL.rotation.z = flap;
          b.wingR.rotation.z = -flap;
        });
      }
      fishGroup.visible = hasDay5;
      if (hasDay5) {
        fishes.forEach((f) => {
          const a = elapsed * f.spd + f.ph;
          f.mesh.position.set(Math.cos(a) * f.r, -0.18 + Math.sin(elapsed * 3 + f.ph) * 0.08, Math.sin(a) * f.r);
          f.mesh.rotation.y = -a;
        });
      }

      // Day 6 grazing creatures
      day6Growth = THREE.MathUtils.damp(day6Growth, hasDay6 ? 1 : 0.001, 2.0, dt);
      creaturesGroup.scale.setScalar(day6Growth);

      // Animate beacons & detect proximity
      let foundNearby: number | null = null;
      beacons.forEach((b) => {
        const isDone = unlocked.includes(b.mission.day);
        b.crystal.rotation.y += dt * (isDone ? 0.6 : 1.4);
        b.crystal.position.y = 1.65 + Math.sin(elapsed * 2.4 + b.mission.day) * 0.16;
        (b.crystal.material as THREE.MeshStandardMaterial).emissiveIntensity = isDone ? 0.35 : 1.25;
        (b.glowMesh.material as THREE.MeshBasicMaterial).opacity = isDone ? 0.18 : 0.55 + Math.sin(elapsed * 3) * 0.15;
        const d = Math.hypot(playerPos.x - b.mission.position.x, playerPos.z - b.mission.position.z);
        if (!isDone && d < 3.4) {
          foundNearby = b.mission.day;
        }
      });

      if (foundNearby !== currentNearby) {
        currentNearby = foundNearby;
        setNearbyDay(foundNearby);
      }

      if (interactTriggerRef.current) {
        interactTriggerRef.current = false;
        if (foundNearby !== null) {
          activateDay(foundNearby);
        }
      }

      // Smooth damped third-person chase camera
      const camDist = 9.8;
      _vec3A.set(playerPos.x, playerPos.y + 1.45, playerPos.z);
      _camDesired.set(
        _vec3A.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist,
        _vec3A.y + Math.sin(camPitch) * camDist + 1.2,
        _vec3A.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist
      );
      _vec3B.copy(camera.position);
      camera.position.set(
        THREE.MathUtils.damp(_vec3B.x, _camDesired.x, 7.5, dt),
        THREE.MathUtils.damp(_vec3B.y, _camDesired.y, 7.5, dt),
        THREE.MathUtils.damp(_vec3B.z, _camDesired.z, 7.5, dt)
      );
      _camLook.copy(_vec3A);
      camera.lookAt(_camLook);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const managedHandle = SceneManager.registerScene(
      'genesis_1_3d',
      renderer,
      scene,
      isSoftwareGl,
      () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('resize', onResize);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
        terrainTex.dispose();
        shadowTex.dispose();
        glowTex.dispose();
      }
    );

    tick();

    return () => {
      managedHandle.dispose();
    };
  }, [graphicsQuality]);

  // Android virtual thumbstick handlers
  const handleStickDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Some browsers reject capture on synthetic or cancelled pointers
    }
    const rect = e.currentTarget.getBoundingClientRect();
    joystickOriginRef.current = {
      id: e.pointerId,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
    };
    updateStick(e.clientX, e.clientY);
  };

  const handleStickMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!joystickOriginRef.current || joystickOriginRef.current.id !== e.pointerId) return;
    e.stopPropagation();
    updateStick(e.clientX, e.clientY);
  };

  const handleStickUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (joystickOriginRef.current?.id === e.pointerId) {
      joystickOriginRef.current = null;
      joystickRef.current = { x: 0, y: 0 };
      setJoystickKnob({ x: 0, y: 0 });
    }
  };

  const triggerInteractPress = (fromPointer: boolean) => {
    const now = performance.now();
    if (!fromPointer && now - touchInteractStampRef.current < 450) return;
    if (fromPointer) touchInteractStampRef.current = now;
    interactTriggerRef.current = true;
  };

  const triggerJumpPress = (fromPointer: boolean) => {
    const now = performance.now();
    if (!fromPointer && now - touchJumpStampRef.current < 450) return;
    if (fromPointer) touchJumpStampRef.current = now;
    jumpTriggerRef.current = true;
  };

  const updateStick = (clientX: number, clientY: number) => {
    const origin = joystickOriginRef.current;
    if (!origin) return;
    const maxR = 40;
    const dx = clientX - origin.cx;
    const dy = clientY - origin.cy;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const ang = Math.atan2(dy, dx);
    const kx = Math.cos(ang) * clamped;
    const ky = Math.sin(ang) * clamped;
    setJoystickKnob({ x: kx, y: ky });
    joystickRef.current = { x: kx / maxR, y: ky / maxR };
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0b1020]">
      {/* Dedicated isolated WebGL mount */}
      <div ref={mountRef} className="h-full w-full touch-none" />

      {contextLost && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#0e1117]/95 p-6 text-center">
          <div className="max-w-md rounded-xl border border-[#f5f0e6]/15 bg-[#151a24] p-6">
            <h2 className="font-display text-xl text-[#f5f0e6]">3D Graphics Paused</h2>
            <p className="mt-2 text-sm text-[#b5ae9e]">
              The WebGL context was temporarily interrupted. Reload or return to the menu to continue.
            </p>
            <button
              type="button"
              onClick={onExit}
              className="mt-4 cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-sm font-semibold text-[#0e1117]"
            >
              Return to Menu
            </button>
          </div>
        </div>
      )}

      {/* Minimal Top HUD (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-3 p-3 sm:p-4">
        <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-[#f5f0e6]/15 bg-[#0e1117]/88 px-3 py-2">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5f0e6] hover:text-[#d4a853] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="whitespace-nowrap">Exit</span>
          </button>
          <span className="text-[#f5f0e6]/20" aria-hidden="true">|</span>
          <div className="min-w-0">
            <p className="font-display truncate text-xs font-semibold text-[#f5f0e6] sm:text-sm">
              Genesis 1
            </p>
            <p className="text-[11px] text-[#d4a853] tabular-nums">
              {completedCount} / 6 Days Explored
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-[#f5f0e6]/15 bg-[#0e1117]/88 p-1.5">
          <button
            type="button"
            onClick={() => setShowChapterReader(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium text-[#f5f0e6] hover:bg-[#1c2230]"
            title="Open Genesis 1 Story & Dialogue Log"
          >
            <BookOpen className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
            <span className="hidden sm:inline">Story Log</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onToggleGraphicsQuality(
                graphicsQuality === 'mobile-lite' ? 'pc-high' : 'mobile-lite'
              )
            }
            className="hidden cursor-pointer items-center rounded px-2 py-1.5 text-[11px] font-medium text-[#d9d2c4] hover:bg-[#1c2230] sm:inline-flex"
            title="Switch Graphics Quality (Mobile Lite / PC High)"
          >
            {graphicsQuality === 'mobile-lite' ? 'Lite' : 'High'}
          </button>
          <button
            type="button"
            onClick={() => onToggleControlMode(controlMode === 'pc' ? 'android' : 'pc')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium text-[#f5f0e6] hover:bg-[#1c2230]"
            title="Switch PC / Android controls"
          >
            {controlMode === 'pc' ? (
              <>
                <Gamepad2 className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
                <span className="hidden sm:inline">PC</span>
              </>
            ) : (
              <>
                <Smartphone className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
                <span className="hidden sm:inline">Touch</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onToggleSound}
            className="cursor-pointer rounded p-1.5 text-[#f5f0e6] hover:bg-[#1c2230]"
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-[#d4a853]" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#b5ae9e]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Contextual Interact Prompt (PC / Touch) */}
      {nearbyDay !== null && !activeMissionModal && (
        <div
          className={`pointer-events-none absolute inset-x-0 z-30 flex justify-center transition-all ${
            hudExpanded ? 'bottom-44 sm:bottom-32' : 'bottom-16 sm:bottom-20'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              if (nearbyDay !== null) activateDay(nearbyDay);
            }}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d4a853] bg-[#0e1117]/92 px-4 py-2.5 text-sm font-semibold text-[#f5f0e6] transition-transform hover:scale-[1.02] active:scale-95"
          >
            <Sparkles className="h-4 w-4 text-[#d4a853]" aria-hidden="true" />
            <span>
              {controlMode === 'pc' ? 'Press E · ' : 'Tap · '}Witness Day {nearbyDay}
            </span>
          </button>
        </div>
      )}

      {/* Ready for Quiz Banner */}
      {allDaysComplete && !activeMissionModal && (
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 flex justify-center px-4">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-lg border border-[#d4a853] bg-[#0e1117]/94 px-5 py-3">
            <span className="text-sm font-medium text-[#f5f0e6]">
              All 6 Creation Days complete — ready for the Genesis 1 Quiz!
            </span>
            <button
              type="button"
              onClick={onStartQuiz}
              className="cursor-pointer rounded-md bg-[#d4a853] px-4 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
            >
              Start Quiz
            </button>
          </div>
        </div>
      )}

      {/* Android Virtual Touch Controls */}
      {controlMode === 'android' && !activeMissionModal && (
        <>
          <div
            onPointerDown={handleStickDown}
            onPointerMove={handleStickMove}
            onPointerUp={handleStickUp}
            onPointerCancel={handleStickUp}
            onLostPointerCapture={handleStickUp}
            className={`touch-game-control absolute left-5 z-30 flex h-28 w-28 items-center justify-center rounded-full border border-[#f5f0e6]/25 bg-[#0e1117]/65 transition-all sm:left-8 ${
              hudExpanded ? 'bottom-44 sm:bottom-28' : 'bottom-14 sm:bottom-16'
            }`}
            aria-label="Virtual movement joystick"
          >
            <div
              className="pointer-events-none h-12 w-12 rounded-full border border-[#d4a853] bg-[#d4a853]/35"
              style={{
                transform: `translate(${joystickKnob.x}px, ${joystickKnob.y}px)`,
              }}
            />
          </div>

          <div
            className={`absolute right-5 z-30 flex flex-col gap-3 transition-all sm:right-8 ${
              hudExpanded ? 'bottom-44 sm:bottom-28' : 'bottom-14 sm:bottom-16'
            }`}
          >
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                if (nearbyDay !== null) triggerInteractPress(true);
              }}
              onClick={(e) => {
                e.stopPropagation();
                if (nearbyDay !== null) triggerInteractPress(false);
              }}
              disabled={nearbyDay === null}
              className={`touch-game-control flex h-14 w-20 items-center justify-center rounded-lg border text-xs font-semibold transition-transform active:scale-95 ${
                nearbyDay !== null
                  ? 'cursor-pointer border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'cursor-not-allowed border-[#f5f0e6]/20 bg-[#0e1117]/75 text-[#b5ae9e] opacity-70'
              }`}
            >
              Witness
            </button>
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                triggerJumpPress(true);
              }}
              onClick={(e) => {
                e.stopPropagation();
                triggerJumpPress(false);
              }}
              className="touch-game-control flex h-14 w-20 cursor-pointer items-center justify-center rounded-lg border border-[#f5f0e6]/25 bg-[#0e1117]/80 text-xs font-semibold text-[#f5f0e6] transition-transform active:scale-95 active:bg-[#1c2230]"
            >
              Jump
            </button>
          </div>
        </>
      )}

      {/* Collapsible Unified Bottom Control & Objective Dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center px-3 pb-3 sm:pb-4">
        <button
          type="button"
          onClick={() => setHudExpanded((v) => !v)}
          className="pointer-events-auto mb-1 inline-flex cursor-pointer items-center gap-1 rounded-t-md border border-b-0 border-[#f5f0e6]/15 bg-[#0e1117]/90 px-3 py-1 text-[11px] font-medium text-[#b5ae9e] hover:text-[#f5f0e6]"
        >
          {hudExpanded ? (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide Objectives</span>
            </>
          ) : (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show Objectives</span>
            </>
          )}
        </button>

        {hudExpanded && (
          <div className="pointer-events-auto flex w-full max-w-[940px] flex-wrap items-center justify-between gap-3 rounded-lg border border-[#f5f0e6]/15 bg-[#0e1117]/92 px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <Compass className="h-4 w-4 shrink-0 text-[#d4a853]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="truncate text-xs font-medium text-[#f5f0e6]">
                  {nextMission
                    ? nextMission.objective
                    : 'All 6 days of God’s creation explored. Open the quiz to complete Genesis 1.'}
                </p>
                <p className="truncate text-[11px] text-[#b5ae9e]">
                  {controlMode === 'pc'
                    ? 'WASD / Arrows move · Space jump · E witness · Drag to orbit camera'
                    : 'Left stick move · Jump & Witness buttons · Drag sky to look'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {GENESIS_1_MISSIONS.map((m) => {
                const done = unlockedDays.includes(m.day);
                return (
                  <button
                    key={m.day}
                    type="button"
                    onClick={() => {
                      if (done) {
                        setActiveMissionModal(m);
                      } else {
                        // Allow direct jump-to-activate demo shortcut when inspecting objectives
                        activateDay(m.day);
                      }
                    }}
                    title={`${m.title}${done ? ' (Completed)' : ' (Click to witness)'}`}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[11px] font-semibold tabular-nums transition-colors ${
                      done
                        ? 'bg-[#6c8c58] text-[#f5f0e6]'
                        : 'border border-[#f5f0e6]/20 bg-[#151a24] text-[#b5ae9e] hover:border-[#d4a853] hover:text-[#d4a853]'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : m.day}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={onStartQuiz}
                className={`ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap ${
                  allDaysComplete
                    ? 'bg-[#d4a853] text-[#0e1117] hover:bg-[#e2bc6f]'
                    : 'border border-[#f5f0e6]/20 bg-[#151a24] text-[#f5f0e6] hover:border-[#d4a853]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quiz</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Creation Day Story & Human Dialogue Overlay (Zero Raw Scripture in 3D Mode) */}
      {activeMissionModal && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#0e1117]/78 p-4">
          <div className="w-full max-w-xl rounded-xl border border-[#d4a853]/45 bg-[#151a24] p-5 sm:p-6">
            <p className="text-xs font-medium text-[#d4a853]">
              {formatStorySceneLabel('Genesis', 1, 'Day', activeMissionModal.day, 6)}
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#f5f0e6]">
              {activeMissionModal.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#b5ae9e]">{activeMissionModal.subtitle}</p>
            <div className="mt-3.5">
              <StoryDialogueView
                clipId={`genesis1_day_${activeMissionModal.day}`}
                lines={buildMissionDialogue('genesis', 'Genesis', 1, activeMissionModal)}
                listenLabel={`Play Scene · Day ${activeMissionModal.day}`}
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              {allDaysComplete ? (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveMissionModal(null)}
                    className="cursor-pointer rounded-md border border-[#f5f0e6]/20 px-4 py-2 text-xs font-medium text-[#f5f0e6] hover:border-[#d4a853]"
                  >
                    Explore World
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMissionModal(null);
                      onStartQuiz();
                    }}
                    className="cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                  >
                    Take Genesis 1 Quiz
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveMissionModal(null)}
                  className="cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                >
                  Continue Exploring
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full Genesis 1 Story & Dialogue Log Modal */}
      {showChapterReader && (
        <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#0e1117]/82 p-4">
          <div className="w-full max-w-2xl rounded-xl border border-[#d4a853]/45 bg-[#151a24] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#d4a853]">Dawn of Creation · Story &amp; Dialogue Log</p>
                <h2 className="font-display text-xl font-semibold text-[#f5f0e6]">
                  The Dawn of Creation
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowChapterReader(false)}
                className="cursor-pointer rounded-md border border-[#f5f0e6]/20 px-3 py-1.5 text-xs font-medium text-[#f5f0e6] hover:border-[#d4a853]"
              >
                Close
              </button>
            </div>
            <StoryDialogueView
              clipId="genesis1_story_log"
              lines={GENESIS_1_MISSIONS.flatMap((m) =>
                buildMissionDialogue('genesis', 'Genesis', 1, m)
              )}
              listenLabel="Play Full Story"
              compact
            />
          </div>
        </div>
      )}
    </div>
  );
}
