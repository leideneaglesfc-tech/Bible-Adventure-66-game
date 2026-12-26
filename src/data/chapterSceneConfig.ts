// Unified master 3D chapter configuration for all 66 books / 1,189 chapters.
// Every chapter runs on the exact same lightweight GenesisChapterEngine template,
// customized with book theme colors, grounded story stations, objectives, and narration.

import { CreationMission, ThemeColors } from '../types/game';
import {
  GENESIS_1_MISSIONS,
  getBookById,
  getChapterStudyContent,
  getGlobalChapterIndex,
} from './bibleCatalog';
import { getBookConfig } from './chapters';

export interface ChapterSceneConfig {
  bookId: string;
  bookName: string;
  chapter: number;
  globalIndex: number;
  title: string;
  nkjvRef: string;
  isGenesis1: boolean;
  themeColors: ThemeColors;
  skyVoidHex: string;
  skyMidHex: string;
  skyBrightHex: string;
  terrainStartHex: string;
  terrainEndHex: string;
  shoreHex: string;
  waterStartHex: string;
  waterEndHex: string;
  stationNoun: string; // e.g., "Day" for Genesis 1, "Station" for other chapters
  missions: CreationMission[];
  landmarkLabel: string;
}

// Same 6 proven grounded island coordinates used by Genesis Chapter 1
const MASTER_BEACON_POSITIONS: { x: number; z: number }[] = [
  { x: 0, z: -8 },
  { x: -12, z: -13 },
  { x: 13, z: -10 },
  { x: -14, z: 4 },
  { x: 12, z: 7 },
  { x: 0, z: 12 },
];

function darkenHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * factor)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * factor)));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

function mixHex(hexA: string, hexB: string, t: number): string {
  const a = parseInt(hexA.replace('#', ''), 16);
  const b = parseInt(hexB.replace('#', ''), 16);
  const r = Math.round(((a >> 16) & 255) * (1 - t) + ((b >> 16) & 255) * t);
  const g = Math.round(((a >> 8) & 255) * (1 - t) + ((b >> 8) & 255) * t);
  const bl = Math.round((a & 255) * (1 - t) + (b & 255) * t);
  return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
}

export function buildChapterSceneConfig(bookId: string, chapter: number): ChapterSceneConfig {
  const book = getBookById(bookId);
  const bookCfg = getBookConfig(bookId);
  const study = getChapterStudyContent(bookId, chapter);
  const globalIndex = getGlobalChapterIndex(bookId, chapter);

  // Exact master template for Genesis Chapter 1
  if (bookId === 'genesis' && chapter === 1) {
    return {
      bookId: 'genesis',
      bookName: 'Genesis',
      chapter: 1,
      globalIndex: 1,
      title: 'Genesis 1',
      nkjvRef: 'Genesis 1:1–31 (NKJV)',
      isGenesis1: true,
      themeColors: bookCfg.themeColors,
      skyVoidHex: '#0b1020',
      skyMidHex: '#6da6d9',
      skyBrightHex: '#78b2e2',
      terrainStartHex: '#6d685c',
      terrainEndHex: '#6f9452',
      shoreHex: '#cab78c',
      waterStartHex: '#132b45',
      waterEndHex: '#1e6091',
      stationNoun: 'Day',
      missions: GENESIS_1_MISSIONS,
      landmarkLabel: 'Creation Summit Pavilion',
    };
  }

  const palette = bookCfg.themeColors;
  const skyVoidHex = darkenHex(palette.sky, 0.35);
  const skyMidHex = mixHex(palette.sky, '#8db9e0', 0.35);
  const skyBrightHex = mixHex(palette.sky, '#bfd9f2', 0.5);
  const terrainStartHex = mixHex(palette.secondary, '#5f5b52', 0.55);
  const terrainEndHex = palette.ground;
  const shoreHex = mixHex(palette.ground, '#d6c198', 0.55);
  const waterStartHex = darkenHex(palette.secondary, 0.65);
  const waterEndHex = mixHex(palette.primary, '#215f8f', 0.55);
  const rawLandmark = bookCfg.landmarkLabel?.trim();
  const isGenericLandmark =
    !rawLandmark || rawLandmark === 'Harbor' || rawLandmark.endsWith(' Landmark');
  const landmarkLabel = isGenericLandmark ? `${book.name} Pavilion` : rawLandmark;

  const stationColors = [
    palette.accent,
    mixHex(palette.accent, '#7cc4fa', 0.45),
    mixHex(palette.ground, '#7bc47f', 0.45),
    palette.primary,
    mixHex(palette.primary, '#63d2d6', 0.45),
    palette.accent,
  ];

  const missions: CreationMission[] = [
    {
      day: 1,
      title: `Station 1: Opening Word`,
      subtitle: `${book.name} · ${book.theme}`,
      nkjvRef: `${book.name} ${chapter} · ${bookCfg.verseReference}`,
      retelling: `${study.summary} Hear the anchor word of ${book.name}: “${bookCfg.scriptureVerse}”`,
      objective: `Walk to the central ridge beacon to open ${book.name} Chapter ${chapter} and awaken the light.`,
      position: MASTER_BEACON_POSITIONS[0],
      colorHex: stationColors[0],
    },
    {
      day: 2,
      title: `Station 2: Heaven & Horizon`,
      subtitle: `Theme · ${book.division}`,
      nkjvRef: `${book.name} ${chapter} (NKJV)`,
      retelling: `As we journey along the northern terrace of ${book.name} Chapter ${chapter}, pause and consider how God lifts our eyes toward His purpose: ${study.objectives[0] ?? book.summary}`,
      objective: `Follow the northern terrace beacon to uncover the chapter’s setting and horizon.`,
      position: MASTER_BEACON_POSITIONS[1],
      colorHex: stationColors[1],
    },
    {
      day: 3,
      title: `Station 3: Fruitful Ground`,
      subtitle: `Growing in Wisdom`,
      nkjvRef: `${book.name} ${chapter} (NKJV)`,
      retelling: `On the eastern ridge of ${book.name} Chapter ${chapter}, the land flourishes in faithfulness. ${study.objectives[1] ?? `Reflect on how God nurtures endurance and hope throughout ${book.name}.`}`,
      objective: `Travel east across the ridge to see the ${book.name} landscape flourish.`,
      position: MASTER_BEACON_POSITIONS[2],
      colorHex: stationColors[2],
    },
    {
      day: 4,
      title: `Station 4: Guiding Lights`,
      subtitle: `Key Verse Promise`,
      nkjvRef: bookCfg.verseReference,
      retelling: `From the western crest, remember the promise recorded in ${bookCfg.verseReference}: “${bookCfg.scriptureVerse}” God’s word shines steady across every chapter from Genesis to Revelation.`,
      objective: `Visit the western crest to raise the sun, moon, and stars over ${book.name} ${chapter}.`,
      position: MASTER_BEACON_POSITIONS[3],
      colorHex: stationColors[3],
    },
    {
      day: 5,
      title: `Station 5: Living Voices`,
      subtitle: `Witness Across Sea & Sky`,
      nkjvRef: `${book.name} ${chapter} (NKJV)`,
      retelling: `${study.objectives[2] ?? `Carry forward the lessons of ${book.name} Chapter ${chapter} with gratitude and courage.`} Every living creature gives praise to the Lord across sea and sky.`,
      objective: `Head to the southern cove to awaken life across the waters and skies.`,
      position: MASTER_BEACON_POSITIONS[4],
      colorHex: stationColors[4],
    },
    {
      day: 6,
      title: `Station 6: ${landmarkLabel}`,
      subtitle: `Complete ${book.name} Chapter ${chapter}`,
      nkjvRef: `${book.name} ${chapter} (NKJV)`,
      retelling: `You have reached the ${landmarkLabel}, completing your walk through ${book.name} Chapter ${chapter} (Chapter ${globalIndex.toLocaleString()} of 1,189). Take the chapter quiz to record TASK COMPLETE and unlock the next chapter of Scripture.`,
      objective: `Reach the ${landmarkLabel} to finish ${book.name} ${chapter} and open the quiz.`,
      position: MASTER_BEACON_POSITIONS[5],
      colorHex: stationColors[5],
    },
  ];

  return {
    bookId,
    bookName: book.name,
    chapter,
    globalIndex,
    title: `${book.name} ${chapter}`,
    nkjvRef: study.nkjvRef,
    isGenesis1: false,
    themeColors: palette,
    skyVoidHex,
    skyMidHex,
    skyBrightHex,
    terrainStartHex,
    terrainEndHex,
    shoreHex,
    waterStartHex,
    waterEndHex,
    stationNoun: 'Station',
    missions,
    landmarkLabel,
  };
}
