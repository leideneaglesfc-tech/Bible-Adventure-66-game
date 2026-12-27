import React, { useEffect, useMemo, useRef, useState } from 'react';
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
import { buildChapterSceneConfig } from '../data/chapterSceneConfig';
import { LoadedChapterScripture, loadChapterScripture } from '../data/scriptureLoader';
import {
  createLivingWorld,
  LivingWorldHandle,
  LivingWorldReveal,
  WorldInteraction,
} from '../engine/LivingWorld';
import { SoundscapeHudButton } from './SoundscapeControl';
import {
  BibleCharacter,
  createBibleCharacter,
} from '../engine/BibleCharacterBuilder';
import { getBookCharacterConfig } from '../data/bookCharacterMap';
import { buildDetailedBird } from '../engine/ProceduralActors';
import {
  NarratorGender,
  narratorVoice,
} from '../services/narratorVoice';
import {
  createBiomeTerrainTextures,
  createStoneMasonryTexture,
} from '../engine/ProceduralTextures';
import { ModelLoader, SkinnedActorController } from '../engine/ModelLoader';
import {
  StoryCollider,
  buildStoryLandmarks,
  createStoryWeather,
  resolveStoryEnvironment,
} from '../engine/StoryEnvironment';
import { getChapterCollectible } from '../data/achievements';
import { buildHiddenRelicMesh } from '../engine/RelicBuilder';
import { SceneManager } from '../engine/SceneManager';
import { ControlMode, CreationMission, GraphicsQuality, RelicType } from '../types/game';
import { soundEngine } from '../utils/audio';
import { narrationManager } from '../utils/narration';
import { CustomChapterText } from '../utils/storage';
import { ChapterTextEditor } from './ChapterTextEditor';
import { NarrationBar } from './NarrationBar';

interface GenesisChapterEngineProps {
  bookId: string;
  chapter: number;
  controlMode: ControlMode;
  graphicsQuality: GraphicsQuality;
  soundEnabled: boolean;
  savedChapterText?: CustomChapterText;
  relicCollected?: boolean;
  onCollectRelic?: (relicType: RelicType, relicName: string) => void;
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
const _colorC = new THREE.Color();
const _dummy = new THREE.Object3D();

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

// Reusable scratch raycaster & NDC pointer (zero GC inside handlers)
const _raycaster = new THREE.Raycaster();
const _ndc = new THREE.Vector2();

export function GenesisChapterEngine({
  bookId,
  chapter,
  controlMode,
  graphicsQuality,
  soundEnabled,
  savedChapterText,
  relicCollected = false,
  onCollectRelic,
  onSaveChapterText,
  onClearChapterText,
  onToggleControlMode,
  onToggleGraphicsQuality,
  onToggleSound,
  onExit,
  onStartQuiz,
}: GenesisChapterEngineProps) {
  const sceneConfig = useMemo(() => buildChapterSceneConfig(bookId, chapter), [bookId, chapter]);
  const envProfile = useMemo(
    () => resolveStoryEnvironment(bookId, sceneConfig.bookName, chapter),
    [bookId, sceneConfig.bookName, chapter]
  );
  const chapterCollectible = useMemo(
    () => getChapterCollectible(sceneConfig.bookName, chapter, sceneConfig.globalIndex),
    [sceneConfig.bookName, chapter, sceneConfig.globalIndex]
  );
  const isGenesis2to11 = bookId === 'genesis' && chapter >= 2 && chapter <= 11;

  const mountRef = useRef<HTMLDivElement | null>(null);
  const [chapterMissions, setChapterMissions] = useState<CreationMission[]>(sceneConfig.missions);
  const [unlockedDays, setUnlockedDays] = useState<number[]>([]);
  const [activeBeacon, setActiveBeacon] = useState<number>(1);
  const [activeMissionModal, setActiveMissionModal] = useState<CreationMission | null>(null);
  const [showChapterReader, setShowChapterReader] = useState<boolean>(false);
  const [loadedScripture, setLoadedScripture] = useState<LoadedChapterScripture | null>(null);
  const [loadingScripture, setLoadingScripture] = useState<boolean>(false);
  const [nearbyDay, setNearbyDay] = useState<number | null>(null);
  const [nearbyInteraction, setNearbyInteraction] = useState<WorldInteraction | null>(null);
  const [interactionToast, setInteractionToast] = useState<WorldInteraction | null>(null);
  const [hudExpanded, setHudExpanded] = useState<boolean>(true);
  const [contextLost, setContextLost] = useState<boolean>(false);
  const [voiceGender, setVoiceGender] = useState<NarratorGender>(() =>
    narratorVoice.getGender()
  );

  useEffect(() => {
    return narratorVoice.subscribe((state) => {
      setVoiceGender(state.gender);
    });
  }, []);

  // Refs synced with React state so the WebGL loop never restarts unnecessarily
  const chapterMissionsRef = useRef<CreationMission[]>(sceneConfig.missions);
  const unlockedDaysRef = useRef<number[]>([]);
  const activeBeaconRef = useRef<number>(1);
  const autoWalkTargetRef = useRef<{ x: number; z: number; day: number } | null>(null);
  const beaconOpenAnimRef = useRef<number>(0);
  const beaconOpenDayRef = useRef<number>(0);
  const celebratePulseRef = useRef<number>(0);
  const livingWorldRef = useRef<LivingWorldHandle | null>(null);
  const bookCharConfigIdsRef = useRef<Set<string>>(new Set());
  const toastTimerRef = useRef<number | null>(null);
  const autoAdvanceTimerRef = useRef<number | null>(null);
  const relicCollectedRef = useRef<boolean>(relicCollected);
  const onCollectRelicRef = useRef(onCollectRelic);
  const [localRelicFound, setLocalRelicFound] = useState<boolean>(relicCollected);

  useEffect(() => {
    relicCollectedRef.current = relicCollected;
    setLocalRelicFound(relicCollected);
  }, [relicCollected, bookId, chapter]);

  useEffect(() => {
    onCollectRelicRef.current = onCollectRelic;
  }, [onCollectRelic]);

  const interactTriggerRef = useRef<boolean>(false);
  const jumpTriggerRef = useRef<boolean>(false);
  const joystickRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const modalOpenRef = useRef<boolean>(false);
  const joystickOriginRef = useRef<{ id: number; cx: number; cy: number } | null>(null);
  const [joystickKnob, setJoystickKnob] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    chapterMissionsRef.current = chapterMissions;
  }, [chapterMissions]);

  useEffect(() => {
    activeBeaconRef.current = activeBeacon;
  }, [activeBeacon]);

  const clearAutoAdvanceTimer = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  // Reset progress, load chapter milestones (with verbatim Genesis 2–11 grouping), and auto-walk to Beacon 1
  useEffect(() => {
    let cancelled = false;
    clearAutoAdvanceTimer();
    narratorVoice.stop();
    unlockedDaysRef.current = [];
    activeBeaconRef.current = 1;
    beaconOpenAnimRef.current = 0;
    beaconOpenDayRef.current = 0;
    chapterMissionsRef.current = sceneConfig.missions;
    setChapterMissions(sceneConfig.missions);
    setUnlockedDays([]);
    setActiveBeacon(1);
    setActiveMissionModal(null);
    setShowChapterReader(false);
    setNearbyDay(null);
    setNearbyInteraction(null);
    setInteractionToast(null);
    celebratePulseRef.current = 0;
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setLoadedScripture(null);
    setContextLost(false);
    joystickRef.current = { x: 0, y: 0 };
    setJoystickKnob({ x: 0, y: 0 });

    if (isGenesis2to11) {
      autoWalkTargetRef.current = null;
      import('../data/genesis2to11')
        .then((mod) => {
          if (cancelled) return;
          const milestones = mod.getGenesis2to11Milestones(chapter);
          const merged = milestones
            ? sceneConfig.missions.map((base, idx) => {
                const ms = milestones[idx];
                if (!ms) return base;
                return {
                  ...base,
                  title: ms.title,
                  subtitle: ms.subtitle,
                  nkjvRef: ms.nkjvRef,
                  objective: ms.objective,
                  retelling: ms.text,
                };
              })
            : sceneConfig.missions;
          chapterMissionsRef.current = merged;
          setChapterMissions(merged);
          const first = merged[0];
          if (first) {
            autoWalkTargetRef.current = { x: first.position.x, z: first.position.z, day: first.day };
          }
        })
        .catch(() => {
          if (cancelled) return;
          const first = sceneConfig.missions[0];
          if (first) {
            autoWalkTargetRef.current = { x: first.position.x, z: first.position.z, day: first.day };
          }
        });
    } else {
      const first = sceneConfig.missions[0];
      autoWalkTargetRef.current = first
        ? { x: first.position.x, z: first.position.z, day: first.day }
        : null;
    }

    return () => {
      cancelled = true;
    };
  }, [bookId, chapter, isGenesis2to11, sceneConfig.missions]);

  // Lazy-load scripture text chunk on demand when reader opens
  useEffect(() => {
    if (!showChapterReader) return;
    let cancelled = false;
    setLoadingScripture(true);
    loadChapterScripture(bookId, chapter)
      .then((entry) => {
        if (!cancelled) {
          setLoadedScripture(entry);
          setLoadingScripture(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadingScripture(false);
      });
    return () => {
      cancelled = true;
    };
  }, [bookId, chapter, showChapterReader]);

  useEffect(() => {
    modalOpenRef.current = Boolean(activeMissionModal) || showChapterReader;
    if (!activeMissionModal && !showChapterReader) {
      narratorVoice.stop();
    }
  }, [activeMissionModal, showChapterReader]);

  useEffect(() => {
    return () => {
      clearAutoAdvanceTimer();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
      narratorVoice.stop();
    };
  }, []);

  const showWorldGreeting = (inter: WorldInteraction) => {
    setInteractionToast(inter);
    soundEngine.playDayUnlocked(inter.kind === 'human' ? 2 : inter.kind === 'animal' ? 5 : 3);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setInteractionToast(null);
      toastTimerRef.current = null;
    }, 6500);
  };

  const totalObjectives = chapterMissions.length;
  const completedCount = unlockedDays.length;
  const allDaysComplete = completedCount >= totalObjectives;
  const nextMission = chapterMissions.find((m) => !unlockedDays.includes(m.day)) ?? null;
  const currentTargetMission =
    chapterMissions.find((m) => m.day === activeBeacon) ?? nextMission ?? null;

  const openMissionBeacon = (day: number) => {
    const mission = chapterMissionsRef.current.find((m) => m.day === day);
    if (!mission) return;
    clearAutoAdvanceTimer();
    autoWalkTargetRef.current = null;
    activeBeaconRef.current = day;
    setActiveBeacon(day);
    beaconOpenDayRef.current = day;
    beaconOpenAnimRef.current = 1.0;
    celebratePulseRef.current = 1.0;

    if (!unlockedDaysRef.current.includes(day)) {
      const next = [...unlockedDaysRef.current, day].sort((a, b) => a - b);
      unlockedDaysRef.current = next;
      setUnlockedDays(next);
    }

    setActiveMissionModal(mission);
    soundEngine.playDayUnlocked(day);
    void narratorVoice.speak(mission.retelling, `${bookId}_${chapter}_station_${day}`);
  };

  const walkToBeacon = (day: number) => {
    const missions = chapterMissionsRef.current;
    const clamped = Math.max(1, Math.min(missions.length, day));
    const mission = missions.find((m) => m.day === clamped);
    if (!mission) return;
    clearAutoAdvanceTimer();
    narratorVoice.stop();
    setActiveMissionModal(null);
    activeBeaconRef.current = clamped;
    setActiveBeacon(clamped);
    autoWalkTargetRef.current = { x: mission.position.x, z: mission.position.z, day: clamped };
  };

  const advanceAfterSign = (fromDay: number) => {
    const missions = chapterMissionsRef.current;
    if (fromDay < missions.length) {
      walkToBeacon(fromDay + 1);
    } else {
      clearAutoAdvanceTimer();
      narratorVoice.stop();
      setActiveMissionModal(null);
      onStartQuiz();
    }
  };

  const handleMissionNarrationComplete = () => {
    if (!activeMissionModal) return;
    if (!narrationManager.getState().autoNarrate) return;
    const currentDay = activeMissionModal.day;
    clearAutoAdvanceTimer();
    autoAdvanceTimerRef.current = window.setTimeout(() => {
      advanceAfterSign(currentDay);
    }, 550);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { renderer, isSoftwareGl, settings } = SceneManager.createRenderer(
      container,
      graphicsQuality
    );

    const scene = new THREE.Scene();
    const skyVoid = new THREE.Color(sceneConfig.skyVoidHex);
    const skyDay1 = new THREE.Color(sceneConfig.skyVoidHex).lerp(
      new THREE.Color(sceneConfig.skyMidHex),
      0.55
    );
    const skyDay2 = new THREE.Color(sceneConfig.skyMidHex);
    const skyDay4 = new THREE.Color(sceneConfig.skyBrightHex);

    scene.background = skyVoid.clone();
    scene.fog = new THREE.FogExp2(skyVoid.getHex(), 0.017);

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

    // Track optional .glb skeletal controllers for clean disposal on exit/chapter change
    const glbControllers: SkinnedActorController[] = [];

    // Biome-aware hemisphere sky & ground bounce lighting + soft warm directional shadows
    const hemiSkyHex =
      envProfile.biome === 'desert_exodus' || envProfile.biome === 'babel_plain'
        ? 0xffcf96
        : envProfile.biome === 'flood_waters'
        ? 0x456087
        : envProfile.biome === 'heavenly_city'
        ? 0xfff5dc
        : envProfile.biome === 'eden_garden' || envProfile.biome === 'pastoral_hills'
        ? 0x86bce8
        : 0x4b6399;
    const hemiGroundHex =
      envProfile.biome === 'desert_exodus' || envProfile.biome === 'babel_plain'
        ? 0x6b4f32
        : envProfile.biome === 'heavenly_city'
        ? 0x6d6552
        : 0x263329;
    const hemiLight = new THREE.HemisphereLight(hemiSkyHex, hemiGroundHex, 0.72);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(
      envProfile.biome === 'heavenly_city' ? 0xfff2cf : 0xffdfb0,
      0.95
    );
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
      sunLight.shadow.radius = 4;
    }
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7ca2d6, 0.45);
    rimLight.position.set(-22, 18, 26);
    scene.add(rimLight);

    const isHighDetail = graphicsQuality === 'pc-high';
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const groundHeightAt = envProfile.groundHeightAt;
    const phys = envProfile.physics;

    // Terrain mesh extending naturally beneath water with paired biome albedo + bump textures
    const terrainTexSet = createBiomeTerrainTextures(envProfile.biome, isHighDetail, maxAniso);
    const terrainStartCol = new THREE.Color(sceneConfig.terrainStartHex);
    const terrainEndCol = new THREE.Color(sceneConfig.terrainEndHex);
    const terrainShoreCol = new THREE.Color(sceneConfig.shoreHex);
    const waterStartCol = new THREE.Color(sceneConfig.waterStartHex);
    const waterEndCol = new THREE.Color(sceneConfig.waterEndHex);

    // Biome-specific fine tinting so desert/Eden/Babel/Heavenly City landscapes feel unmistakable
    const rockSlopeCol = new THREE.Color('#6f6a60');
    const seabedCol = new THREE.Color('#2d4d5a');
    const lushRiverCol = new THREE.Color('#3b7a3f');
    const duneCrestCol = new THREE.Color('#e6c88e');
    if (envProfile.biome === 'desert_exodus') {
      terrainEndCol.set('#d5b179');
      terrainShoreCol.set('#e0c89d');
      terrainStartCol.set('#a8895e');
      rockSlopeCol.set('#8f6f4c');
    } else if (envProfile.biome === 'eden_garden') {
      terrainEndCol.set('#4e8c4b');
      terrainShoreCol.set('#c9bb92');
      rockSlopeCol.set('#736d5e');
    } else if (envProfile.biome === 'babel_plain') {
      terrainEndCol.set('#b89a6f');
      terrainShoreCol.set('#a38b69');
      rockSlopeCol.set('#836e54');
    } else if (envProfile.biome === 'heavenly_city') {
      terrainEndCol.set('#dcd8cf');
      terrainShoreCol.set('#efe7d1');
      rockSlopeCol.set('#c6bfa8');
    } else if (envProfile.biome === 'flood_waters') {
      rockSlopeCol.set('#5a626b');
    }

    const terrainSegs = isHighDetail
      ? Math.round(108 * settings.segmentScale)
      : Math.round(48 * settings.segmentScale);
    const terrainGeo = new THREE.PlaneGeometry(96, 96, terrainSegs, terrainSegs);
    terrainGeo.rotateX(-Math.PI / 2);
    const posAttr = terrainGeo.attributes.position as THREE.BufferAttribute;
    const colors = new Float32Array(posAttr.count * 3);
    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vz = posAttr.getZ(i);
      const vy = groundHeightAt(vx, vz);
      posAttr.setY(i, vy);
      const c = vy < 0.05 ? terrainStartCol.clone().multiplyScalar(0.86) : terrainStartCol;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    terrainGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();
    const normAttr = terrainGeo.attributes.normal as THREE.BufferAttribute;

    // Multi-biome vertex color blending (seabed, wet shore/riverbanks, rolling meadow/dune mottling, rock slopes)
    const writeBlendedTerrainColor = (
      i: number,
      target: THREE.Color
    ): void => {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const ny = normAttr.getY(i);
      const relH = vy - phys.waterLevel;
      const mottle =
        Math.sin(vx * 0.23) * Math.cos(vz * 0.19) * 0.5 +
        Math.sin((vx + vz) * 0.11) * 0.35 +
        0.5;

      if (relH < -0.18) {
        const depthT = THREE.MathUtils.clamp((-0.18 - relH) / 1.4, 0, 1);
        target.copy(terrainShoreCol).lerp(seabedCol, depthT * 0.78);
        return;
      }

      if (relH < 0.34) {
        const shoreT = THREE.MathUtils.clamp((relH + 0.18) / 0.52, 0, 1);
        target.copy(terrainShoreCol).lerp(terrainEndCol, shoreT * shoreT);
        if (relH < 0.12) target.multiplyScalar(0.92); // wet shoreline darkening
      } else {
        target.copy(terrainEndCol);
        if (envProfile.biome === 'desert_exodus') {
          target.lerp(duneCrestCol, THREE.MathUtils.clamp((mottle - 0.2) * 0.48, 0, 0.42));
        } else {
          // Organic sunlit meadow patches vs rich shaded grass
          const shade = THREE.MathUtils.lerp(0.86, 1.12, THREE.MathUtils.clamp(mottle, 0, 1));
          target.multiplyScalar(shade);
          if (envProfile.biome === 'eden_garden') {
            const riverDist = Math.min(Math.abs(vx), Math.abs(vz));
            if (riverDist < 2.2) {
              target.lerp(lushRiverCol, (1 - riverDist / 2.2) * 0.42);
            }
          }
        }
      }

      // Slope-driven rock blending for steeper hillsides and cliffs
      const steepness = 1 - Math.max(0, ny);
      if (steepness > 0.12) {
        const rockT = THREE.MathUtils.clamp((steepness - 0.12) / 0.22, 0, 0.85);
        target.lerp(rockSlopeCol, rockT);
      }
      if (vy > 1.85) {
        _colorC.copy(rockSlopeCol).multiplyScalar(1.06);
        target.lerp(_colorC, THREE.MathUtils.clamp((vy - 1.85) / 1.8, 0, 0.35));
      }
    };

    const terrainMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: terrainTexSet.albedo,
      bumpMap: isHighDetail ? terrainTexSet.bump : undefined,
      bumpScale: isHighDetail ? 0.14 : 0,
      roughness: envProfile.biome === 'heavenly_city' ? 0.65 : 0.92,
      metalness: envProfile.biome === 'heavenly_city' ? 0.12 : 0.02,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.receiveShadow = settings.enableShadows;
    scene.add(terrainMesh);

    // Surrounding waters stretching to horizon fog (animated surface waves + clearcoat sheen on PC High)
    const waterSegs = isHighDetail ? 32 : 16;
    const waterGeo = new THREE.PlaneGeometry(360, 360, waterSegs, waterSegs);
    waterGeo.rotateX(-Math.PI / 2);
    const waterPosAttr = waterGeo.attributes.position as THREE.BufferAttribute;
    const waterMat: THREE.MeshStandardMaterial = isHighDetail
      ? new THREE.MeshPhysicalMaterial({
          color: waterStartCol.clone(),
          roughness: 0.13,
          metalness: 0.28,
          clearcoat: 0.92,
          clearcoatRoughness: 0.08,
          transparent: true,
          opacity: 0.87,
        })
      : new THREE.MeshStandardMaterial({
          color: waterStartCol.clone(),
          roughness: 0.22,
          metalness: 0.35,
          transparent: true,
          opacity: 0.88,
        });
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.position.y = phys.waterLevel;
    waterMesh.receiveShadow = settings.enableShadows;
    scene.add(waterMesh);

    // Book-themed player avatar + companion NPCs spawned across all 66 books via BibleCharacterBuilder
    const bookCharConfig = getBookCharacterConfig(bookId);
    bookCharConfigIdsRef.current = new Set(bookCharConfig.npcs.map((n) => n.id));
    const traveler: BibleCharacter = createBibleCharacter(bookCharConfig.player, {
      isHighDetail,
      castShadow: settings.enableShadows,
    });
    const startX = 0;
    const startZ = -1;
    traveler.group.position.set(startX, groundHeightAt(startX, startZ), startZ);
    scene.add(traveler.group);

    const bookNpcColliders: StoryCollider[] = [];
    const bookNpcs: {
      character: BibleCharacter;
      x: number;
      z: number;
      baseYaw: number;
      greeting: string;
      id: string;
    }[] = bookCharConfig.npcs.map((npcSpec, idx) => {
      const sx = npcSpec.spawn?.x ?? (idx % 2 === 0 ? -7.2 : 7.2);
      const sz = npcSpec.spawn?.z ?? 4.8 + idx * 0.8;
      const baseYaw = npcSpec.spawn?.yaw ?? Math.atan2(-sx, -sz);
      const npcChar = createBibleCharacter(npcSpec, {
        isHighDetail,
        castShadow: settings.enableShadows,
      });
      npcChar.group.position.set(sx, groundHeightAt(sx, sz), sz);
      npcChar.group.rotation.y = baseYaw;
      scene.add(npcChar.group);
      bookNpcColliders.push({ x: sx, z: sz, radius: 0.72 });
      return {
        character: npcChar,
        x: sx,
        z: sz,
        baseYaw,
        greeting: npcSpec.greeting || `Peace be with you on your journey through ${sceneConfig.bookName}.`,
        id: npcSpec.id,
      };
    });

    const shadowTex = createRadialTexture('rgba(0,0,0,0.52)', 'rgba(0,0,0,0)');
    const playerShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.55, 1.55),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    playerShadow.rotation.x = -Math.PI / 2;
    scene.add(playerShadow);

    const wadeRing = new THREE.Mesh(
      new THREE.RingGeometry(0.35, 0.55, isHighDetail ? 24 : 16),
      new THREE.MeshBasicMaterial({
        color: 0xeaf7ff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    wadeRing.rotation.x = -Math.PI / 2;
    scene.add(wadeRing);

    // Lightweight footstep dust/splash puff pool (zero GC in loop)
    const puffCount = isHighDetail ? 40 : 18;
    const puffPos = new Float32Array(puffCount * 3);
    const puffLife = new Float32Array(puffCount);
    for (let i = 0; i < puffCount; i++) puffPos[i * 3 + 1] = -20;
    const puffGeo = new THREE.BufferGeometry();
    puffGeo.setAttribute('position', new THREE.BufferAttribute(puffPos, 3));
    const puffMat = new THREE.PointsMaterial({
      color: envProfile.biome === 'desert_exodus' ? 0xe6c896 : 0xf2ece0,
      size: isHighDetail ? 0.28 : 0.24,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const puffPoints = new THREE.Points(puffGeo, puffMat);
    puffPoints.frustumCulled = false;
    scene.add(puffPoints);
    let nextPuff = 0;

    // Storyline Hero Landmarks (Eden Tree of Life + Rivers, Noah's Ark + Rainbow, Babel Tower, Desert Pillar, Heavenly Arch, Galilee Pier)
    const storyLandmarks = buildStoryLandmarks(
      envProfile,
      settings.enableShadows,
      isHighDetail,
      sceneConfig.themeColors.accent
    );
    scene.add(storyLandmarks.group);

    // Dynamic Storyline Weather Particles (Rain in Flood, Mist in Eden/Galilee, Dust in Desert/Babel, Golden Motes in Temple/Heavenly City)
    const weatherSystem = createStoryWeather(phys.weather, isHighDetail);
    if (weatherSystem) scene.add(weatherSystem.points);

    // Summit Pavilion (Station 6 landmark)
    const pavilion = new THREE.Group();
    const pavX = 0;
    const pavZ = 12;
    const pavY = groundHeightAt(pavX, pavZ);
    pavilion.position.set(pavX, pavY - 0.15, pavZ);
    const stoneMat = new THREE.MeshStandardMaterial({
      color: envProfile.biome === 'heavenly_city' ? 0xf2eee6 : 0xc7bda8,
      map: createStoneMasonryTexture(
        envProfile.biome === 'heavenly_city' ? '#ece8df' : '#c2b8a3',
        isHighDetail
      ),
      roughness: envProfile.biome === 'heavenly_city' ? 0.45 : 0.86,
      metalness: envProfile.biome === 'heavenly_city' ? 0.14 : 0.04,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: sceneConfig.isGenesis1 ? 0xc89a44 : sceneConfig.themeColors.accent,
      roughness: 0.28,
      metalness: 0.82,
    });
    const basePlatform = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 4.1, 0.4, 8), stoneMat);
    basePlatform.position.y = 0.2;
    basePlatform.receiveShadow = settings.enableShadows;
    basePlatform.castShadow = settings.enableShadows;
    pavilion.add(basePlatform);
    const pavilionColliders: StoryCollider[] = [];
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const cx = Math.cos(ang) * 2.75;
      const cz = Math.sin(ang) * 2.75;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 3.0, 10), stoneMat);
      col.position.set(cx, 1.85, cz);
      col.castShadow = settings.enableShadows;
      pavilion.add(col);
      // Individual outer pillar colliders keep Beacon 6 at (0, 12) wide open
      pavilionColliders.push({ x: pavX + cx, z: pavZ + cz, radius: 0.28 });
    }
    const roofRing = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.2, 8, 24), bronzeMat);
    roofRing.rotation.x = Math.PI / 2;
    roofRing.position.y = 3.35;
    pavilion.add(roofRing);
    scene.add(pavilion);

    // Station 2 — Drifting sky clouds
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
          new THREE.DodecahedronGeometry(2.4 + ((i + p) % 3) * 0.65, 1),
          cloudMat
        );
        puff.scale.set(1.4, 0.65, 1.0);
        puff.position.set((p - 1) * 2.6, p === 1 ? 0.5 : 0, (p - 1) * 0.35);
        cg.add(puff);
      }
      cloudGroup.add(cg);
    }
    cloudGroup.scale.setScalar(0.001);
    scene.add(cloudGroup);

    // Station 3 — Biome-adapted Instanced Trees (Palm/Cypress in desert/Galilee, Lush Conifers elsewhere)
    const treeCount = isHighDetail ? 56 : 38;
    const trunkGeo = new THREE.CylinderGeometry(
      envProfile.isPalmOrCypress ? 0.11 : 0.16,
      envProfile.isPalmOrCypress ? 0.19 : 0.26,
      envProfile.isPalmOrCypress ? 3.1 : 2.2,
      isHighDetail ? 10 : 7
    );
    trunkGeo.translate(0, envProfile.isPalmOrCypress ? 1.55 : 1.1, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x614732, roughness: 0.92 });
    const canopyGeo = envProfile.isPalmOrCypress
      ? new THREE.DodecahedronGeometry(1.35, 1)
      : new THREE.ConeGeometry(1.45, 2.9, isHighDetail ? 10 : 7);
    if (envProfile.isPalmOrCypress) {
      canopyGeo.scale(1.25, 0.42, 1.25);
      canopyGeo.translate(0, 3.25, 0);
    } else {
      canopyGeo.translate(0, 2.9, 0);
    }
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85 });

    const trunksMesh = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
    const canopiesMesh = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCount);
    trunksMesh.castShadow = settings.enableShadows;
    canopiesMesh.castShadow = settings.enableShadows;
    const treePositions: { x: number; y: number; z: number; s: number; rot: number }[] = [];
    let seed = 1337 + sceneConfig.globalIndex * 31;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    const baseCanopyHsl = { h: 0.26, s: 0.36, l: 0.31 };
    if (!sceneConfig.isGenesis1) {
      terrainEndCol.getHSL(baseCanopyHsl);
      baseCanopyHsl.s = THREE.MathUtils.clamp(baseCanopyHsl.s * 1.05, 0.25, 0.55);
      baseCanopyHsl.l = THREE.MathUtils.clamp(baseCanopyHsl.l * 0.85, 0.22, 0.42);
    }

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
      const nearBeacon = sceneConfig.missions.some(
        (m) => Math.hypot(m.position.x - tx, m.position.z - tz) < 3.4
      );
      if (nearBeacon || Math.hypot(tx - pavX, tz - pavZ) < 5.2) continue;
      treePositions.push({
        x: tx,
        y: ty - 0.1,
        z: tz,
        s: 0.78 + rand() * 0.55,
        rot: rand() * Math.PI * 2,
      });
      const tint = new THREE.Color().setHSL(
        baseCanopyHsl.h + (rand() - 0.5) * 0.06,
        baseCanopyHsl.s,
        baseCanopyHsl.l + rand() * 0.12
      );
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

    // Solid trunk colliders for all placed trees (active once trees have grown)
    const treeColliders: StoryCollider[] = treePositions.map((t) => ({
      x: t.x,
      z: t.z,
      radius: 0.38 * t.s,
    }));

    // Optional custom tree.glb replacement (clones template across treePositions when provided)
    const customTreesGroup = new THREE.Group();
    customTreesGroup.visible = false;
    scene.add(customTreesGroup);
    const customTreeClones: { group: THREE.Object3D; baseScale: number }[] = [];

    // Extra lush wildflower / grass tufts on PC High for living meadow feel
    let grassTufts: THREE.InstancedMesh | null = null;
    if (isHighDetail && envProfile.biome !== 'desert_exodus' && envProfile.biome !== 'babel_plain') {
      const tuftCount = 120;
      const tuftGeo = new THREE.ConeGeometry(0.14, 0.42, 5);
      tuftGeo.translate(0, 0.21, 0);
      const tuftMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 });
      grassTufts = new THREE.InstancedMesh(tuftGeo, tuftMat, tuftCount);
      for (let i = 0; i < tuftCount; i++) {
        const ang = rand() * Math.PI * 2;
        const rad = 2.5 + rand() * 17.5;
        const gx = Math.cos(ang) * rad;
        const gz = Math.sin(ang) * rad;
        const gy = groundHeightAt(gx, gz);
        _dummy.position.set(gx, gy - 0.04, gz);
        _dummy.rotation.set(0, rand() * Math.PI, 0);
        _dummy.scale.set(0.8 + rand() * 0.6, 0.7 + rand() * 0.85, 0.8 + rand() * 0.6);
        _dummy.updateMatrix();
        grassTufts.setMatrixAt(i, _dummy.matrix);
        const col = new THREE.Color().setHSL(
          i % 7 === 0 ? 0.11 : 0.26 + (rand() - 0.5) * 0.05,
          i % 7 === 0 ? 0.72 : 0.42,
          i % 7 === 0 ? 0.68 : 0.38 + rand() * 0.12
        );
        grassTufts.setColorAt(i, col);
      }
      grassTufts.instanceMatrix.needsUpdate = true;
      if (grassTufts.instanceColor) grassTufts.instanceColor.needsUpdate = true;
      grassTufts.frustumCulled = false;
      scene.add(grassTufts);
    }

    // Scenic boulders grounded around the island
    const rockGeo = new THREE.DodecahedronGeometry(0.85, 0);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x77736a,
      roughness: 0.92,
      metalness: 0.04,
    });
    const rocksMesh = new THREE.InstancedMesh(rockGeo, rockMat, 24);
    const rockColliders: StoryCollider[] = [];
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 + rand() * 0.25;
      const rad = 14 + rand() * 7;
      const rx = Math.cos(ang) * rad;
      const rz = Math.sin(ang) * rad;
      const ry = groundHeightAt(rx, rz);
      const sx = 0.8 + rand() * 0.9;
      const sy = 0.5 + rand() * 0.6;
      const sz = 0.8 + rand() * 0.8;
      _dummy.position.set(rx, ry + 0.15, rz);
      _dummy.rotation.set(rand(), rand() * Math.PI, rand());
      _dummy.scale.set(sx, sy, sz);
      _dummy.updateMatrix();
      rocksMesh.setMatrixAt(i, _dummy.matrix);
      rockColliders.push({ x: rx, z: rz, radius: 0.72 * Math.max(sx, sz) });
    }
    rocksMesh.computeBoundingSphere();
    scene.add(rocksMesh);

    // Station 4 — Sun, Soft Sun Halo (PC High), Crescent Moon & Stars
    const sunDisc = new THREE.Mesh(
      new THREE.SphereGeometry(4.2, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xffe099 })
    );
    sunDisc.position.set(42, -10, -56);
    scene.add(sunDisc);

    const sunHaloTex = isHighDetail
      ? createRadialTexture('rgba(255,226,158,0.68)', 'rgba(255,190,105,0)')
      : null;
    const sunHaloSprite = sunHaloTex
      ? new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: sunHaloTex,
            transparent: true,
            opacity: 0.75,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
          })
        )
      : null;
    if (sunHaloSprite) {
      sunHaloSprite.scale.set(28, 28, 1);
      sunHaloSprite.position.copy(sunDisc.position);
      scene.add(sunHaloSprite);
    }

    const moonDisc = new THREE.Mesh(
      new THREE.SphereGeometry(2.3, 18, 14),
      new THREE.MeshStandardMaterial({
        color: 0xdfe6f2,
        emissive: 0x8ea4cc,
        emissiveIntensity: 0.6,
        roughness: 0.8,
      })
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
    const starsMat = new THREE.PointsMaterial({
      color: 0xf7e7be,
      size: 1.15,
      transparent: true,
      opacity: 0.0,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // Station 5 — Detailed Circling Seabirds & Doves (two-segment flapping wings)
    const birdsGroup = new THREE.Group();
    const birds: {
      group: THREE.Group;
      wingL: THREE.Group;
      wingR: THREE.Group;
      r: number;
      h: number;
      spd: number;
      ph: number;
    }[] = [];
    const birdCount = isHighDetail ? 12 : 8;
    for (let i = 0; i < birdCount; i++) {
      const b = buildDetailedBird(isHighDetail);
      birdsGroup.add(b.group);
      birds.push({
        ...b,
        r: 9.5 + i * 1.65,
        h: 9.5 + (i % 3) * 2.2,
        spd: 0.35 + (i % 3) * 0.08,
        ph: i * 0.9,
      });
    }
    const isGen1 = sceneConfig.bookId === 'genesis' && sceneConfig.chapter === 1;
    const isGen2 = sceneConfig.bookId === 'genesis' && sceneConfig.chapter === 2;
    const isBeforeArk =
      sceneConfig.bookId === 'genesis' && sceneConfig.chapter >= 2 && sceneConfig.chapter <= 5;

    const computeReveal = (unlockedList: number[]): LivingWorldReveal => {
      if (isGen1) {
        const d1 = unlockedList.includes(1);
        const d3 = unlockedList.includes(3);
        const d5 = unlockedList.includes(5);
        const d6 = unlockedList.includes(6);
        return {
          waterReady: d1,
          springReady: d3,
          seaReady: d5,
          animalsReady: d6,
          humansReady: d6,
          companionsReady: d6,
          altarReady: d6,
          boatReady: false,
        };
      }
      if (isGen2) {
        return {
          waterReady: true,
          springReady: unlockedList.includes(4),
          seaReady: true,
          animalsReady: true,
          humansReady: unlockedList.includes(3),
          companionsReady: unlockedList.includes(6),
          altarReady: unlockedList.includes(1),
          boatReady: false,
        };
      }
      return {
        waterReady: true,
        springReady: true,
        seaReady: true,
        animalsReady: true,
        humansReady: true,
        companionsReady: true,
        altarReady: true,
        boatReady: !isBeforeArk,
      };
    };

    birdsGroup.visible = !isGen1;
    scene.add(birdsGroup);

    // Living world: reveals sculpted water foam, spring, sea creatures, land animals, humans, altar & boat
    const livingWorld = createLivingWorld(waterMat, {
      bookName: sceneConfig.bookName,
      chapter: sceneConfig.chapter,
      primaryHex: sceneConfig.themeColors.primary,
      accentHex: sceneConfig.themeColors.accent,
      groundHex: sceneConfig.terrainEndHex,
      enableShadows: settings.enableShadows,
      isMobileLite: graphicsQuality === 'mobile-lite',
      maxAnisotropy: maxAniso,
      envProfile,
      initialReveal: computeReveal([]),
      groundHeightAt,
    });
    livingWorldRef.current = livingWorld;
    scene.add(livingWorld.root);

    // 6 Chapter Story Beacons with glowing rising particle halos + optional beacon.glb swap
    const beacons: {
      mission: CreationMission;
      group: THREE.Group;
      crystal: THREE.Mesh;
      ring: THREE.Mesh;
      glowMesh: THREE.Mesh;
      particles: THREE.Points;
      particlePhases: Float32Array;
      particleRadii: Float32Array;
      glbCtrl?: SkinnedActorController | null;
    }[] = [];

    const glowTex = createRadialTexture('rgba(244,200,104,0.8)', 'rgba(244,200,104,0)');
    const particleTex = createRadialTexture('rgba(255,244,206,0.95)', 'rgba(255,210,120,0)');
    const beaconParticleCount = isHighDetail ? 26 : 12;

    sceneConfig.missions.forEach((mission, mIdx) => {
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
      plinth.castShadow = settings.enableShadows;
      plinth.receiveShadow = settings.enableShadows;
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
      crystal.castShadow = settings.enableShadows;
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

      // Rising glowing particle halo orbiting the active beacon
      const pPos = new Float32Array(beaconParticleCount * 3);
      const pPhases = new Float32Array(beaconParticleCount);
      const pRadii = new Float32Array(beaconParticleCount);
      for (let pi = 0; pi < beaconParticleCount; pi++) {
        pPhases[pi] = ((pi + mIdx * 0.37) / beaconParticleCount) * Math.PI * 2;
        pRadii[pi] = 0.62 + ((pi * 37) % 100) / 145;
        pPos[pi * 3] = Math.cos(pPhases[pi]) * pRadii[pi];
        pPos[pi * 3 + 1] = 0.7 + ((pi / beaconParticleCount) * 2.4);
        pPos[pi * 3 + 2] = Math.sin(pPhases[pi]) * pRadii[pi];
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        map: particleTex,
        color: mission.colorHex,
        size: isHighDetail ? 0.32 : 0.28,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const particles = new THREE.Points(pGeo, pMat);
      particles.frustumCulled = false;
      g.add(particles);

      scene.add(g);
      beacons.push({
        mission,
        group: g,
        crystal,
        ring,
        glowMesh,
        particles,
        particlePhases: pPhases,
        particleRadii: pRadii,
      });
    });

    // Hidden 3D Collectible Relic tucked in a scenic spot away from beacons & landmarks
    let relicX = Math.cos(chapterCollectible.angleSeed) * chapterCollectible.radiusSeed;
    let relicZ = Math.sin(chapterCollectible.angleSeed) * chapterCollectible.radiusSeed;
    for (let attempt = 0; attempt < 16; attempt++) {
      const ang = chapterCollectible.angleSeed + attempt * 0.41;
      const rad = 11.5 + (attempt % 4) * 1.65;
      const cx = Math.cos(ang) * rad;
      const cz = Math.sin(ang) * rad;
      const cy = groundHeightAt(cx, cz);
      const nearBeacon = sceneConfig.missions.some(
        (m) => Math.hypot(m.position.x - cx, m.position.z - cz) < 3.5
      );
      const nearPavilion = Math.hypot(cx - pavX, cz - pavZ) < 4.8;
      if (cy >= phys.waterLevel + 0.35 && !nearBeacon && !nearPavilion) {
        relicX = cx;
        relicZ = cz;
        break;
      }
    }
    const relicObj = buildHiddenRelicMesh(
      chapterCollectible.relicType,
      chapterCollectible.colorHex,
      relicCollectedRef.current,
      isHighDetail,
      settings.enableShadows
    );
    relicObj.group.position.set(relicX, groundHeightAt(relicX, relicZ), relicZ);
    scene.add(relicObj.group);
    let relicCollectedLocal = relicCollectedRef.current;

    const triggerCollectRelic = () => {
      if (relicCollectedLocal) return;
      relicCollectedLocal = true;
      relicCollectedRef.current = true;
      setLocalRelicFound(true);
      relicObj.setCollectedVisual(true);
      soundEngine.playDayUnlocked(6);
      celebratePulseRef.current = Math.max(celebratePulseRef.current, 0.8);
      onCollectRelicRef.current?.(chapterCollectible.relicType, chapterCollectible.name);
    };

    // Player movement, velocity damping, jump & camera orbit state
    const keys = new Set<string>();
    const playerPos = {
      x: startX,
      y: groundHeightAt(startX, startZ),
      z: startZ,
      vy: 0,
      yaw: Math.PI,
    };
    let playerVelX = 0;
    let playerVelZ = 0;
    let isGrounded = true;
    let walkPhase = 0;
    let camYaw = 0;
    let camPitch = 0.36;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let day3Growth = isGen1 ? 0.001 : 1.0;
    let day2Growth = isGen1 ? 0.001 : 1.0;
    let birdsGrowth = isGen1 ? 0.001 : 1.0;
    let terrainGreenMix = isGen1 ? 0.0 : 0.99;
    let playerGlbCtrl: SkinnedActorController | null = null;

    if (!isGen1) {
      cloudGroup.scale.setScalar(1);
      sunDisc.position.y = 32;
      if (sunHaloSprite) sunHaloSprite.position.y = 32;
      moonDisc.position.y = 26;
      starsMat.opacity = 0.72;
      const colAttr = terrainGeo.attributes.color as THREE.BufferAttribute;
      for (let i = 0; i < colAttr.count; i++) {
        writeBlendedTerrainColor(i, _colorA);
        colAttr.setXYZ(i, _colorA.r, _colorA.g, _colorA.b);
      }
      colAttr.needsUpdate = true;
    }
    let currentNearby: number | null = null;
    let currentNearbyInterId: string | null = null;

    // Static solid obstacles (rocks, pavilion columns, story landmarks, book NPCs; trees added when grown)
    const permanentStaticColliders: StoryCollider[] = [
      ...storyLandmarks.colliders,
      ...rockColliders,
      ...pavilionColliders,
      ...bookNpcColliders,
    ];

    const onKeyDown = (e: KeyboardEvent) => {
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

    let dragStartX = 0;
    let dragStartY = 0;
    let dragMoved = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (e.target !== renderer.domElement) return;
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMoved = 0;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      dragMoved += Math.hypot(dx, dy);
      camYaw -= dx * 0.006;
      camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.0045, 0.14, 0.85);
    };
    const onPointerUp = (e: PointerEvent) => {
      const wasClick = isDragging && dragMoved < 8 && !modalOpenRef.current;
      isDragging = false;
      if (!wasClick || e.target !== renderer.domElement) return;

      // Direct click/tap raycast onto 3D beacons, humans, animals & story objects
      const rect = renderer.domElement.getBoundingClientRect();
      _ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_ndc, camera);

      const beaconGroups = beacons.map((b) => b.group);
      const bHits = _raycaster.intersectObjects(beaconGroups, true);
      if (bHits.length > 0) {
        let obj: THREE.Object3D | null = bHits[0].object;
        while (obj) {
          const hitBeacon = beacons.find((b) => b.group === obj);
          if (hitBeacon) {
            walkToBeacon(hitBeacon.mission.day);
            return;
          }
          obj = obj.parent;
        }
      }

      // Check direct click/tap on the hidden collectible relic
      if (!relicCollectedLocal) {
        const rHits = _raycaster.intersectObject(relicObj.group, true);
        if (rHits.length > 0) {
          const distToRelic = Math.hypot(playerPos.x - relicX, playerPos.z - relicZ);
          if (distToRelic < 8.5) {
            triggerCollectRelic();
            return;
          }
        }
      }

      const actorRoots = livingWorld.raycastTargets.map((t) => t.object);
      const aHits = _raycaster.intersectObjects(actorRoots, true);
      if (aHits.length > 0) {
        let obj: THREE.Object3D | null = aHits[0].object;
        while (obj) {
          const match = livingWorld.raycastTargets.find((t) => t.object === obj);
          if (match) {
            const triggered = livingWorld.triggerInteraction(match.id);
            if (triggered) showWorldGreeting(triggered);
            return;
          }
          obj = obj.parent;
        }
      }
      void dragStartX;
      void dragStartY;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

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

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    // Optional custom .glb assets from /public/models/ (silently falls back to procedural meshes if absent)
    void ModelLoader.instantiateActor('player', {
      targetHeight: 1.92,
      castShadow: settings.enableShadows,
      receiveShadow: settings.enableShadows,
      initialState: 'idle',
    }).then((ctrl) => {
      if (!ctrl) return;
      if (disposed) {
        ctrl.dispose();
        return;
      }
      traveler.group.children.forEach((child) => {
        child.visible = false;
      });
      traveler.group.add(ctrl.root);
      playerGlbCtrl = ctrl;
      glbControllers.push(ctrl);
    });

    beacons.forEach((b) => {
      void ModelLoader.instantiateActor('beacon', {
        targetHeight: 2.25,
        castShadow: settings.enableShadows,
        receiveShadow: settings.enableShadows,
        initialState: 'idle',
      }).then((ctrl) => {
        if (!ctrl) return;
        if (disposed) {
          ctrl.dispose();
          return;
        }
        b.group.children.forEach((child) => {
          if (child !== b.particles && child !== b.glowMesh) {
            child.visible = false;
          }
        });
        b.group.add(ctrl.root);
        b.glbCtrl = ctrl;
        glbControllers.push(ctrl);
      });
    });

    void ModelLoader.loadTemplate('tree').then((tpl) => {
      if (!tpl || disposed) return;
      const scaleFactor = 3.8 / tpl.height;
      treePositions.forEach((t) => {
        const cloned = tpl.scene.clone(true);
        cloned.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = settings.enableShadows;
            mesh.receiveShadow = settings.enableShadows;
          }
        });
        const holder = new THREE.Group();
        cloned.scale.setScalar(scaleFactor);
        const box = new THREE.Box3().setFromObject(cloned);
        cloned.position.y -= box.min.y;
        holder.add(cloned);
        holder.position.set(t.x, t.y, t.z);
        holder.rotation.y = t.rot;
        holder.scale.setScalar(t.s * day3Growth);
        customTreesGroup.add(holder);
        customTreeClones.push({ group: holder, baseScale: t.s });
      });
      trunksMesh.visible = false;
      canopiesMesh.visible = false;
      customTreesGroup.visible = true;
    });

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

      // Compute manual movement input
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

      const manualLen = Math.hypot(moveX, moveZ);
      let worldVx = 0;
      let worldVz = 0;

      if (manualLen > 0.05) {
        // Player took direct control — cancel auto-walk smoothly
        autoWalkTargetRef.current = null;
        if (manualLen > 1) {
          moveX /= manualLen;
          moveZ /= manualLen;
        }
        const speed = phys.walkSpeed;
        const sinY = Math.sin(camYaw);
        const cosY = Math.cos(camYaw);
        worldVx = (moveX * cosY + moveZ * sinY) * speed;
        worldVz = (-moveX * sinY + moveZ * cosY) * speed;
      } else if (autoWalkTargetRef.current && !modalOpenRef.current) {
        // Smooth auto-walk to the highlighted sign & wonder beacon
        const tgt = autoWalkTargetRef.current;
        const dx = tgt.x - playerPos.x;
        const dz = tgt.z - playerPos.z;
        const dist = Math.hypot(dx, dz);
        if (dist > 0.85) {
          const walkSpeed = Math.min(8.2, Math.max(4.4, dist * 1.15));
          worldVx = (dx / dist) * walkSpeed;
          worldVz = (dz / dist) * walkSpeed;
        } else {
          // Arrived at beacon: trigger open animation, show milestone & start male narration
          const arrivedDay = tgt.day;
          autoWalkTargetRef.current = null;
          openMissionBeacon(arrivedDay);
        }
      }

      // Smooth damped acceleration & deceleration, slope drag & wading resistance
      const liveWaterY =
        phys.waterLevel + Math.sin(elapsed * phys.waveSpeed) * phys.waveAmplitude;
      const curRawY = groundHeightAt(playerPos.x, playerPos.z);
      const isWading = curRawY < liveWaterY + 0.08;
      const desiredLen = Math.hypot(worldVx, worldVz);
      const terrainGrad =
        desiredLen > 0.05
          ? (groundHeightAt(playerPos.x + worldVx * 0.06, playerPos.z + worldVz * 0.06) - curRawY) *
            2.5
          : 0;
      const slopeFactor = THREE.MathUtils.clamp(1 - Math.max(0, terrainGrad) * 0.14, 0.72, 1.0);
      const moveFactor = phys.groundDrag * slopeFactor * (isWading ? 0.76 : 1.0);

      const targetVx = worldVx * moveFactor;
      const targetVz = worldVz * moveFactor;
      const dampRate = desiredLen > 0.05 ? (isWading ? 8.5 : 12.5) : isWading ? 10 : 14;
      playerVelX = THREE.MathUtils.damp(playerVelX, targetVx, dampRate, dt);
      playerVelZ = THREE.MathUtils.damp(playerVelZ, targetVz, dampRate, dt);

      let nextX = playerPos.x + playerVelX * dt;
      let nextZ = playerPos.z + playerVelZ * dt;

      // 2-pass solid circle collision + velocity sliding around trees, rocks, pavilion pillars & landmarks
      const resolveSolid = (col: StoryCollider, hard: boolean) => {
        const cdx = nextX - col.x;
        const cdz = nextZ - col.z;
        const cDist = Math.hypot(cdx, cdz);
        const minDist = col.radius + 0.42;
        if (cDist > 0.0001 && cDist < minDist) {
          const nx = cdx / cDist;
          const nz = cdz / cDist;
          const push = (minDist - cDist) * (hard ? 1.0 : 0.65);
          nextX += nx * push;
          nextZ += nz * push;
          if (hard) {
            const vn = playerVelX * nx + playerVelZ * nz;
            if (vn < 0) {
              playerVelX -= vn * nx;
              playerVelZ -= vn * nz;
            }
          }
        }
      };

      const dynColliders = livingWorld.getDynamicColliders();
      const treesActive = day3Growth > 0.35;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < permanentStaticColliders.length; i++) {
          resolveSolid(permanentStaticColliders[i], true);
        }
        if (treesActive) {
          for (let i = 0; i < treeColliders.length; i++) {
            resolveSolid(treeColliders[i], true);
          }
        }
        for (let i = 0; i < dynColliders.length; i++) {
          resolveSolid(dynColliders[i], false);
        }
      }

      const radial = Math.hypot(nextX, nextZ);
      if (radial < 22.5) {
        playerPos.x = nextX;
        playerPos.z = nextZ;
      } else {
        const clampScale = 22.5 / radial;
        playerPos.x = nextX * clampScale;
        playerPos.z = nextZ * clampScale;
      }

      // Grounding, crisp downhill terrain height-snapping, wading buoyancy & jump physics
      const rawGroundY = groundHeightAt(playerPos.x, playerPos.z);
      const groundY = Math.max(liveWaterY - 0.08, rawGroundY);
      if (jumpTriggerRef.current && isGrounded) {
        playerPos.vy = phys.jumpVelocity;
        isGrounded = false;
        soundEngine.playJump();
      }
      jumpTriggerRef.current = false;

      if (isGrounded && playerPos.vy <= 0 && playerPos.y >= groundY && playerPos.y - groundY < 0.72) {
        // Snap smoothly down hills so character feet never hover on slopes
        playerPos.y = groundY;
        playerPos.vy = 0;
      } else {
        playerPos.vy -= phys.gravity * dt;
        playerPos.y += playerPos.vy * dt;
        if (playerPos.y <= groundY) {
          playerPos.y = groundY;
          playerPos.vy = 0;
          isGrounded = true;
        }
      }

      // Avatar rotation toward velocity direction, walk cycle, breathing & optional GLB skeletal mixer
      const moveMag = Math.hypot(playerVelX, playerVelZ);
      if (moveMag > 0.22) {
        const targetYaw = Math.atan2(playerVelX, playerVelZ);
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
      const isPlayerMoving = moveMag > 0.28;
      const isPlayerWaving = celebratePulseRef.current > 0.05;
      if (playerGlbCtrl) {
        playerGlbCtrl.setState(isPlayerMoving ? 'walk' : isPlayerWaving ? 'wave' : 'idle');
        playerGlbCtrl.update(dt);
      } else {
        traveler.update(dt, isPlayerMoving, isPlayerWaving);
      }

      // Animate book-specific NPC companions: turn smoothly toward player and wave when nearby
      let nearestBookNpc: (typeof bookNpcs)[number] | null = null;
      let nearestBookNpcDist = 3.6;
      for (let i = 0; i < bookNpcs.length; i++) {
        const npc = bookNpcs[i];
        const distNpc = Math.hypot(playerPos.x - npc.x, playerPos.z - npc.z);
        const isWavingNpc = distNpc < 5.2;
        if (distNpc < nearestBookNpcDist) {
          nearestBookNpcDist = distNpc;
          nearestBookNpc = npc;
        }
        const desiredYaw = isWavingNpc
          ? Math.atan2(playerPos.x - npc.x, playerPos.z - npc.z)
          : npc.baseYaw;
        let yawDiff = desiredYaw - npc.character.group.rotation.y;
        while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
        while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
        npc.character.group.rotation.y += yawDiff * Math.min(1, dt * 4.5);
        npc.character.update(dt, false, isWavingNpc);
      }

      // Footstep dust puffs & shoreline wade ripple ring
      if (isGrounded && moveMag > 1.2 && Math.sin(walkPhase * 2) > 0.92) {
        const pArr = puffGeo.attributes.position as THREE.BufferAttribute;
        pArr.setXYZ(
          nextPuff,
          playerPos.x + (Math.random() - 0.5) * 0.35,
          playerPos.y + 0.08,
          playerPos.z + (Math.random() - 0.5) * 0.35
        );
        puffLife[nextPuff] = 1.0;
        nextPuff = (nextPuff + 1) % puffCount;
        pArr.needsUpdate = true;
      }
      {
        const pArr = puffGeo.attributes.position as THREE.BufferAttribute;
        let dirty = false;
        for (let i = 0; i < puffCount; i++) {
          if (puffLife[i] > 0) {
            puffLife[i] -= dt * 1.4;
            pArr.setY(i, pArr.getY(i) + dt * 0.55);
            if (puffLife[i] <= 0) pArr.setY(i, -20);
            dirty = true;
          }
        }
        if (dirty) pArr.needsUpdate = true;
      }

      wadeRing.position.set(playerPos.x, liveWaterY + 0.06, playerPos.z);
      const wMat = wadeRing.material as THREE.MeshBasicMaterial;
      if (isWading && moveMag > 0.25) {
        const wp = (elapsed * 1.8) % 1;
        wadeRing.scale.setScalar(0.65 + wp * 1.75);
        wMat.opacity = (1 - wp) * 0.62;
      } else {
        wMat.opacity = THREE.MathUtils.damp(wMat.opacity, 0, 5, dt);
      }

      playerShadow.position.set(playerPos.x, groundY + 0.04, playerPos.z);
      const shadowScale = THREE.MathUtils.clamp(1 - (playerPos.y - groundY) * 0.18, 0.45, 1.0);
      playerShadow.scale.setScalar(shadowScale);

      const envDay1 = !isGen1 || hasDay1;
      const envDay2 = !isGen1 || hasDay2;
      const envDay3 = !isGen1 || hasDay3;
      const envDay4 = !isGen1 || hasDay4;
      const envDay5 = !isGen1 || hasDay5;

      // Smooth sky & lighting progression (void until Day 1 in Genesis 1)
      const targetSky = envDay4 ? skyDay4 : envDay2 ? skyDay2 : envDay1 ? skyDay1 : skyVoid;
      (scene.background as THREE.Color).lerp(targetSky, dt * 1.1);
      (scene.fog as THREE.FogExp2).color.copy(scene.background as THREE.Color);
      (scene.fog as THREE.FogExp2).density = THREE.MathUtils.damp(
        (scene.fog as THREE.FogExp2).density,
        envDay2 ? 0.0085 : envDay1 ? 0.011 : 0.017,
        2.0,
        dt
      );
      sunLight.intensity = THREE.MathUtils.damp(
        sunLight.intensity,
        envDay4 ? 2.45 : envDay1 ? 1.85 : 0.9,
        1.8,
        dt
      );
      hemiLight.intensity = THREE.MathUtils.damp(
        hemiLight.intensity,
        envDay2 ? 1.05 : envDay1 ? 0.85 : 0.62,
        1.8,
        dt
      );

      // Water dynamic height, live vertex wave ripples (PC High) & color progression
      waterMesh.position.y = liveWaterY;
      if (isHighDetail) {
        const waveAmp = Math.max(0.08, phys.waveAmplitude * 1.65);
        const wSpd = Math.max(0.85, phys.waveSpeed * 1.1);
        for (let i = 0; i < waterPosAttr.count; i++) {
          const wx = waterPosAttr.getX(i);
          const wz = waterPosAttr.getZ(i);
          const h =
            Math.sin(wx * 0.11 + elapsed * wSpd) * Math.cos(wz * 0.09 + elapsed * wSpd * 0.82) * waveAmp +
            Math.sin((wx - wz) * 0.07 - elapsed * wSpd * 0.65) * waveAmp * 0.45;
          waterPosAttr.setY(i, h);
        }
        waterPosAttr.needsUpdate = true;
      }
      _colorA.copy(envDay1 ? waterEndCol : waterStartCol);
      waterMat.color.lerp(_colorA, dt * 1.2);

      // Update storyline weather particles & landmarks
      if (weatherSystem) weatherSystem.update(elapsed, dt);
      storyLandmarks.update(elapsed, dt, unlocked.length);

      // Day 2 clouds & wind-driven drift
      day2Growth = THREE.MathUtils.damp(day2Growth, envDay2 ? 1 : 0.001, 1.8, dt);
      cloudGroup.scale.setScalar(day2Growth);
      cloudGroup.rotation.y += dt * 0.02 * phys.windStrength;

      // Day 3 trees (instanced fallback or custom tree.glb clones) & flourishing blended terrain
      day3Growth = THREE.MathUtils.damp(day3Growth, envDay3 ? 1 : 0.001, 2.2, dt);
      if (customTreeClones.length > 0) {
        for (let i = 0; i < customTreeClones.length; i++) {
          customTreeClones[i].group.scale.setScalar(customTreeClones[i].baseScale * day3Growth);
        }
      } else {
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
      }

      if (envDay3 && terrainGreenMix < 0.995) {
        terrainGreenMix = Math.min(1, terrainGreenMix + dt * 0.9);
        const colAttr = terrainGeo.attributes.color as THREE.BufferAttribute;
        for (let i = 0; i < colAttr.count; i++) {
          writeBlendedTerrainColor(i, _colorA);
          _colorB.copy(terrainStartCol).lerp(_colorA, terrainGreenMix);
          colAttr.setXYZ(i, _colorB.r, _colorB.g, _colorB.b);
        }
        colAttr.needsUpdate = true;
      }

      // Day 4 sun, soft halo billboard, moon & stars
      sunDisc.position.y = THREE.MathUtils.damp(sunDisc.position.y, envDay4 ? 32 : -10, 1.4, dt);
      if (sunHaloSprite) {
        sunHaloSprite.position.y = sunDisc.position.y;
        (sunHaloSprite.material as THREE.SpriteMaterial).opacity = THREE.MathUtils.damp(
          (sunHaloSprite.material as THREE.SpriteMaterial).opacity,
          envDay4 ? 0.72 : 0.0,
          1.4,
          dt
        );
      }
      moonDisc.position.y = THREE.MathUtils.damp(moonDisc.position.y, envDay4 ? 26 : -10, 1.4, dt);
      starsMat.opacity = THREE.MathUtils.damp(starsMat.opacity, envDay4 ? 0.72 : 0.0, 1.6, dt);

      // Day 5 circling seabirds & doves (appear strictly after Day 5 in Genesis 1)
      birdsGrowth = THREE.MathUtils.damp(birdsGrowth, envDay5 ? 1 : 0.001, 2.2, dt);
      birdsGroup.visible = birdsGrowth > 0.02;
      if (birdsGroup.visible) {
        birdsGroup.scale.setScalar(birdsGrowth);
        const birdSpeedBoost = hasDay5 ? 1.25 : 0.95;
        birds.forEach((b) => {
          const a = elapsed * b.spd * birdSpeedBoost + b.ph;
          b.group.position.set(
            Math.cos(a) * b.r,
            b.h + Math.sin(elapsed * 2 + b.ph) * 0.5,
            Math.sin(a) * b.r
          );
          b.group.rotation.y = -a;
          const flap = Math.sin(elapsed * 7.5 + b.ph) * 0.45;
          b.wingL.rotation.z = flap;
          b.wingR.rotation.z = -flap;
        });
      }

      // Decay celebration & beacon open animation pulses
      if (beaconOpenAnimRef.current > 0) {
        beaconOpenAnimRef.current = Math.max(0, beaconOpenAnimRef.current - dt * 1.15);
      }
      if (celebratePulseRef.current > 0) {
        celebratePulseRef.current = Math.max(0, celebratePulseRef.current - dt * 0.45);
      }
      const openPulse = beaconOpenAnimRef.current;

      // Update animated sea creatures, land animals, humans, boat, spring & altar according to creation order
      const livingResult = livingWorld.update({
        elapsed,
        dt,
        playerX: playerPos.x,
        playerZ: playerPos.z,
        unlockedCount: unlocked.length,
        celebratePulse: celebratePulseRef.current,
        waterLevel: liveWaterY,
        waveAmplitude: phys.waveAmplitude,
        waveSpeed: phys.waveSpeed,
        reveal: computeReveal(unlocked),
        groundHeightAt,
      });

      // Animate the 6 sign-and-wonder beacons & detect proximity
      let foundNearby: number | null = null;
      const targetDay = activeBeaconRef.current;
      beacons.forEach((b) => {
        b.group.visible = true;
        b.group.position.set(
          b.mission.position.x,
          groundHeightAt(b.mission.position.x, b.mission.position.z),
          b.mission.position.z
        );
        const isDone = unlocked.includes(b.mission.day);
        const isTarget = b.mission.day === targetDay;
        const pulse = beaconOpenDayRef.current === b.mission.day ? openPulse : 0;

        b.ring.scale.setScalar((isTarget ? 1.18 : 1) + pulse * 0.9);
        b.crystal.rotation.y += dt * ((isDone ? 0.6 : isTarget ? 2.0 : 1.2) + pulse * 8.5);
        b.crystal.position.y =
          1.65 +
          Math.sin(elapsed * (isTarget ? 2.9 : 2.3) + b.mission.day) * 0.16 +
          pulse * 1.1;
        (b.crystal.material as THREE.MeshStandardMaterial).emissiveIntensity =
          (isDone ? 0.35 : isTarget ? 1.65 : 0.95) + pulse * 1.7;
        (b.glowMesh.material as THREE.MeshBasicMaterial).opacity = Math.min(
          1,
          (isDone ? 0.18 : isTarget ? 0.72 + Math.sin(elapsed * 3.4) * 0.16 : 0.42) + pulse * 0.35
        );

        // Rising golden particle swirl around active verse beacons
        const bpArr = b.particles.geometry.attributes.position as THREE.BufferAttribute;
        const speedMul = isTarget ? 1.55 : isDone ? 0.55 : 0.95;
        const spreadMul = 1 + pulse * 1.15;
        for (let pi = 0; pi < bpArr.count; pi++) {
          const ang = b.particlePhases[pi] + elapsed * speedMul * (0.9 + (pi % 3) * 0.25);
          const rad = b.particleRadii[pi] * spreadMul;
          const rise = ((elapsed * 0.85 * speedMul + pi / bpArr.count) % 1) * (2.8 + pulse * 1.8);
          bpArr.setXYZ(pi, Math.cos(ang) * rad, 0.55 + rise, Math.sin(ang) * rad);
        }
        bpArr.needsUpdate = true;
        (b.particles.material as THREE.PointsMaterial).opacity = Math.min(
          1,
          (isDone ? 0.25 : isTarget ? 0.95 : 0.55) + pulse * 0.35
        );

        if (b.glbCtrl) {
          b.glbCtrl.setState(isDone || pulse > 0.2 ? 'open' : 'idle');
          b.glbCtrl.update(dt);
        }

        const d = Math.hypot(
          playerPos.x - b.mission.position.x,
          playerPos.z - b.mission.position.z
        );
        if (!isDone && d < 3.4) {
          foundNearby = b.mission.day;
        }
      });

      // Animate hidden 3D collectible relic & trigger collection on approach
      relicObj.relicPivot.rotation.y += dt * (relicCollectedLocal ? 0.45 : 1.65);
      relicObj.relicPivot.position.y = 0.88 + Math.sin(elapsed * 2.6) * 0.12;
      if (!relicCollectedLocal) {
        relicObj.haloRing.scale.setScalar(1 + Math.sin(elapsed * 3.2) * 0.1);
        relicObj.sparkles.rotation.y += dt * 0.8;
        const distRelic = Math.hypot(playerPos.x - relicX, playerPos.z - relicZ);
        if (distRelic < 2.25) {
          triggerCollectRelic();
        }
      }

      if (foundNearby !== currentNearby) {
        currentNearby = foundNearby;
        setNearbyDay(foundNearby);
      }

      const npcInteraction: WorldInteraction | null = nearestBookNpc
        ? {
            id: nearestBookNpc.id,
            kind: 'human',
            name: nearestBookNpc.character.label,
            actionLabel: 'Speak with',
            message: nearestBookNpc.greeting,
            position: { x: nearestBookNpc.x, z: nearestBookNpc.z },
          }
        : null;
      const foundInter =
        foundNearby === null ? npcInteraction ?? livingResult.nearbyInteraction : null;
      const foundInterId = foundInter?.id ?? null;
      if (foundInterId !== currentNearbyInterId) {
        currentNearbyInterId = foundInterId;
        setNearbyInteraction(foundInter);
      }

      if (interactTriggerRef.current) {
        interactTriggerRef.current = false;
        if (foundNearby !== null) {
          openMissionBeacon(foundNearby);
        } else if (npcInteraction !== null && foundInter?.id === npcInteraction.id) {
          celebratePulseRef.current = 1.25;
          showWorldGreeting(npcInteraction);
          void narratorVoice.speak(npcInteraction.message, `npc_${npcInteraction.id}`);
        } else if (foundInter !== null) {
          const triggered = livingWorld.triggerInteraction(foundInter.id);
          if (triggered) {
            showWorldGreeting(triggered);
          }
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
      `chapter_${bookId}_${chapter}`,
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
        window.removeEventListener('pointercancel', onPointerUp);
        window.removeEventListener('resize', onResize);
        renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
        renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
        livingWorld.dispose();
        traveler.dispose();
        bookNpcs.forEach((npc) => npc.character.dispose());
        glbControllers.forEach((ctrl) => ctrl.dispose());
        glbControllers.length = 0;
        terrainTexSet.dispose();
        shadowTex.dispose();
        glowTex.dispose();
        particleTex.dispose();
        if (sunHaloTex) sunHaloTex.dispose();
        void grassTufts;
      }
    );

    tick();

    return () => {
      managedHandle.dispose();
    };
  }, [bookId, chapter, graphicsQuality, sceneConfig, envProfile]);

  // Android virtual thumbstick handlers
  const handleStickDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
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
    updateStick(e.clientX, e.clientY);
  };

  const handleStickUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (joystickOriginRef.current?.id === e.pointerId) {
      joystickOriginRef.current = null;
      joystickRef.current = { x: 0, y: 0 };
      setJoystickKnob({ x: 0, y: 0 });
    }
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

  const activeScriptureEntry: CustomChapterText | undefined =
    savedChapterText ??
    (loadedScripture
      ? {
          text: loadedScripture.text,
          label: loadedScripture.label,
          updatedAt: '',
        }
      : undefined);

  const verbLabel = sceneConfig.isGenesis1 ? 'Witness' : 'Explore';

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
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-2 p-3 sm:p-4">
        <div className="pointer-events-auto flex items-center gap-2 rounded-lg border border-[#f5f0e6]/15 bg-[#0e1117]/88 px-3 py-2">
          <button
            type="button"
            onClick={() => {
              narratorVoice.stop();
              onExit();
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#f5f0e6] hover:text-[#d4a853] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="whitespace-nowrap">Exit</span>
          </button>
          <span className="text-[#f5f0e6]/20" aria-hidden="true">
            |
          </span>
          <div className="min-w-0">
            <p className="font-display truncate text-xs font-semibold text-[#f5f0e6] sm:text-sm">
              {sceneConfig.title}
            </p>
            <p className="text-[11px] text-[#d4a853] tabular-nums">
              {completedCount} / {totalObjectives} {sceneConfig.stationNoun}s · {envProfile.biomeLabel} ·{' '}
              <span className={localRelicFound ? 'text-[#8cb373]' : 'text-[#e8c36c]'}>
                {localRelicFound ? 'Relic Found' : 'Relic Hidden'}
              </span>
            </p>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5 rounded-lg border border-[#f5f0e6]/15 bg-[#0e1117]/88 p-1.5">
          <button
            type="button"
            onClick={() => setShowChapterReader(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-medium text-[#f5f0e6] hover:bg-[#1c2230]"
            title={`Read ${sceneConfig.title}`}
          >
            <BookOpen className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
            <span className="hidden sm:inline">Text</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onToggleGraphicsQuality(
                graphicsQuality === 'mobile-lite' ? 'pc-high' : 'mobile-lite'
              )
            }
            className="inline-flex cursor-pointer items-center rounded px-2 py-1.5 text-[11px] font-medium text-[#d9d2c4] hover:bg-[#1c2230]"
            title="Switch Graphics Quality (Mobile Lite / PC High)"
          >
            {graphicsQuality === 'mobile-lite' ? 'Lite' : 'PC High'}
          </button>
          <button
            type="button"
            onClick={() => onToggleControlMode(controlMode === 'pc' ? 'android' : 'pc')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded px-2 py-1.5 text-xs font-medium text-[#f5f0e6] hover:bg-[#1c2230]"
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
            onClick={() => narratorVoice.toggleGender()}
            className="inline-flex cursor-pointer items-center gap-1 rounded px-2 py-1.5 text-[11px] font-medium text-[#f5f0e6] hover:bg-[#1c2230]"
            title={`Narrator Voice: ${voiceGender === 'male' ? 'Male' : 'Female'} (click to switch)`}
            aria-label={`Switch narrator voice, currently ${voiceGender}`}
          >
            <span className="text-[#d4a853]">{voiceGender === 'male' ? 'Male' : 'Female'}</span>
            <span className="hidden text-[#b5ae9e] sm:inline">Voice</span>
          </button>
          <SoundscapeHudButton />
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

      {/* Contextual Interact Prompt (Beacons, Humans, Animals, Sea & World Objects) */}
      {(nearbyDay !== null || nearbyInteraction !== null) && !activeMissionModal && (
        <div className="pointer-events-none absolute inset-x-0 bottom-28 z-20 flex justify-center sm:bottom-32">
          <button
            type="button"
            onClick={() => {
              if (nearbyDay !== null) {
                openMissionBeacon(nearbyDay);
              } else if (nearbyInteraction !== null) {
                if (bookCharConfigIdsRef.current.has(nearbyInteraction.id)) {
                  celebratePulseRef.current = 1.25;
                  showWorldGreeting(nearbyInteraction);
                  void narratorVoice.speak(nearbyInteraction.message, `npc_${nearbyInteraction.id}`);
                } else {
                  const triggered = livingWorldRef.current?.triggerInteraction(nearbyInteraction.id);
                  if (triggered) showWorldGreeting(triggered);
                }
              }
            }}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d4a853] bg-[#0e1117]/92 px-4 py-2.5 text-sm font-semibold text-[#f5f0e6] transition-transform hover:scale-[1.02]"
          >
            <Sparkles className="h-4 w-4 text-[#d4a853]" aria-hidden="true" />
            <span>
              {controlMode === 'pc' ? 'Press E · ' : 'Tap · '}
              {nearbyDay !== null
                ? `${verbLabel} ${sceneConfig.stationNoun} ${nearbyDay}`
                : `${nearbyInteraction?.actionLabel} ${nearbyInteraction?.name}`}
            </span>
          </button>
        </div>
      )}

      {/* Living World Interaction Toast (Humans, Animals, Spring, Altar & Boat) */}
      {interactionToast && !activeMissionModal && (
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 flex justify-center px-4">
          <div className="pointer-events-auto flex max-w-md items-start justify-between gap-3 rounded-lg border border-[#d4a853]/65 bg-[#151a24]/95 px-4 py-3 text-left">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#d4a853]">
                {interactionToast.name}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#ece6da]">
                {interactionToast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInteractionToast(null)}
              className="cursor-pointer rounded border border-[#f5f0e6]/15 px-2 py-1 text-[10px] font-medium text-[#b5ae9e] hover:text-[#f5f0e6]"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Ready for Quiz Banner */}
      {allDaysComplete && !activeMissionModal && (
        <div className="pointer-events-none absolute inset-x-0 top-20 z-20 flex justify-center px-4">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-lg border border-[#d4a853] bg-[#0e1117]/94 px-5 py-3">
            <span className="text-sm font-medium text-[#f5f0e6]">
              All {totalObjectives} {sceneConfig.stationNoun}s complete — ready for the {sceneConfig.title} Task Complete Quiz!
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
      {controlMode === 'android' && !activeMissionModal && !showChapterReader && (
        <>
          <div
            onPointerDown={handleStickDown}
            onPointerMove={handleStickMove}
            onPointerUp={handleStickUp}
            onPointerCancel={handleStickUp}
            className="touch-game-control absolute bottom-20 left-5 z-20 flex h-28 w-28 items-center justify-center rounded-full border border-[#f5f0e6]/25 bg-[#0e1117]/65 sm:bottom-24 sm:left-8"
            aria-label="Virtual movement joystick"
          >
            <div
              className="h-12 w-12 rounded-full border border-[#d4a853] bg-[#d4a853]/35"
              style={{
                transform: `translate(${joystickKnob.x}px, ${joystickKnob.y}px)`,
              }}
            />
          </div>

          <div className="absolute bottom-20 right-5 z-20 flex flex-col gap-3 sm:bottom-24 sm:right-8">
            <button
              type="button"
              onPointerDown={() => {
                interactTriggerRef.current = true;
              }}
              disabled={nearbyDay === null && nearbyInteraction === null}
              className={`touch-game-control flex h-14 w-20 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold ${
                nearbyDay !== null || nearbyInteraction !== null
                  ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'border-[#f5f0e6]/20 bg-[#0e1117]/75 text-[#b5ae9e]'
              }`}
            >
              {nearbyDay !== null ? verbLabel : nearbyInteraction ? nearbyInteraction.actionLabel : verbLabel}
            </button>
            <button
              type="button"
              onPointerDown={() => {
                jumpTriggerRef.current = true;
              }}
              className="touch-game-control flex h-14 w-20 cursor-pointer items-center justify-center rounded-lg border border-[#f5f0e6]/25 bg-[#0e1117]/80 text-xs font-semibold text-[#f5f0e6] active:bg-[#1c2230]"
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
                  {allDaysComplete
                    ? `All ${totalObjectives} ${sceneConfig.stationNoun.toLowerCase()}s complete. Open the quiz for TASK COMPLETE.`
                    : currentTargetMission
                    ? currentTargetMission.objective
                    : `Walk to each ${sceneConfig.stationNoun.toLowerCase()} beacon to complete ${sceneConfig.title}.`}
                </p>
                <p className="truncate text-[11px] text-[#b5ae9e]">
                  {controlMode === 'pc'
                    ? `WASD / Arrows move · Space jump · E / Click greet & visit · Drag to orbit`
                    : `Left stick move · Jump & ${verbLabel} · Tap people/animals · Drag sky to look`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {chapterMissions.map((m) => {
                const done = unlockedDays.includes(m.day);
                const isTarget = !done && m.day === activeBeacon;
                return (
                  <button
                    key={m.day}
                    type="button"
                    onClick={() => {
                      if (done) {
                        openMissionBeacon(m.day);
                      } else {
                        walkToBeacon(m.day);
                      }
                    }}
                    title={`${m.title}${done ? ' (Completed)' : ` (Walk to ${sceneConfig.stationNoun} ${m.day})`}`}
                    className={`flex h-7 w-7 cursor-pointer items-center justify-center rounded text-[11px] font-semibold tabular-nums transition-colors ${
                      done
                        ? 'bg-[#6c8c58] text-[#f5f0e6]'
                        : isTarget
                        ? 'border border-[#d4a853] bg-[#2a2518] text-[#d4a853]'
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

      {/* Unified Sign & Wonder Beacon Overlay Modal (All 66 Books / 1,189 Chapters) */}
      {activeMissionModal && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#0e1117]/75 p-4">
          <div className="w-full max-w-lg rounded-xl border border-[#d4a853]/45 bg-[#151a24] p-6 sm:p-7">
            <p className="text-xs font-medium text-[#d4a853] tabular-nums">
              {activeMissionModal.nkjvRef} · {sceneConfig.stationNoun} {activeMissionModal.day} of {totalObjectives}
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#f5f0e6]">
              {activeMissionModal.title}
            </h2>
            <p className="mt-1 text-xs text-[#b5ae9e]">{activeMissionModal.subtitle}</p>
            <div className="mt-3">
              <NarrationBar
                clipId={`${bookId}_${chapter}_station_${activeMissionModal.day}`}
                text={activeMissionModal.retelling}
                label={`Listen · ${sceneConfig.stationNoun} ${activeMissionModal.day}`}
                compact
                onComplete={handleMissionNarrationComplete}
              />
            </div>
            <div className="mt-4 max-h-[34vh] overflow-y-auto pr-2 text-sm leading-relaxed text-[#e6dfd3]">
              {activeMissionModal.retelling}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeMissionModal.day <= 1}
                  onClick={() => openMissionBeacon(activeMissionModal.day - 1)}
                  className="cursor-pointer rounded-md border border-[#f5f0e6]/20 px-3 py-2 text-xs font-medium text-[#f5f0e6] hover:border-[#d4a853] disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMissionModal(null)}
                  className="cursor-pointer rounded-md border border-[#f5f0e6]/20 px-3 py-2 text-xs font-medium text-[#b5ae9e] hover:text-[#f5f0e6]"
                >
                  Explore World
                </button>
              </div>
              {activeMissionModal.day < totalObjectives ? (
                <button
                  type="button"
                  onClick={() => advanceAfterSign(activeMissionModal.day)}
                  className="cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                >
                  Walk to {sceneConfig.stationNoun} {activeMissionModal.day + 1}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => advanceAfterSign(activeMissionModal.day)}
                  className="cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                >
                  Take {sceneConfig.title} Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lazy-Loaded Chapter Scripture Reader / Editor Modal */}
      {showChapterReader && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#0e1117]/82 p-4">
          <div className="w-full max-w-2xl rounded-xl border border-[#d4a853]/45 bg-[#151a24] p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-[#d4a853]">{sceneConfig.nkjvRef}</p>
                <h2 className="font-display text-xl font-semibold text-[#f5f0e6]">
                  {sceneConfig.isGenesis1 ? 'The History of Creation' : sceneConfig.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => {
                  narratorVoice.stop();
                  setShowChapterReader(false);
                }}
                className="cursor-pointer rounded-md border border-[#f5f0e6]/20 px-3 py-1.5 text-xs font-medium text-[#f5f0e6] hover:border-[#d4a853]"
              >
                Close
              </button>
            </div>
            {loadingScripture && !activeScriptureEntry ? (
              <div className="py-10 text-center text-xs text-[#b5ae9e]">
                Loading chapter scripture…
              </div>
            ) : (
              <ChapterTextEditor
                nkjvRef={sceneConfig.nkjvRef}
                compact
                savedEntry={activeScriptureEntry}
                onSave={onSaveChapterText}
                onClear={onClearChapterText}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
