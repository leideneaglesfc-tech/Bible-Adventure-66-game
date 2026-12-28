import { useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { BookOpen, Home, Layers, User } from 'lucide-react';
import { BadgeToast, ToastNotice } from './components/BadgeToast';
import { BookSelector } from './components/BookSelector';
import { ChapterSelector } from './components/ChapterSelector';
import { GenesisChapterEngine } from './components/GenesisChapterEngine';
import { MainMenu } from './components/MainMenu';
import {
  CloudAccountInfo,
  CloudSyncStatus,
  ProfilePanel,
} from './components/ProfilePanel';
import { QuizModal } from './components/QuizModal';
import { StoryPreviewPanel } from './components/StoryPreviewPanel';
import { TaskCompleteScreen } from './components/TaskCompleteScreen';
import { TopBar } from './components/TopBar';
import { BADGE_CATALOG, evaluateAndUnlockBadges } from './data/achievements';
import {
  TOTAL_CHAPTERS,
  getBookById,
  getChapterStudyContent,
  getCoordinateByGlobalIndex,
  getGlobalChapterIndex,
} from './data/bibleCatalog';
import { hasCuratedChapterStudy } from './data/chapterQuizzes';
import { SceneManager } from './engine/SceneManager';
import {
  AppSaveData,
  AppScreen,
  BadgeDefinition,
  ControlMode,
  GraphicsQuality,
  PlayerProfile,
  RelicType,
  Testament,
} from './types/game';
import { ambientSoundscapes } from './utils/ambientSoundscapes';
import { soundEngine } from './utils/audio';
import { narrationManager } from './utils/narration';
import {
  bumpUserSummary,
  fetchCloudSnapshot,
  loadAndMergeCloudState,
  pushChapterCompletion,
  pushChapterTextNote,
  pushRelicCollected,
  resetCloudProgress,
  signInWithGoogle,
  signOutAccount,
  subscribeCloudUserMeta,
} from './services/cloudSync';
import { auth } from './services/firebase';
import {
  CustomChapterTextMap,
  createProfile,
  getActiveProfile,
  isChapterUnlocked,
  loadCustomChapterTexts,
  loadSaveData,
  markChapterComplete,
  recordRelicCollected,
  replaceCustomChapterTexts,
  saveAppData,
  saveCustomChapterText,
} from './utils/storage';

export default function App() {
  const [saveData, setSaveData] = useState<AppSaveData>(() => loadSaveData());
  const [chapterTexts, setChapterTexts] = useState<CustomChapterTextMap>(() =>
    loadCustomChapterTexts()
  );
  const [screen, setScreen] = useState<AppScreen>('menu');
  const [selectedTestament, setSelectedTestament] = useState<Testament>('OT');
  const [selectedBookId, setSelectedBookId] = useState<string>('genesis');
  const [activeChapter, setActiveChapter] = useState<number>(1);
  const [lastQuizResult, setLastQuizResult] = useState<{
    globalIndex: number;
    score: number;
    total: number;
  } | null>(null);
  const [lastUnlockedBadges, setLastUnlockedBadges] = useState<BadgeDefinition[]>([]);
  const [toastNotice, setToastNotice] = useState<ToastNotice | null>(null);
  const [cloudUser, setCloudUser] = useState<CloudAccountInfo | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('offline');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);

  const activeProfile = useMemo(() => getActiveProfile(saveData), [saveData]);
  const saveDataRef = useRef(saveData);
  const chapterTextsRef = useRef(chapterTexts);
  const lastSyncedVersionRef = useRef<number>(0);
  const summaryTimerRef = useRef<number | null>(null);

  saveDataRef.current = saveData;
  chapterTextsRef.current = chapterTexts;

  const formatSyncTime = () =>
    new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  const applySyncedProfile = (syncedProfile: PlayerProfile, syncedTexts: CustomChapterTextMap) => {
    setSaveData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId ? syncedProfile : p
      ),
    }));
    setChapterTexts(replaceCustomChapterTexts(syncedTexts));
    setLastSyncedAt(formatSyncTime());
  };

  const scheduleSummaryPush = (uid: string, profile: PlayerProfile) => {
    if (summaryTimerRef.current !== null) {
      window.clearTimeout(summaryTimerRef.current);
    }
    summaryTimerRef.current = window.setTimeout(() => {
      summaryTimerRef.current = null;
      void bumpUserSummary(uid, profile)
        .then(() => {
          setSyncStatus('synced');
          setLastSyncedAt(formatSyncTime());
        })
        .catch(() => {
          setSyncStatus('error');
          setSyncError('Could not save settings to cloud right now.');
        });
    }, 1200);
  };

  useEffect(() => {
    saveAppData(saveData);
  }, [saveData]);

  useEffect(() => {
    soundEngine.setEnabled(activeProfile.soundEnabled);
    ambientSoundscapes.setSoundEnabled(activeProfile.soundEnabled);
  }, [activeProfile.soundEnabled]);

  useEffect(() => {
    return () => {
      if (summaryTimerRef.current !== null) {
        window.clearTimeout(summaryTimerRef.current);
      }
    };
  }, []);

  // Auth readiness gate & initial cross-device merge on sign-in
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (fbUser) => {
      setAuthReady(true);
      if (!fbUser) {
        setCloudUser(null);
        setSyncStatus('offline');
        setSyncError(null);
        lastSyncedVersionRef.current = 0;
        return;
      }

      setCloudUser({
        uid: fbUser.uid,
        email: fbUser.email,
        displayName: fbUser.displayName,
        photoURL: fbUser.photoURL,
      });
      setSyncStatus('syncing');
      setSyncError(null);

      const currentProfile = getActiveProfile(saveDataRef.current);
      const currentTexts = chapterTextsRef.current;
      void loadAndMergeCloudState(fbUser, currentProfile, currentTexts)
        .then((res) => {
          lastSyncedVersionRef.current = res.syncVersion;
          applySyncedProfile(res.profile, res.chapterTexts);
          setSyncStatus('synced');
          setSyncError(null);
        })
        .catch((err) => {
          console.error('Cloud initial merge failed:', err);
          setSyncStatus('error');
          setSyncError('Signed in, but cloud sync could not complete. Try Sync Now.');
        });
    });
    return unsubAuth;
  }, []);

  // Single lightweight listener on users/{uid} to pull updates from other devices
  const cloudUid = cloudUser?.uid;
  useEffect(() => {
    if (!authReady || !cloudUid) return;
    const unsubMeta = subscribeCloudUserMeta(
      cloudUid,
      (remoteMeta) => {
        if (remoteMeta.syncVersion <= lastSyncedVersionRef.current) return;
        lastSyncedVersionRef.current = remoteMeta.syncVersion;
        setSyncStatus('syncing');
        void fetchCloudSnapshot(cloudUid)
          .then((cloud) => {
            const localProfile = getActiveProfile(saveDataRef.current);
            const merged: PlayerProfile = {
              ...localProfile,
              name: remoteMeta.displayName,
              soundEnabled: remoteMeta.soundEnabled,
              highestUnlockedGlobalIndex: remoteMeta.highestUnlockedGlobalIndex,
              lastVisitedBookId: remoteMeta.lastVisitedBookId,
              lastVisitedChapter: remoteMeta.lastVisitedChapter,
              completedChapters: cloud.completedChapters,
              collectedRelics: cloud.collectedRelics,
              unlockedBadges: {},
              lastActiveAt: new Date().toISOString(),
            };
            const { profile: withBadges } = evaluateAndUnlockBadges(merged);
            applySyncedProfile(withBadges, cloud.chapterTexts);
            setSyncStatus('synced');
            setSyncError(null);
          })
          .catch(() => {
            setSyncStatus('error');
            setSyncError('Could not refresh updates from another device.');
          });
      },
      () => {
        setSyncStatus('error');
        setSyncError('Live sync interrupted. Your progress is still saved locally.');
      }
    );
    return unsubMeta;
  }, [authReady, cloudUid]);

  const handleSignInGoogle = async () => {
    setSyncStatus('connecting');
    setSyncError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('popup-closed-by-user')) {
        setSyncError('Sign-in popup was closed before completing.');
      } else if (msg.includes('popup-blocked')) {
        setSyncError('Please allow popups for this site to sign in with Google.');
      } else {
        setSyncError('Google Sign-In could not complete. Please try again.');
      }
      setSyncStatus('offline');
    }
  };

  const handleSignOutGoogle = async () => {
    try {
      await signOutAccount();
      setToastNotice({
        id: `signout_${Date.now()}`,
        eyebrow: 'Account Disconnected',
        title: 'Signed Out',
        subtitle: 'Your progress remains safely saved on this device.',
        icon: 'shield',
        tier: 'bronze',
      });
    } catch {
      setSyncError('Unable to sign out right now.');
    }
  };

  const handleSyncNow = async () => {
    const fbUser = auth.currentUser;
    if (!fbUser) return;
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const currentProfile = getActiveProfile(saveDataRef.current);
      const res = await loadAndMergeCloudState(fbUser, currentProfile, chapterTextsRef.current);
      lastSyncedVersionRef.current = res.syncVersion;
      applySyncedProfile(res.profile, res.chapterTexts);
      setSyncStatus('synced');
    } catch {
      setSyncStatus('error');
      setSyncError('Manual sync failed. Please try again in a moment.');
    }
  };

  const updateActiveProfile = (updater: (p: PlayerProfile) => PlayerProfile) => {
    setSaveData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId ? updater(p) : p
      ),
    }));
  };

  const completedCount = Object.keys(activeProfile.completedChapters).length;

  const handleNavigate = (next: AppScreen) => {
    soundEngine.playClick();
    if (next !== 'playing') {
      SceneManager.releaseAllMedia();
    } else {
      narrationManager.stop();
    }
    setScreen(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const getLastCompletedGlobalIndex = (profile: PlayerProfile): number | null => {
    const entries = Object.entries(profile.completedChapters);
    if (entries.length === 0) return null;
    let bestIdx: number | null = null;
    let bestTime = -1;
    for (const [key, rec] of entries) {
      const idx = Number(key);
      if (!Number.isFinite(idx) || idx < 1 || idx > TOTAL_CHAPTERS) continue;
      const t = rec?.completedAt ? Date.parse(rec.completedAt) : 0;
      const safeTime = Number.isFinite(t) ? t : 0;
      if (
        bestIdx === null ||
        safeTime > bestTime ||
        (safeTime === bestTime && idx > bestIdx)
      ) {
        bestIdx = idx;
        bestTime = safeTime;
      }
    }
    return bestIdx;
  };

  const handlePlayGenesis = () => {
    soundEngine.playClick();
    SceneManager.releaseAllMedia();
    const lastCompleted = getLastCompletedGlobalIndex(activeProfile);
    const target =
      lastCompleted !== null
        ? getCoordinateByGlobalIndex(lastCompleted)
        : { bookId: 'genesis', chapter: 1 };
    setSelectedBookId(target.bookId);
    setActiveChapter(target.chapter);
    updateActiveProfile((p) => ({
      ...p,
      lastVisitedBookId: target.bookId,
      lastVisitedChapter: target.chapter,
      lastActiveAt: new Date().toISOString(),
    }));
    setScreen('playing');
  };

  const handleOpenTestament = (testament: Testament) => {
    soundEngine.playClick();
    SceneManager.releaseAllMedia();
    setSelectedTestament(testament);
    setScreen('books');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectBook = (bookId: string) => {
    soundEngine.playClick();
    SceneManager.releaseAllMedia();
    setSelectedBookId(bookId);
    setScreen('chapters');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleSelectChapter = (
    bookId: string,
    chapter: number,
    mode: 'read' | 'play' = 'read'
  ) => {
    soundEngine.playClick();
    SceneManager.releaseAllMedia();
    const globalIndex = getGlobalChapterIndex(bookId, chapter);
    const unlocked = isChapterUnlocked(activeProfile, globalIndex);
    setSelectedBookId(bookId);
    setActiveChapter(chapter);
    updateActiveProfile((p) => ({
      ...p,
      lastVisitedBookId: bookId,
      lastVisitedChapter: chapter,
      lastActiveAt: new Date().toISOString(),
    }));
    // Clicking any chapter in the Books section opens it directly for reading;
    // TaskCompleteScreen passes mode='play' to continue smoothly in the 3D world.
    if (mode === 'play' && unlocked) {
      setScreen('playing');
    } else {
      setScreen('story_preview');
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleSetControlMode = (mode: ControlMode) => {
    soundEngine.playClick();
    updateActiveProfile((p) => ({ ...p, controlMode: mode }));
  };

  const handleSetGraphicsQuality = (quality: GraphicsQuality) => {
    soundEngine.playClick();
    updateActiveProfile((p) => ({ ...p, graphicsQuality: quality }));
  };

  const handleToggleSound = () => {
    const next = { ...activeProfile, soundEnabled: !activeProfile.soundEnabled };
    updateActiveProfile((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
    if (cloudUser?.uid) scheduleSummaryPush(cloudUser.uid, next);
  };

  const handleCollectRelic = (relicType: RelicType, relicName: string) => {
    const globalIndex = getGlobalChapterIndex(selectedBookId, activeChapter);
    const { profile: updated, isNew, newlyUnlocked } = recordRelicCollected(
      activeProfile,
      globalIndex,
      relicType
    );
    if (!isNew) return;
    setSaveData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === prev.activeProfileId ? updated : p)),
    }));
    if (cloudUser?.uid && updated.collectedRelics[globalIndex]) {
      lastSyncedVersionRef.current += 1;
      setSyncStatus('syncing');
      void pushRelicCollected(
        cloudUser.uid,
        globalIndex,
        updated.collectedRelics[globalIndex],
        updated
      )
        .then(() => {
          setSyncStatus('synced');
          setLastSyncedAt(formatSyncTime());
        })
        .catch(() => {
          setSyncStatus('error');
          setSyncError('Relic saved locally, but cloud sync failed.');
        });
    }
    if (newlyUnlocked.length > 0) {
      const first = newlyUnlocked[0];
      setToastNotice({
        id: `badge_${first.id}_${Date.now()}`,
        eyebrow: `Badge Unlocked · Found ${relicName}`,
        title: first.title,
        subtitle: first.description,
        icon: first.icon,
        tier: first.tier,
      });
    } else {
      setToastNotice({
        id: `relic_${globalIndex}_${Date.now()}`,
        eyebrow: 'Hidden Collectible Found',
        title: relicName,
        subtitle: `Saved to your collection (${Object.keys(updated.collectedRelics).length} total relics found).`,
        icon: 'gem',
        tier: 'gold',
      });
    }
  };

  const handleQuizPass = (score: number, total: number) => {
    const globalIndex = getGlobalChapterIndex(selectedBookId, activeChapter);
    const withChapter = markChapterComplete(
      activeProfile,
      globalIndex,
      score,
      total,
      TOTAL_CHAPTERS
    );
    const { profile: withBadges } = evaluateAndUnlockBadges(withChapter);
    const prevKeys = new Set(Object.keys(activeProfile.unlockedBadges ?? {}));
    const newlyUnlockedIds = Object.keys(withBadges.unlockedBadges ?? {}).filter(
      (id) => !prevKeys.has(id)
    );
    const newlyUnlocked = newlyUnlockedIds
      .map((id) => BADGE_CATALOG.find((b) => b.id === id))
      .filter((b): b is BadgeDefinition => Boolean(b));

    setSaveData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === prev.activeProfileId ? withBadges : p)),
    }));
    if (cloudUser?.uid && withBadges.completedChapters[globalIndex]) {
      lastSyncedVersionRef.current += 1;
      setSyncStatus('syncing');
      void pushChapterCompletion(
        cloudUser.uid,
        globalIndex,
        withBadges.completedChapters[globalIndex],
        withBadges
      )
        .then(() => {
          setSyncStatus('synced');
          setLastSyncedAt(formatSyncTime());
        })
        .catch(() => {
          setSyncStatus('error');
          setSyncError('Chapter saved locally, but cloud sync failed.');
        });
    }
    setLastQuizResult({ globalIndex, score, total });
    setLastUnlockedBadges(newlyUnlocked);
    if (newlyUnlocked.length > 0) {
      const first = newlyUnlocked[0];
      setToastNotice({
        id: `badge_quiz_${first.id}_${Date.now()}`,
        eyebrow: newlyUnlocked.length > 1 ? `${newlyUnlocked.length} Badges Unlocked` : 'Badge Unlocked',
        title: first.title,
        subtitle: first.description,
        icon: first.icon,
        tier: first.tier,
      });
    }
    SceneManager.releaseAllMedia();
    soundEngine.playTaskComplete();
    setScreen('complete');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCreateProfile = (name: string) => {
    const created = createProfile(name, activeProfile.controlMode);
    setSaveData((prev) => ({
      activeProfileId: created.id,
      profiles: [...prev.profiles, created],
    }));
    soundEngine.playClick();
  };

  const handleSelectProfile = (id: string) => {
    setSaveData((prev) => ({ ...prev, activeProfileId: id }));
    soundEngine.playClick();
  };

  const handleDeleteProfile = (id: string) => {
    setSaveData((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const nextProfiles = prev.profiles.filter((p) => p.id !== id);
      const nextActive =
        prev.activeProfileId === id ? nextProfiles[0].id : prev.activeProfileId;
      return { activeProfileId: nextActive, profiles: nextProfiles };
    });
    soundEngine.playClick();
  };

  const handleResetProgress = (id: string) => {
    const isResettingActive = id === activeProfile.id;
    const resetProfile: PlayerProfile = {
      ...activeProfile,
      highestUnlockedGlobalIndex: 1,
      completedChapters: {},
      collectedRelics: {},
      unlockedBadges: {},
      lastVisitedBookId: 'genesis',
      lastVisitedChapter: 1,
      lastActiveAt: new Date().toISOString(),
    };
    setSaveData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === id
          ? {
              ...p,
              highestUnlockedGlobalIndex: 1,
              completedChapters: {},
              collectedRelics: {},
              unlockedBadges: {},
              lastVisitedBookId: 'genesis',
              lastVisitedChapter: 1,
              lastActiveAt: new Date().toISOString(),
            }
          : p
      ),
    }));
    if (isResettingActive && cloudUser?.uid) {
      lastSyncedVersionRef.current += 1;
      setSyncStatus('syncing');
      void resetCloudProgress(cloudUser.uid, resetProfile)
        .then(() => {
          setSyncStatus('synced');
          setLastSyncedAt(formatSyncTime());
        })
        .catch(() => {
          setSyncStatus('error');
          setSyncError('Progress reset locally, but cloud reset failed.');
        });
    }
    soundEngine.playClick();
  };

  const handleSaveChapterText = (globalIndex: number, text: string, label: string) => {
    setChapterTexts(saveCustomChapterText(globalIndex, text, label));
    if (cloudUser?.uid) {
      lastSyncedVersionRef.current += 1;
      setSyncStatus('syncing');
      void pushChapterTextNote(cloudUser.uid, globalIndex, text, label)
        .then(() => {
          setSyncStatus('synced');
          setLastSyncedAt(formatSyncTime());
        })
        .catch(() => {
          setSyncStatus('error');
          setSyncError('Note saved locally, but cloud sync failed.');
        });
    }
    soundEngine.playClick();
  };

  const handleClearChapterText = (globalIndex: number) => {
    setChapterTexts(saveCustomChapterText(globalIndex, '', ''));
    if (cloudUser?.uid) {
      lastSyncedVersionRef.current += 1;
      setSyncStatus('syncing');
      void pushChapterTextNote(cloudUser.uid, globalIndex, '', '')
        .then(() => {
          setSyncStatus('synced');
          setLastSyncedAt(formatSyncTime());
        })
        .catch(() => {
          setSyncStatus('error');
          setSyncError('Note cleared locally, but cloud sync failed.');
        });
    }
    soundEngine.playClick();
  };

  const activeGlobalIndex = getGlobalChapterIndex(selectedBookId, activeChapter);

  // Unified full-screen 3D world across ALL 66 books / 1,189 chapters
  if (screen === 'playing') {
    return (
      <>
        <BadgeToast notice={toastNotice} onDismiss={() => setToastNotice(null)} />
        <GenesisChapterEngine
          bookId={selectedBookId}
          chapter={activeChapter}
          controlMode={activeProfile.controlMode}
          graphicsQuality={activeProfile.graphicsQuality}
          soundEnabled={activeProfile.soundEnabled}
          savedChapterText={chapterTexts[activeGlobalIndex]}
          relicCollected={Boolean(activeProfile.collectedRelics?.[activeGlobalIndex])}
          onCollectRelic={handleCollectRelic}
          onSaveChapterText={(text, label) =>
            handleSaveChapterText(activeGlobalIndex, text, label)
          }
          onClearChapterText={() => handleClearChapterText(activeGlobalIndex)}
          onToggleControlMode={handleSetControlMode}
          onToggleGraphicsQuality={handleSetGraphicsQuality}
          onToggleSound={handleToggleSound}
          onExit={() => handleNavigate('chapters')}
          onStartQuiz={() => {
            SceneManager.releaseAllMedia();
            soundEngine.playClick();
            setScreen('quiz');
          }}
        />
      </>
    );
  }

  const activeStudy = getChapterStudyContent(selectedBookId, activeChapter);
  const completedCoord = lastQuizResult
    ? getCoordinateByGlobalIndex(lastQuizResult.globalIndex)
    : getCoordinateByGlobalIndex(1);
  const nextCoord =
    lastQuizResult && lastQuizResult.globalIndex < TOTAL_CHAPTERS
      ? getCoordinateByGlobalIndex(lastQuizResult.globalIndex + 1)
      : null;

  return (
    <div className="min-h-screen bg-[#0e1117] text-[#f5f0e6]">
      <BadgeToast notice={toastNotice} onDismiss={() => setToastNotice(null)} />
      <TopBar
        currentScreen={screen}
        onNavigate={handleNavigate}
        onPlayGenesis={handlePlayGenesis}
        hasStarted={completedCount > 0}
      />

      {screen === 'menu' && (
        <MainMenu
          profile={activeProfile}
          completedCount={completedCount}
          resumeTargetLabel={(() => {
            const last = getLastCompletedGlobalIndex(activeProfile);
            if (last === null) return null;
            const c = getCoordinateByGlobalIndex(last);
            return `${c.bookName} ${c.chapter}`;
          })()}
          cloudEmail={cloudUser?.email || cloudUser?.displayName || null}
          onPlayGenesis={handlePlayGenesis}
          onOpenTestament={handleOpenTestament}
          onOpenChapters={() => handleNavigate('chapters')}
          onOpenBadges={() => {
            handleNavigate('profile');
            window.setTimeout(() => {
              document.getElementById('badges-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 60);
          }}
          onOpenSync={() => {
            handleNavigate('profile');
            window.setTimeout(() => {
              document.getElementById('cloud-sync-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 60);
          }}
          onSetControlMode={handleSetControlMode}
          onSetGraphicsQuality={handleSetGraphicsQuality}
        />
      )}

      {screen === 'books' && (
        <BookSelector
          profile={activeProfile}
          initialTestament={selectedTestament}
          onChangeTestament={setSelectedTestament}
          onSelectBook={handleSelectBook}
        />
      )}

      {screen === 'chapters' && (
        <ChapterSelector
          profile={activeProfile}
          selectedBookId={selectedBookId}
          onChangeBook={setSelectedBookId}
          onSelectChapter={handleSelectChapter}
          onBackToBooks={() => handleNavigate('books')}
        />
      )}

      {screen === 'story_preview' && (
        <StoryPreviewPanel
          profile={activeProfile}
          bookId={selectedBookId}
          chapter={activeChapter}
          savedChapterText={chapterTexts[activeGlobalIndex]}
          onSaveChapterText={handleSaveChapterText}
          onClearChapterText={handleClearChapterText}
          onSelectChapter={handleSelectChapter}
          onBack={() => handleNavigate('chapters')}
          onLaunch3D={() => {
            SceneManager.releaseAllMedia();
            soundEngine.playClick();
            setScreen('playing');
          }}
          onStartQuiz={() => {
            SceneManager.releaseAllMedia();
            soundEngine.playClick();
            setScreen('quiz');
          }}
        />
      )}

      {screen === 'quiz' && (
        <QuizModal
          key={`${selectedBookId}-${activeChapter}-${activeGlobalIndex}`}
          title={activeStudy.title}
          nkjvRef={activeStudy.nkjvRef}
          questions={activeStudy.quiz}
          bookId={selectedBookId}
          bookName={getBookById(selectedBookId).name}
          chapter={activeChapter}
          useDynamicScriptureQuiz={!hasCuratedChapterStudy(selectedBookId, activeChapter)}
          onCancel={() => {
            SceneManager.releaseAllMedia();
            setScreen('playing');
          }}
          onPass={handleQuizPass}
        />
      )}

      {screen === 'complete' && lastQuizResult && (
        <TaskCompleteScreen
          completedCoord={completedCoord}
          nextCoord={nextCoord}
          quizScore={lastQuizResult.score}
          quizTotal={lastQuizResult.total}
          completedTotal={completedCount}
          totalChapters={TOTAL_CHAPTERS}
          newlyUnlockedBadges={lastUnlockedBadges}
          onNextChapter={() => {
            if (nextCoord) {
              handleSelectChapter(nextCoord.bookId, nextCoord.chapter, 'play');
            }
          }}
          onReplay={() =>
            handleSelectChapter(completedCoord.bookId, completedCoord.chapter, 'play')
          }
          onOpenChapters={() => handleNavigate('chapters')}
        />
      )}

      {screen === 'profile' && (
        <ProfilePanel
          profiles={saveData.profiles}
          activeProfile={activeProfile}
          cloudUser={cloudUser}
          syncStatus={syncStatus}
          syncError={syncError}
          lastSyncedAt={lastSyncedAt}
          onSignInGoogle={() => void handleSignInGoogle()}
          onSignOutGoogle={() => void handleSignOutGoogle()}
          onSyncNow={() => void handleSyncNow()}
          onSelectProfile={handleSelectProfile}
          onCreateProfile={handleCreateProfile}
          onDeleteProfile={handleDeleteProfile}
          onResetProgress={handleResetProgress}
          onSetControlMode={handleSetControlMode}
          onSetGraphicsQuality={handleSetGraphicsQuality}
          onToggleSound={handleToggleSound}
        />
      )}

      {/* Compact mobile navigation bar (Android thumb reach, <15% viewport height) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-[#f5f0e6]/10 bg-[#0e1117]/95 md:hidden"
      >
        {(
          [
            { label: 'Home', screen: 'menu' as AppScreen, Icon: Home },
            { label: 'Books', screen: 'books' as AppScreen, Icon: BookOpen },
            { label: 'Chapters', screen: 'chapters' as AppScreen, Icon: Layers },
            { label: 'Profile', screen: 'profile' as AppScreen, Icon: User },
          ] as const
        ).map(({ label, screen: target, Icon }) => {
          const active = screen === target;
          return (
            <button
              key={target}
              type="button"
              onClick={() => handleNavigate(target)}
              className={`flex flex-1 cursor-pointer flex-col items-center justify-center gap-0.5 py-1 text-[11px] font-medium ${
                active ? 'text-[#d4a853]' : 'text-[#b5ae9e]'
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
