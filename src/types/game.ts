export type Testament = 'OT' | 'NT';

export type BookDivision =
  | 'Law'
  | 'History'
  | 'Poetry & Wisdom'
  | 'Major Prophets'
  | 'Minor Prophets'
  | 'Gospels'
  | 'Acts'
  | 'Pauline Letters'
  | 'General Letters'
  | 'Prophecy';

export interface BibleBook {
  id: string;
  order: number; // 1–66
  name: string;
  shortName: string;
  testament: Testament;
  division: BookDivision;
  chapters: number;
  startGlobalIndex: number; // 1-based global chapter index (1–1189)
  theme: string;
  summary: string;
  hasPlayable3D: boolean;
}

export interface ChapterCoordinate {
  bookId: string;
  bookName: string;
  chapter: number;
  globalIndex: number; // 1–1189
  testament: Testament;
  nkjvRef: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CreationMission {
  day: number; // 1–6
  title: string;
  subtitle: string;
  nkjvRef: string;
  retelling: string;
  objective: string;
  position: { x: number; z: number };
  colorHex: string;
}

export type ControlMode = 'pc' | 'android';

export type GraphicsQuality = 'mobile-lite' | 'pc-high';

export type MiniGameType =
  | 'journey_runner'
  | 'gather_build'
  | 'sequence_puzzle'
  | 'voyage_nav';

export interface ThemeColors {
  primary: string;
  secondary: string;
  sky: string;
  accent: string;
  ground: string;
}

export interface BookChapterConfig {
  bookNumber: number; // 1–66
  id: string;
  title: string;
  testament: Testament;
  scriptureVerse: string;
  verseReference: string;
  themeColors: ThemeColors;
  miniGameType: MiniGameType;
  miniGameTitle: string;
  miniGameGoal: string;
  landmarkLabel?: string;
  collectibleLabel?: string;
  sequenceSteps?: string[];
}

export type AppScreen =
  | 'menu'
  | 'books'
  | 'chapters'
  | 'playing'
  | 'minigame'
  | 'story_preview'
  | 'quiz'
  | 'complete'
  | 'profile';

export type BadgeCategory = 'milestone' | 'collectible' | 'quiz';
export type BadgeTier = 'bronze' | 'silver' | 'gold' | 'legendary';

export type RelicType =
  | 'golden_scroll'
  | 'olive_branch'
  | 'oil_lamp'
  | 'clay_vessel'
  | 'bronze_compass'
  | 'shepherd_harp'
  | 'pearl_signet'
  | 'silver_key';

export interface CollectedRelicRecord {
  relicType: RelicType;
  foundAt: string;
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  category: BadgeCategory;
  tier: BadgeTier;
  icon: string;
  target: number;
}

export interface ChapterCompletionRecord {
  completedAt: string;
  quizScore: number;
  quizTotal: number;
  attempts: number;
}

export interface PlayerProfile {
  id: string;
  name: string;
  createdAt: string;
  lastActiveAt: string;
  controlMode: ControlMode;
  graphicsQuality: GraphicsQuality;
  soundEnabled: boolean;
  highestUnlockedGlobalIndex: number; // 1 initially (Genesis 1)
  completedChapters: Record<number, ChapterCompletionRecord>;
  collectedRelics: Record<number, CollectedRelicRecord>;
  unlockedBadges: Record<string, string>;
  lastVisitedBookId: string;
  lastVisitedChapter: number;
}

export interface AppSaveData {
  activeProfileId: string;
  profiles: PlayerProfile[];
}
