import { User, signInWithPopup, signOut } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { evaluateAndUnlockBadges } from '../data/achievements';
import {
  ChapterCompletionRecord,
  CollectedRelicRecord,
  ControlMode,
  GraphicsQuality,
  PlayerProfile,
  RelicType,
} from '../types/game';
import { CustomChapterTextMap } from '../utils/storage';
import { OperationType, auth, db, googleProvider, handleFirestoreError } from './firebase';

const MAX_DISPLAY_NAME = 60;
const MAX_BOOK_ID = 40;
const MAX_TEXT_LABEL = 60;
const MAX_TEXT_BODY = 15000;
const MAX_BADGE_IDS = 50;
const MAX_CHAPTER_INDEX = 1189;
const MAX_CHAPTER_NUM = 150;
const VALID_RELIC_TYPES: RelicType[] = [
  'golden_scroll',
  'olive_branch',
  'oil_lamp',
  'clay_vessel',
  'bronze_compass',
  'shepherd_harp',
  'pearl_signet',
  'silver_key',
];

export interface CloudUserMeta {
  ownerId: string;
  displayName: string;
  controlMode: ControlMode;
  graphicsQuality: GraphicsQuality;
  soundEnabled: boolean;
  highestUnlockedGlobalIndex: number;
  lastVisitedBookId: string;
  lastVisitedChapter: number;
  unlockedBadgeIds: string[];
  syncVersion: number;
}

export interface MergedSyncResult {
  profile: PlayerProfile;
  chapterTexts: CustomChapterTextMap;
  syncVersion: number;
}

function clampInt(value: number, min: number, max: number): number {
  const n = Math.round(Number.isFinite(value) ? value : min);
  return Math.max(min, Math.min(max, n));
}

function sanitizeDisplayName(raw: string | null | undefined): string {
  const cleaned = (raw ?? 'Traveler').trim();
  return (cleaned || 'Traveler').slice(0, MAX_DISPLAY_NAME);
}

function sanitizeBookId(raw: string | null | undefined): string {
  const cleaned = (raw ?? 'genesis').toLowerCase().replace(/[^a-z0-9\-]/g, '');
  return (cleaned || 'genesis').slice(0, MAX_BOOK_ID);
}

function sanitizeTimestampStr(raw: string | null | undefined): string {
  const iso = raw && raw.length >= 10 ? raw : new Date().toISOString();
  return iso.slice(0, 40);
}

function sanitizeBadgeIds(profile: PlayerProfile): string[] {
  return Object.keys(profile.unlockedBadges ?? {})
    .filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 60)
    .slice(0, MAX_BADGE_IDS);
}

function sanitizeRelicType(raw: unknown): RelicType {
  return typeof raw === 'string' && VALID_RELIC_TYPES.includes(raw as RelicType)
    ? (raw as RelicType)
    : 'golden_scroll';
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutAccount(): Promise<void> {
  await signOut(auth);
}

export async function fetchCloudSnapshot(uid: string): Promise<{
  meta: CloudUserMeta | null;
  completedChapters: Record<number, ChapterCompletionRecord>;
  collectedRelics: Record<number, CollectedRelicRecord>;
  chapterTexts: CustomChapterTextMap;
}> {
  const userPath = `users/${uid}`;
  let meta: CloudUserMeta | null = null;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (snap.exists()) {
      const data = snap.data() as CloudUserMeta;
      meta = {
        ownerId: uid,
        displayName: sanitizeDisplayName(data.displayName),
        controlMode: data.controlMode === 'android' ? 'android' : 'pc',
        graphicsQuality: data.graphicsQuality === 'pc-high' ? 'pc-high' : 'mobile-lite',
        soundEnabled: data.soundEnabled !== false,
        highestUnlockedGlobalIndex: clampInt(data.highestUnlockedGlobalIndex, 1, MAX_CHAPTER_INDEX),
        lastVisitedBookId: sanitizeBookId(data.lastVisitedBookId),
        lastVisitedChapter: clampInt(data.lastVisitedChapter, 1, MAX_CHAPTER_NUM),
        unlockedBadgeIds: Array.isArray(data.unlockedBadgeIds) ? data.unlockedBadgeIds.slice(0, MAX_BADGE_IDS) : [],
        syncVersion: Math.max(1, Math.round(Number(data.syncVersion) || 1)),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  const completedChapters: Record<number, ChapterCompletionRecord> = {};
  const chaptersPath = `users/${uid}/completedChapters`;
  try {
    const q = query(
      collection(db, 'users', uid, 'completedChapters'),
      where('ownerId', '==', uid),
      limit(1200)
    );
    const docs = await getDocs(q);
    docs.forEach((d) => {
      const data = d.data();
      const idx = clampInt(Number(data.globalIndex), 1, MAX_CHAPTER_INDEX);
      const total = clampInt(Number(data.quizTotal), 1, 20);
      const score = clampInt(Number(data.quizScore), 0, total);
      completedChapters[idx] = {
        completedAt: sanitizeTimestampStr(typeof data.completedAt === 'string' ? data.completedAt : undefined),
        quizScore: score,
        quizTotal: total,
        attempts: clampInt(Number(data.attempts), 1, 10000),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, chaptersPath);
  }

  const collectedRelics: Record<number, CollectedRelicRecord> = {};
  const relicsPath = `users/${uid}/collectedRelics`;
  try {
    const q = query(
      collection(db, 'users', uid, 'collectedRelics'),
      where('ownerId', '==', uid),
      limit(1200)
    );
    const docs = await getDocs(q);
    docs.forEach((d) => {
      const data = d.data();
      const idx = clampInt(Number(data.globalIndex), 1, MAX_CHAPTER_INDEX);
      collectedRelics[idx] = {
        relicType: sanitizeRelicType(data.relicType),
        foundAt: sanitizeTimestampStr(typeof data.foundAt === 'string' ? data.foundAt : undefined),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, relicsPath);
  }

  const chapterTexts: CustomChapterTextMap = {};
  const textsPath = `users/${uid}/chapterTexts`;
  try {
    const q = query(
      collection(db, 'users', uid, 'chapterTexts'),
      where('ownerId', '==', uid),
      limit(500)
    );
    const docs = await getDocs(q);
    docs.forEach((d) => {
      const data = d.data();
      const idx = clampInt(Number(data.globalIndex), 1, MAX_CHAPTER_INDEX);
      if (typeof data.text === 'string' && data.text.trim().length > 0) {
        chapterTexts[idx] = {
          text: data.text.slice(0, MAX_TEXT_BODY),
          label: (typeof data.label === 'string' ? data.label : 'Added Text').slice(0, MAX_TEXT_LABEL),
          updatedAt: new Date().toISOString(),
        };
      }
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, textsPath);
  }

  return { meta, completedChapters, collectedRelics, chapterTexts };
}

function mergeProgress(
  localProfile: PlayerProfile,
  localTexts: CustomChapterTextMap,
  cloud: Awaited<ReturnType<typeof fetchCloudSnapshot>>,
  fallbackName: string
): {
  mergedProfile: PlayerProfile;
  mergedTexts: CustomChapterTextMap;
  chaptersToPush: number[];
  relicsToPush: number[];
  textsToPush: number[];
  needsMetaWrite: boolean;
} {
  const mergedChapters: Record<number, ChapterCompletionRecord> = {
    ...cloud.completedChapters,
  };
  const chaptersToPush: number[] = [];

  for (const [key, localRec] of Object.entries(localProfile.completedChapters ?? {})) {
    const idx = Number(key);
    if (!Number.isInteger(idx) || idx < 1 || idx > MAX_CHAPTER_INDEX) continue;
    const cloudRec = cloud.completedChapters[idx];
    if (!cloudRec) {
      mergedChapters[idx] = localRec;
      chaptersToPush.push(idx);
    } else if (
      localRec.quizScore > cloudRec.quizScore ||
      localRec.attempts > cloudRec.attempts
    ) {
      mergedChapters[idx] = {
        completedAt:
          localRec.completedAt > cloudRec.completedAt ? localRec.completedAt : cloudRec.completedAt,
        quizScore: Math.max(localRec.quizScore, cloudRec.quizScore),
        quizTotal: Math.max(localRec.quizTotal, cloudRec.quizTotal),
        attempts: Math.max(localRec.attempts, cloudRec.attempts),
      };
      chaptersToPush.push(idx);
    }
  }

  const mergedRelics: Record<number, CollectedRelicRecord> = {
    ...cloud.collectedRelics,
  };
  const relicsToPush: number[] = [];

  for (const [key, localRelic] of Object.entries(localProfile.collectedRelics ?? {})) {
    const idx = Number(key);
    if (!Number.isInteger(idx) || idx < 1 || idx > MAX_CHAPTER_INDEX) continue;
    if (!cloud.collectedRelics[idx]) {
      mergedRelics[idx] = localRelic;
      relicsToPush.push(idx);
    }
  }

  const mergedTexts: CustomChapterTextMap = {
    ...cloud.chapterTexts,
  };
  const textsToPush: number[] = [];

  for (const [key, localNote] of Object.entries(localTexts ?? {})) {
    const idx = Number(key);
    if (!Number.isInteger(idx) || idx < 1 || idx > MAX_CHAPTER_INDEX) continue;
    if (!localNote?.text?.trim()) continue;
    if (!cloud.chapterTexts[idx]) {
      mergedTexts[idx] = localNote;
      textsToPush.push(idx);
    }
  }

  const highestFromChapters = Object.keys(mergedChapters).reduce(
    (max, k) => Math.max(max, Math.min(MAX_CHAPTER_INDEX, Number(k) + 1)),
    1
  );
  const highestUnlocked = clampInt(
    Math.max(
      localProfile.highestUnlockedGlobalIndex || 1,
      cloud.meta?.highestUnlockedGlobalIndex || 1,
      highestFromChapters
    ),
    1,
    MAX_CHAPTER_INDEX
  );

  const cloudHasProgress = Boolean(cloud.meta);
  const baseProfile: PlayerProfile = {
    ...localProfile,
    name: sanitizeDisplayName(
      cloud.meta?.displayName || fallbackName || localProfile.name
    ),
    controlMode: localProfile.controlMode,
    graphicsQuality: localProfile.graphicsQuality,
    soundEnabled: cloudHasProgress ? cloud.meta!.soundEnabled : localProfile.soundEnabled,
    highestUnlockedGlobalIndex: highestUnlocked,
    completedChapters: mergedChapters,
    collectedRelics: mergedRelics,
    unlockedBadges: { ...(localProfile.unlockedBadges ?? {}) },
    lastVisitedBookId: sanitizeBookId(
      cloudHasProgress && highestUnlocked > (localProfile.highestUnlockedGlobalIndex || 1)
        ? cloud.meta!.lastVisitedBookId
        : localProfile.lastVisitedBookId
    ),
    lastVisitedChapter: clampInt(
      cloudHasProgress && highestUnlocked > (localProfile.highestUnlockedGlobalIndex || 1)
        ? cloud.meta!.lastVisitedChapter
        : localProfile.lastVisitedChapter,
      1,
      MAX_CHAPTER_NUM
    ),
    lastActiveAt: new Date().toISOString(),
  };

  // Re-evaluate badges deterministically across merged chapters + relics + quiz scores
  const { profile: evaluated } = evaluateAndUnlockBadges(baseProfile);

  const needsMetaWrite =
    !cloud.meta ||
    chaptersToPush.length > 0 ||
    relicsToPush.length > 0 ||
    textsToPush.length > 0 ||
    highestUnlocked > (cloud.meta.highestUnlockedGlobalIndex || 1) ||
    sanitizeBadgeIds(evaluated).length > (cloud.meta.unlockedBadgeIds?.length ?? 0);

  return {
    mergedProfile: evaluated,
    mergedTexts,
    chaptersToPush,
    relicsToPush,
    textsToPush,
    needsMetaWrite,
  };
}

export async function loadAndMergeCloudState(
  user: User,
  localProfile: PlayerProfile,
  localTexts: CustomChapterTextMap
): Promise<MergedSyncResult> {
  const uid = user.uid;
  const cloud = await fetchCloudSnapshot(uid);
  const {
    mergedProfile,
    mergedTexts,
    chaptersToPush,
    relicsToPush,
    textsToPush,
    needsMetaWrite,
  } = mergeProgress(localProfile, localTexts, cloud, user.displayName || localProfile.name);

  let nextSyncVersion = cloud.meta?.syncVersion ?? 1;
  const badgeIds = sanitizeBadgeIds(mergedProfile);
  const userRef = doc(db, 'users', uid);

  // Step 1: Ensure parent users/{uid} exists FIRST so Master Gate rules succeed on subcollections
  if (!cloud.meta) {
    nextSyncVersion = 1;
    try {
      await setDoc(userRef, {
        ownerId: uid,
        displayName: sanitizeDisplayName(mergedProfile.name),
        controlMode: mergedProfile.controlMode,
        graphicsQuality: mergedProfile.graphicsQuality,
        soundEnabled: mergedProfile.soundEnabled,
        highestUnlockedGlobalIndex: clampInt(mergedProfile.highestUnlockedGlobalIndex, 1, MAX_CHAPTER_INDEX),
        lastVisitedBookId: sanitizeBookId(mergedProfile.lastVisitedBookId),
        lastVisitedChapter: clampInt(mergedProfile.lastVisitedChapter, 1, MAX_CHAPTER_NUM),
        unlockedBadgeIds: badgeIds,
        syncVersion: nextSyncVersion,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${uid}`);
    }
  } else if (needsMetaWrite) {
    nextSyncVersion = (cloud.meta.syncVersion ?? 1) + 1;
    try {
      await updateDoc(userRef, {
        displayName: sanitizeDisplayName(mergedProfile.name),
        controlMode: mergedProfile.controlMode,
        graphicsQuality: mergedProfile.graphicsQuality,
        soundEnabled: mergedProfile.soundEnabled,
        highestUnlockedGlobalIndex: clampInt(mergedProfile.highestUnlockedGlobalIndex, 1, MAX_CHAPTER_INDEX),
        lastVisitedBookId: sanitizeBookId(mergedProfile.lastVisitedBookId),
        lastVisitedChapter: clampInt(mergedProfile.lastVisitedChapter, 1, MAX_CHAPTER_NUM),
        unlockedBadgeIds: badgeIds,
        syncVersion: nextSyncVersion,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
    }
  }

  // Step 2: Push any local-only or higher-score records in bounded write batches (<= 400 ops)
  type Op = () => void;
  let batch = writeBatch(db);
  let opCount = 0;

  const commitBatchIfNeeded = async (force = false) => {
    if (opCount > 0 && (force || opCount >= 400)) {
      try {
        await batch.commit();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
      }
      batch = writeBatch(db);
      opCount = 0;
    }
  };

  const queueOp = async (fn: Op) => {
    fn();
    opCount += 1;
    if (opCount >= 400) {
      await commitBatchIfNeeded(true);
    }
  };

  for (const idx of chaptersToPush) {
    const rec = mergedProfile.completedChapters[idx];
    if (!rec) continue;
    const total = clampInt(rec.quizTotal, 1, 20);
    const score = clampInt(rec.quizScore, 0, total);
    const isExisting = Boolean(cloud.completedChapters[idx]);
    const ref = doc(db, 'users', uid, 'completedChapters', `ch_${idx}`);
    await queueOp(() => {
      if (isExisting) {
        batch.update(ref, {
          quizScore: score,
          quizTotal: total,
          attempts: clampInt(rec.attempts, 1, 10000),
          completedAt: sanitizeTimestampStr(rec.completedAt),
          updatedAt: serverTimestamp(),
        });
      } else {
        batch.set(ref, {
          ownerId: uid,
          globalIndex: idx,
          quizScore: score,
          quizTotal: total,
          attempts: clampInt(rec.attempts, 1, 10000),
          completedAt: sanitizeTimestampStr(rec.completedAt),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    });
  }

  for (const idx of relicsToPush) {
    const rel = mergedProfile.collectedRelics[idx];
    if (!rel) continue;
    const ref = doc(db, 'users', uid, 'collectedRelics', `rel_${idx}`);
    await queueOp(() => {
      batch.set(ref, {
        ownerId: uid,
        globalIndex: idx,
        relicType: sanitizeRelicType(rel.relicType),
        foundAt: sanitizeTimestampStr(rel.foundAt),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  }

  for (const idx of textsToPush) {
    const note = mergedTexts[idx];
    if (!note?.text?.trim()) continue;
    const ref = doc(db, 'users', uid, 'chapterTexts', `txt_${idx}`);
    await queueOp(() => {
      batch.set(ref, {
        ownerId: uid,
        globalIndex: idx,
        label: (note.label || 'Added Text').trim().slice(0, MAX_TEXT_LABEL) || 'Added Text',
        text: note.text.trim().slice(0, MAX_TEXT_BODY),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  }

  await commitBatchIfNeeded(true);

  return {
    profile: mergedProfile,
    chapterTexts: mergedTexts,
    syncVersion: nextSyncVersion,
  };
}

export async function pushChapterCompletion(
  uid: string,
  globalIndex: number,
  record: ChapterCompletionRecord,
  profile: PlayerProfile
): Promise<void> {
  const idx = clampInt(globalIndex, 1, MAX_CHAPTER_INDEX);
  const total = clampInt(record.quizTotal, 1, 20);
  const score = clampInt(record.quizScore, 0, total);
  const chRef = doc(db, 'users', uid, 'completedChapters', `ch_${idx}`);
  const chPath = `users/${uid}/completedChapters/ch_${idx}`;

  try {
    const existingSnap = await getDoc(chRef);
    if (existingSnap.exists()) {
      await updateDoc(chRef, {
        quizScore: score,
        quizTotal: total,
        attempts: clampInt(record.attempts, 1, 10000),
        completedAt: sanitizeTimestampStr(record.completedAt),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(chRef, {
        ownerId: uid,
        globalIndex: idx,
        quizScore: score,
        quizTotal: total,
        attempts: clampInt(record.attempts, 1, 10000),
        completedAt: sanitizeTimestampStr(record.completedAt),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, chPath);
  }

  await bumpUserSummary(uid, profile);
}

export async function pushRelicCollected(
  uid: string,
  globalIndex: number,
  record: CollectedRelicRecord,
  profile: PlayerProfile
): Promise<void> {
  const idx = clampInt(globalIndex, 1, MAX_CHAPTER_INDEX);
  const relRef = doc(db, 'users', uid, 'collectedRelics', `rel_${idx}`);
  const relPath = `users/${uid}/collectedRelics/rel_${idx}`;

  try {
    const existingSnap = await getDoc(relRef);
    if (!existingSnap.exists()) {
      await setDoc(relRef, {
        ownerId: uid,
        globalIndex: idx,
        relicType: sanitizeRelicType(record.relicType),
        foundAt: sanitizeTimestampStr(record.foundAt),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, relPath);
  }

  await bumpUserSummary(uid, profile);
}

export async function pushChapterTextNote(
  uid: string,
  globalIndex: number,
  text: string,
  label: string
): Promise<void> {
  const idx = clampInt(globalIndex, 1, MAX_CHAPTER_INDEX);
  const noteRef = doc(db, 'users', uid, 'chapterTexts', `txt_${idx}`);
  const notePath = `users/${uid}/chapterTexts/txt_${idx}`;
  const trimmed = text.trim();

  try {
    if (!trimmed) {
      await deleteDoc(noteRef);
    } else {
      const existingSnap = await getDoc(noteRef);
      if (existingSnap.exists()) {
        await updateDoc(noteRef, {
          label: (label || 'Added Text').trim().slice(0, MAX_TEXT_LABEL) || 'Added Text',
          text: trimmed.slice(0, MAX_TEXT_BODY),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(noteRef, {
          ownerId: uid,
          globalIndex: idx,
          label: (label || 'Added Text').trim().slice(0, MAX_TEXT_LABEL) || 'Added Text',
          text: trimmed.slice(0, MAX_TEXT_BODY),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, notePath);
  }

  try {
    await updateDoc(doc(db, 'users', uid), {
      syncVersion: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function bumpUserSummary(uid: string, profile: PlayerProfile): Promise<void> {
  const userPath = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: sanitizeDisplayName(profile.name),
      controlMode: profile.controlMode,
      graphicsQuality: profile.graphicsQuality,
      soundEnabled: profile.soundEnabled,
      highestUnlockedGlobalIndex: clampInt(profile.highestUnlockedGlobalIndex, 1, MAX_CHAPTER_INDEX),
      lastVisitedBookId: sanitizeBookId(profile.lastVisitedBookId),
      lastVisitedChapter: clampInt(profile.lastVisitedChapter, 1, MAX_CHAPTER_NUM),
      unlockedBadgeIds: sanitizeBadgeIds(profile),
      syncVersion: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function resetCloudProgress(uid: string, profile: PlayerProfile): Promise<void> {
  const chaptersPath = `users/${uid}/completedChapters`;
  try {
    const chQuery = query(
      collection(db, 'users', uid, 'completedChapters'),
      where('ownerId', '==', uid),
      limit(1200)
    );
    const relQuery = query(
      collection(db, 'users', uid, 'collectedRelics'),
      where('ownerId', '==', uid),
      limit(1200)
    );
    const [chDocs, relDocs] = await Promise.all([getDocs(chQuery), getDocs(relQuery)]);
    const allRefs = [...chDocs.docs.map((d) => d.ref), ...relDocs.docs.map((d) => d.ref)];
    for (let i = 0; i < allRefs.length; i += 400) {
      const batch = writeBatch(db);
      allRefs.slice(i, i + 400).forEach((ref) => batch.delete(ref));
      await batch.commit();
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, chaptersPath);
  }

  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: sanitizeDisplayName(profile.name),
      controlMode: profile.controlMode,
      graphicsQuality: profile.graphicsQuality,
      soundEnabled: profile.soundEnabled,
      highestUnlockedGlobalIndex: 1,
      lastVisitedBookId: 'genesis',
      lastVisitedChapter: 1,
      unlockedBadgeIds: [],
      syncVersion: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `users/${uid}`);
  }
}

export function subscribeCloudUserMeta(
  uid: string,
  onRemoteUpdate: (meta: CloudUserMeta) => void,
  onError: (err: unknown) => void
): () => void {
  const userRef = doc(db, 'users', uid);
  return onSnapshot(
    userRef,
    (snap) => {
      if (!snap.exists() || snap.metadata.hasPendingWrites) return;
      const data = snap.data() as CloudUserMeta;
      onRemoteUpdate({
        ownerId: uid,
        displayName: sanitizeDisplayName(data.displayName),
        controlMode: data.controlMode === 'android' ? 'android' : 'pc',
        graphicsQuality: data.graphicsQuality === 'pc-high' ? 'pc-high' : 'mobile-lite',
        soundEnabled: data.soundEnabled !== false,
        highestUnlockedGlobalIndex: clampInt(data.highestUnlockedGlobalIndex, 1, MAX_CHAPTER_INDEX),
        lastVisitedBookId: sanitizeBookId(data.lastVisitedBookId),
        lastVisitedChapter: clampInt(data.lastVisitedChapter, 1, MAX_CHAPTER_NUM),
        unlockedBadgeIds: Array.isArray(data.unlockedBadgeIds) ? data.unlockedBadgeIds.slice(0, MAX_BADGE_IDS) : [],
        syncVersion: Math.max(1, Math.round(Number(data.syncVersion) || 1)),
      });
    },
    (error) => {
      onError(error);
      try {
        handleFirestoreError(error, OperationType.GET, `users/${uid}`);
      } catch {
        // Error already logged in structured JSON format by handleFirestoreError
      }
    }
  );
}
