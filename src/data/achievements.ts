import {
  NT_CHAPTER_COUNT,
  OT_CHAPTER_COUNT,
  TOTAL_CHAPTERS,
  getCoordinateByGlobalIndex,
} from './bibleCatalog';
import { BadgeDefinition, PlayerProfile, RelicType } from '../types/game';

export interface ChapterCollectible {
  globalIndex: number;
  relicType: RelicType;
  name: string;
  description: string;
  colorHex: string;
  angleSeed: number;
  radiusSeed: number;
}

const RELIC_TEMPLATES: {
  relicType: RelicType;
  name: string;
  description: string;
  colorHex: string;
}[] = [
  {
    relicType: 'golden_scroll',
    name: 'Golden Scroll',
    description: 'A hidden scroll bearing gilded reminders of God’s faithful promise.',
    colorHex: '#e6b84d',
  },
  {
    relicType: 'olive_branch',
    name: 'Olive Branch',
    description: 'A peaceful sprig symbolizing mercy, renewal, and hope after the storm.',
    colorHex: '#84b86a',
  },
  {
    relicType: 'oil_lamp',
    name: 'Lantern of Faith',
    description: 'A glowing ancient lamp recalling the Word as a light to our path.',
    colorHex: '#f5a642',
  },
  {
    relicType: 'clay_vessel',
    name: 'Ancient Vessel',
    description: 'An earthen treasure reminding pilgrims that grace dwells within.',
    colorHex: '#c98863',
  },
  {
    relicType: 'bronze_compass',
    name: 'Pilgrim’s Compass',
    description: 'A steady brass guide tucked quietly off the beaten path.',
    colorHex: '#d4a853',
  },
  {
    relicType: 'shepherd_harp',
    name: 'Shepherd’s Harp',
    description: 'A miniature stringed keepsake honoring songs of praise and comfort.',
    colorHex: '#e8c474',
  },
  {
    relicType: 'pearl_signet',
    name: 'Pearl Signet',
    description: 'A lustrous pearl of great value hidden among stone and grass.',
    colorHex: '#d9eef5',
  },
  {
    relicType: 'silver_key',
    name: 'Key of Promise',
    description: 'A gleaming keepsake marking courage to explore every corner of Scripture.',
    colorHex: '#b8cbe0',
  },
];

/**
 * Deterministic hidden collectible relic placed uniquely in every chapter's 3D world.
 * Candidate angles are chosen safely away from beacons and the summit pavilion.
 */
export function getChapterCollectible(
  bookName: string,
  chapter: number,
  globalIndex: number
): ChapterCollectible {
  const tpl = RELIC_TEMPLATES[(globalIndex - 1) % RELIC_TEMPLATES.length];
  // Safe scenic pockets nestled between the outer beacons
  const safeSlots: { angle: number; radius: number }[] = [
    { angle: 0.72, radius: 13.8 },
    { angle: 2.38, radius: 14.5 },
    { angle: 3.92, radius: 13.6 },
    { angle: 5.45, radius: 14.2 },
    { angle: 1.56, radius: 16.0 },
    { angle: 4.72, radius: 15.8 },
    { angle: 0.25, radius: 16.2 },
    { angle: 3.12, radius: 15.6 },
  ];
  const slot = safeSlots[(globalIndex * 3 + chapter) % safeSlots.length];
  const jitter = (((globalIndex * 17) % 100) / 100 - 0.5) * 0.22;
  return {
    globalIndex,
    relicType: tpl.relicType,
    name: tpl.name,
    description: `${tpl.description} (${bookName} ${chapter})`,
    colorHex: tpl.colorHex,
    angleSeed: slot.angle + jitter,
    radiusSeed: slot.radius,
  };
}

export interface ProfileStats {
  completedTotal: number;
  otCompleted: number;
  ntCompleted: number;
  genesisCompleted: number;
  psalmsCompleted: number;
  gospelsCompleted: number;
  relicsFound: number;
  perfectQuizzes: number;
}

const GOSPEL_BOOK_IDS = new Set(['matthew', 'mark', 'luke', 'john']);

export function computeProfileStats(profile: PlayerProfile): ProfileStats {
  const completedEntries = Object.entries(profile.completedChapters);
  let otCompleted = 0;
  let ntCompleted = 0;
  let genesisCompleted = 0;
  let psalmsCompleted = 0;
  let gospelsCompleted = 0;
  let perfectQuizzes = 0;

  for (const [key, rec] of completedEntries) {
    const idx = Number(key);
    if (idx <= OT_CHAPTER_COUNT) otCompleted++;
    else ntCompleted++;

    if (rec.quizTotal > 0 && rec.quizScore >= rec.quizTotal) {
      perfectQuizzes++;
    }

    const coord = getCoordinateByGlobalIndex(idx);
    if (coord.bookId === 'genesis') genesisCompleted++;
    else if (coord.bookId === 'psalms') psalmsCompleted++;
    else if (GOSPEL_BOOK_IDS.has(coord.bookId)) gospelsCompleted++;
  }

  return {
    completedTotal: completedEntries.length,
    otCompleted,
    ntCompleted,
    genesisCompleted,
    psalmsCompleted,
    gospelsCompleted,
    relicsFound: Object.keys(profile.collectedRelics ?? {}).length,
    perfectQuizzes,
  };
}

export const BADGE_CATALOG: BadgeDefinition[] = [
  // Milestone Chapters
  {
    id: 'first_light',
    title: 'First Light',
    description: 'Complete Genesis Chapter 1 and step into the adventure.',
    category: 'milestone',
    tier: 'bronze',
    icon: 'sun',
    target: 1,
  },
  {
    id: 'foundations_5',
    title: 'Foundations of Faith',
    description: 'Complete any 5 chapters across Scripture.',
    category: 'milestone',
    tier: 'bronze',
    icon: 'compass',
    target: 5,
  },
  {
    id: 'pilgrim_10',
    title: 'Tenfold Journey',
    description: 'Complete 10 chapters on your pilgrimage.',
    category: 'milestone',
    tier: 'silver',
    icon: 'map',
    target: 10,
  },
  {
    id: 'silver_pilgrim_25',
    title: 'Silver Pilgrim',
    description: 'Complete 25 chapters across the 66 books.',
    category: 'milestone',
    tier: 'silver',
    icon: 'shield',
    target: 25,
  },
  {
    id: 'genesis_keeper',
    title: 'Keeper of Genesis',
    description: 'Complete all 50 chapters of the Book of Genesis.',
    category: 'milestone',
    tier: 'gold',
    icon: 'book',
    target: 50,
  },
  {
    id: 'gospel_witness',
    title: 'Gospel Witness',
    description: 'Complete a chapter in Matthew, Mark, Luke, or John.',
    category: 'milestone',
    tier: 'silver',
    icon: 'heart',
    target: 1,
  },
  {
    id: 'psalmist_heart',
    title: 'Psalmist’s Heart',
    description: 'Complete 5 chapters in the Book of Psalms.',
    category: 'milestone',
    tier: 'silver',
    icon: 'music',
    target: 5,
  },
  {
    id: 'century_walker',
    title: 'Century of Scripture',
    description: 'Complete 100 chapters of the Bible.',
    category: 'milestone',
    tier: 'gold',
    icon: 'flame',
    target: 100,
  },
  {
    id: 'old_testament_crown',
    title: 'Old Testament Crown',
    description: `Complete all ${OT_CHAPTER_COUNT} chapters of the Old Testament.`,
    category: 'milestone',
    tier: 'legendary',
    icon: 'crown',
    target: OT_CHAPTER_COUNT,
  },
  {
    id: 'new_testament_crown',
    title: 'New Testament Crown',
    description: `Complete all ${NT_CHAPTER_COUNT} chapters of the New Testament.`,
    category: 'milestone',
    tier: 'legendary',
    icon: 'crown',
    target: NT_CHAPTER_COUNT,
  },
  {
    id: 'adventure_66_master',
    title: 'Adventure 66 Master',
    description: `Complete all 66 books and ${TOTAL_CHAPTERS.toLocaleString()} chapters.`,
    category: 'milestone',
    tier: 'legendary',
    icon: 'trophy',
    target: TOTAL_CHAPTERS,
  },

  // Hidden Collectibles
  {
    id: 'relic_1',
    title: 'Keen Eye',
    description: 'Discover your first hidden 3D collectible relic.',
    category: 'collectible',
    tier: 'bronze',
    icon: 'gem',
    target: 1,
  },
  {
    id: 'relic_3',
    title: 'Relic Seeker',
    description: 'Find 3 hidden collectibles tucked inside chapter worlds.',
    category: 'collectible',
    tier: 'bronze',
    icon: 'search',
    target: 3,
  },
  {
    id: 'relic_10',
    title: 'Curator of Light',
    description: 'Collect 10 hidden relics across your travels.',
    category: 'collectible',
    tier: 'silver',
    icon: 'sparkles',
    target: 10,
  },
  {
    id: 'relic_25',
    title: 'Vault Keeper',
    description: 'Uncover 25 hidden relics off the beaten trail.',
    category: 'collectible',
    tier: 'gold',
    icon: 'key',
    target: 25,
  },
  {
    id: 'relic_50',
    title: 'Master Historian',
    description: 'Amass 50 hidden relics across Scripture.',
    category: 'collectible',
    tier: 'legendary',
    icon: 'award',
    target: 50,
  },

  // 100% Quiz Mastery
  {
    id: 'perfect_1',
    title: 'Word Scholar',
    description: 'Score 100% on any chapter quiz.',
    category: 'quiz',
    tier: 'bronze',
    icon: 'star',
    target: 1,
  },
  {
    id: 'perfect_3',
    title: 'Triple Precision',
    description: 'Score 100% on 3 different chapter quizzes.',
    category: 'quiz',
    tier: 'silver',
    icon: 'target',
    target: 3,
  },
  {
    id: 'perfect_10',
    title: 'Master of Scripture',
    description: 'Score 100% on 10 chapter quizzes.',
    category: 'quiz',
    tier: 'gold',
    icon: 'graduation',
    target: 10,
  },
  {
    id: 'perfect_25',
    title: 'Golden Scribe',
    description: 'Score 100% on 25 chapter quizzes.',
    category: 'quiz',
    tier: 'gold',
    icon: 'feather',
    target: 25,
  },
  {
    id: 'perfect_50',
    title: 'Beacon of Truth',
    description: 'Score 100% on 50 chapter quizzes.',
    category: 'quiz',
    tier: 'legendary',
    icon: 'trophy',
    target: 50,
  },
];

export function getBadgeProgress(
  badge: BadgeDefinition,
  profile: PlayerProfile,
  stats?: ProfileStats
): { current: number; target: number; unlocked: boolean } {
  const s = stats ?? computeProfileStats(profile);
  let current = 0;
  switch (badge.id) {
    case 'first_light':
      current = profile.completedChapters[1] ? 1 : 0;
      break;
    case 'foundations_5':
    case 'pilgrim_10':
    case 'silver_pilgrim_25':
    case 'century_walker':
    case 'adventure_66_master':
      current = s.completedTotal;
      break;
    case 'genesis_keeper':
      current = s.genesisCompleted;
      break;
    case 'psalmist_heart':
      current = s.psalmsCompleted;
      break;
    case 'gospel_witness':
      current = s.gospelsCompleted;
      break;
    case 'old_testament_crown':
      current = s.otCompleted;
      break;
    case 'new_testament_crown':
      current = s.ntCompleted;
      break;
    case 'relic_1':
    case 'relic_3':
    case 'relic_10':
    case 'relic_25':
    case 'relic_50':
      current = s.relicsFound;
      break;
    case 'perfect_1':
    case 'perfect_3':
    case 'perfect_10':
    case 'perfect_25':
    case 'perfect_50':
      current = s.perfectQuizzes;
      break;
    default:
      current = 0;
  }
  const alreadySaved = Boolean(profile.unlockedBadges?.[badge.id]);
  const unlocked = alreadySaved || current >= badge.target;
  return {
    current: Math.min(badge.target, unlocked ? badge.target : current),
    target: badge.target,
    unlocked,
  };
}

/**
 * Evaluates all badges against the profile, stamps newly unlocked ones with an ISO timestamp,
 * and returns the updated profile plus the list of newly earned BadgeDefinitions.
 */
export function evaluateAndUnlockBadges(profile: PlayerProfile): {
  profile: PlayerProfile;
  newlyUnlocked: BadgeDefinition[];
} {
  const stats = computeProfileStats(profile);
  const existing = profile.unlockedBadges ?? {};
  const nextBadges: Record<string, string> = { ...existing };
  const newlyUnlocked: BadgeDefinition[] = [];
  const now = new Date().toISOString();

  for (const badge of BADGE_CATALOG) {
    if (existing[badge.id]) continue;
    const progress = getBadgeProgress(badge, profile, stats);
    if (progress.unlocked) {
      nextBadges[badge.id] = now;
      newlyUnlocked.push(badge);
    }
  }

  if (newlyUnlocked.length === 0) {
    return { profile, newlyUnlocked: [] };
  }

  return {
    profile: {
      ...profile,
      unlockedBadges: nextBadges,
    },
    newlyUnlocked,
  };
}
