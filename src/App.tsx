import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Home, Layers, User } from 'lucide-react';
import { BookSelector } from './components/BookSelector';
import { ChapterSelector } from './components/ChapterSelector';
import { GenesisChapterEngine } from './components/GenesisChapterEngine';
import { MainMenu } from './components/MainMenu';
import { ProfilePanel } from './components/ProfilePanel';
import { QuizModal } from './components/QuizModal';
import { StoryPreviewPanel } from './components/StoryPreviewPanel';
import { TaskCompleteScreen } from './components/TaskCompleteScreen';
import { TopBar } from './components/TopBar';
import {
  TOTAL_CHAPTERS,
  getChapterStudyContent,
  getCoordinateByGlobalIndex,
  getGlobalChapterIndex,
} from './data/bibleCatalog';
import { SceneManager } from './engine/SceneManager';
import {
  AppSaveData,
  AppScreen,
  ControlMode,
  GraphicsQuality,
  PlayerProfile,
  Testament,
} from './types/game';
import { soundEngine } from './utils/audio';
import { narrationManager } from './utils/narration';
import {
  CustomChapterTextMap,
  createProfile,
  getActiveProfile,
  isChapterUnlocked,
  loadCustomChapterTexts,
  loadSaveData,
  markChapterComplete,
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

  const activeProfile = useMemo(() => getActiveProfile(saveData), [saveData]);

  useEffect(() => {
    saveAppData(saveData);
  }, [saveData]);

  useEffect(() => {
    soundEngine.setEnabled(activeProfile.soundEnabled);
  }, [activeProfile.soundEnabled]);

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

  const handlePlayGenesis = () => {
    soundEngine.playClick();
    SceneManager.releaseAllMedia();
    setSelectedBookId('genesis');
    setActiveChapter(1);
    updateActiveProfile((p) => ({
      ...p,
      lastVisitedBookId: 'genesis',
      lastVisitedChapter: 1,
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

  const handleSelectChapter = (bookId: string, chapter: number) => {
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
    // Every unlocked chapter across all 66 books launches the unified GenesisChapterEngine 3D world
    if (unlocked) {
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
    updateActiveProfile((p) => ({ ...p, soundEnabled: !p.soundEnabled }));
  };

  const handleQuizPass = (score: number, total: number) => {
    const globalIndex = getGlobalChapterIndex(selectedBookId, activeChapter);
    updateActiveProfile((p) =>
      markChapterComplete(p, globalIndex, score, total, TOTAL_CHAPTERS)
    );
    setLastQuizResult({ globalIndex, score, total });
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
    setSaveData((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === id
          ? {
              ...p,
              highestUnlockedGlobalIndex: 1,
              completedChapters: {},
              lastVisitedBookId: 'genesis',
              lastVisitedChapter: 1,
              lastActiveAt: new Date().toISOString(),
            }
          : p
      ),
    }));
    soundEngine.playClick();
  };

  const handleSaveChapterText = (globalIndex: number, text: string, label: string) => {
    setChapterTexts(saveCustomChapterText(globalIndex, text, label));
    soundEngine.playClick();
  };

  const handleClearChapterText = (globalIndex: number) => {
    setChapterTexts(saveCustomChapterText(globalIndex, '', ''));
    soundEngine.playClick();
  };

  const activeGlobalIndex = getGlobalChapterIndex(selectedBookId, activeChapter);

  // Unified full-screen 3D world across ALL 66 books / 1,189 chapters
  if (screen === 'playing') {
    return (
      <GenesisChapterEngine
        bookId={selectedBookId}
        chapter={activeChapter}
        controlMode={activeProfile.controlMode}
        graphicsQuality={activeProfile.graphicsQuality}
        soundEnabled={activeProfile.soundEnabled}
        savedChapterText={chapterTexts[activeGlobalIndex]}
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
          onPlayGenesis={handlePlayGenesis}
          onOpenTestament={handleOpenTestament}
          onOpenChapters={() => handleNavigate('chapters')}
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
          onNextChapter={() => {
            if (nextCoord) {
              handleSelectChapter(nextCoord.bookId, nextCoord.chapter);
            }
          }}
          onReplay={() => handleSelectChapter(completedCoord.bookId, completedCoord.chapter)}
          onOpenChapters={() => handleNavigate('chapters')}
        />
      )}

      {screen === 'profile' && (
        <ProfilePanel
          profiles={saveData.profiles}
          activeProfile={activeProfile}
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
