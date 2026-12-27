import {
  AppSaveData,
  BadgeDefinition,
  ControlMode,
  GraphicsQuality,
  PlayerProfile,
  RelicType,
} from '../types/game';
import { evaluateAndUnlockBadges } from '../data/achievements';

const STORAGE_KEY = 'bible_adventures_66_save_v1';

export function detectDefaultControlMode(): ControlMode {
  if (typeof window === 'undefined') return 'pc';
  const hasTouch =
    'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const isNarrow = window.innerWidth <= 900;
  const isAndroidUA = /Android/i.test(navigator.userAgent);
  return isAndroidUA || (hasTouch && isNarrow) ? 'android' : 'pc';
}

export function detectDefaultGraphicsQuality(): GraphicsQuality {
  if (typeof window === 'undefined') return 'mobile-lite';
  const isMobileUA = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const isNarrow = window.innerWidth <= 960;
  return isMobileUA || isNarrow ? 'mobile-lite' : 'pc-high';
}

export function createProfile(
  name: string,
  controlMode?: ControlMode,
  graphicsQuality?: GraphicsQuality
): PlayerProfile {
  const now = new Date().toISOString();
  const id = `profile_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return {
    id,
    name: name.trim() || 'Pilgrim',
    createdAt: now,
    lastActiveAt: now,
    controlMode: controlMode ?? detectDefaultControlMode(),
    graphicsQuality: graphicsQuality ?? detectDefaultGraphicsQuality(),
    soundEnabled: true,
    highestUnlockedGlobalIndex: 1,
    completedChapters: {},
    collectedRelics: {},
    unlockedBadges: {},
    lastVisitedBookId: 'genesis',
    lastVisitedChapter: 1,
  };
}

export function loadSaveData(): AppSaveData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppSaveData;
      if (
        parsed &&
        Array.isArray(parsed.profiles) &&
        parsed.profiles.length > 0 &&
        parsed.activeProfileId
      ) {
        const normalizedProfiles = parsed.profiles.map((p) => {
          const base: PlayerProfile = {
            ...p,
            graphicsQuality: p.graphicsQuality ?? detectDefaultGraphicsQuality(),
            collectedRelics: p.collectedRelics ?? {},
            unlockedBadges: p.unlockedBadges ?? {},
          };
          return evaluateAndUnlockBadges(base).profile;
        });
        const activeExists = normalizedProfiles.some(
          (p) => p.id === parsed.activeProfileId
        );
        return {
          activeProfileId: activeExists
            ? parsed.activeProfileId
            : normalizedProfiles[0].id,
          profiles: normalizedProfiles,
        };
      }
    }
  } catch {
    // Ignore storage read errors and fall through to default
  }

  const starter = createProfile('Traveler');
  const initial: AppSaveData = {
    activeProfileId: starter.id,
    profiles: [starter],
  };
  saveAppData(initial);
  return initial;
}

export function saveAppData(data: AppSaveData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota/storage errors
  }
}

export function getActiveProfile(data: AppSaveData): PlayerProfile {
  return (
    data.profiles.find((p) => p.id === data.activeProfileId) || data.profiles[0]
  );
}

export function isChapterUnlocked(
  profile: PlayerProfile,
  globalIndex: number
): boolean {
  return globalIndex <= Math.max(1, profile.highestUnlockedGlobalIndex);
}

export function isChapterCompleted(
  profile: PlayerProfile,
  globalIndex: number
): boolean {
  return Boolean(profile.completedChapters[globalIndex]);
}

export function markChapterComplete(
  profile: PlayerProfile,
  globalIndex: number,
  quizScore: number,
  quizTotal: number,
  totalChapters: number
): PlayerProfile {
  const existing = profile.completedChapters[globalIndex];
  const nextCompleted = {
    ...profile.completedChapters,
    [globalIndex]: {
      completedAt: new Date().toISOString(),
      quizScore: existing ? Math.max(existing.quizScore, quizScore) : quizScore,
      quizTotal,
      attempts: (existing?.attempts ?? 0) + 1,
    },
  };
  const nextUnlocked = Math.min(
    totalChapters,
    Math.max(profile.highestUnlockedGlobalIndex, globalIndex + 1)
  );
  const updated: PlayerProfile = {
    ...profile,
    lastActiveAt: new Date().toISOString(),
    completedChapters: nextCompleted,
    highestUnlockedGlobalIndex: nextUnlocked,
  };
  return evaluateAndUnlockBadges(updated).profile;
}

export function recordRelicCollected(
  profile: PlayerProfile,
  globalIndex: number,
  relicType: RelicType
): { profile: PlayerProfile; isNew: boolean; newlyUnlocked: BadgeDefinition[] } {
  const existingRelics = profile.collectedRelics ?? {};
  if (existingRelics[globalIndex]) {
    return { profile, isNew: false, newlyUnlocked: [] };
  }
  const updated: PlayerProfile = {
    ...profile,
    lastActiveAt: new Date().toISOString(),
    collectedRelics: {
      ...existingRelics,
      [globalIndex]: {
        relicType,
        foundAt: new Date().toISOString(),
      },
    },
  };
  const { profile: withBadges, newlyUnlocked } = evaluateAndUnlockBadges(updated);
  return { profile: withBadges, isNew: true, newlyUnlocked };
}

const CUSTOM_TEXTS_KEY = 'bible_adventures_66_chapter_texts_v1';

export interface CustomChapterText {
  text: string;
  label: string;
  updatedAt: string;
}

export type CustomChapterTextMap = Record<number, CustomChapterText>;

export function loadCustomChapterTexts(): CustomChapterTextMap {
  try {
    const raw = localStorage.getItem(CUSTOM_TEXTS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as CustomChapterTextMap;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveCustomChapterText(
  globalIndex: number,
  text: string,
  label = 'Added Text'
): CustomChapterTextMap {
  const current = loadCustomChapterTexts();
  const trimmed = text.trim();
  const next: CustomChapterTextMap = { ...current };
  if (!trimmed) {
    delete next[globalIndex];
  } else {
    next[globalIndex] = {
      text: trimmed,
      label: label.trim() || 'Added Text',
      updatedAt: new Date().toISOString(),
    };
  }
  try {
    localStorage.setItem(CUSTOM_TEXTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function replaceCustomChapterTexts(next: CustomChapterTextMap): CustomChapterTextMap {
  try {
    localStorage.setItem(CUSTOM_TEXTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}
