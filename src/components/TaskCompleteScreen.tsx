import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Map, RotateCcw } from 'lucide-react';
import { BadgeDefinition, ChapterCoordinate } from '../types/game';
import { narrationManager } from '../utils/narration';
import { BadgeGlyph, TIER_STYLES } from './BadgeIcon';
import { NarrationBar } from './NarrationBar';

interface TaskCompleteScreenProps {
  completedCoord: ChapterCoordinate;
  nextCoord: ChapterCoordinate | null;
  quizScore: number;
  quizTotal: number;
  completedTotal: number;
  totalChapters: number;
  newlyUnlockedBadges: BadgeDefinition[];
  onNextChapter: () => void;
  onReplay: () => void;
  onOpenChapters: () => void;
}

export function TaskCompleteScreen({
  completedCoord,
  nextCoord,
  quizScore,
  quizTotal,
  completedTotal,
  totalChapters,
  newlyUnlockedBadges,
  onNextChapter,
  onReplay,
  onOpenChapters,
}: TaskCompleteScreenProps) {
  const isPerfectQuiz = quizTotal > 0 && quizScore >= quizTotal;
  const isFinalAdventureComplete = !nextCoord;
  const celebrationNarration = isFinalAdventureComplete
    ? `Task complete. Praise be to God! You have walked faithfully through all 66 books and all ${totalChapters.toLocaleString()} chapters of Scripture, from Genesis Chapter 1 to Revelation Chapter 22. May His Word remain a lamp to your feet and a light to your path.`
    : `Task complete! Well done. You have completed ${completedCoord.bookName} Chapter ${completedCoord.chapter} with a score of ${quizScore} out of ${quizTotal}. ${nextCoord.bookName} Chapter ${nextCoord.chapter} is now unlocked and ready for your journey.`;

  useEffect(() => {
    return () => {
      narrationManager.stop();
    };
  }, []);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-2xl items-center px-4 py-12 sm:px-6">
      <div className="w-full rounded-xl border border-[#d4a853]/55 bg-[#151a24] p-7 text-center sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#d4a853]/60 bg-[#d4a853]/15">
          <CheckCircle2 className="h-9 w-9 text-[#d4a853]" aria-hidden="true" />
        </div>

        <p className="mt-5 text-xs font-semibold tracking-[0.22em] text-[#d4a853]">
          {completedCoord.nkjvRef}
        </p>

        <h1 className="font-display mt-2 text-4xl font-bold tracking-wide text-[#f5f0e6] sm:text-5xl">
          {isFinalAdventureComplete ? 'ADVENTURE 66 COMPLETE' : 'TASK COMPLETE'}
        </h1>

        <p className="mt-3 text-sm text-[#d9d2c4]">
          {completedCoord.bookName} Chapter {completedCoord.chapter} has been recorded in your profile.
        </p>

        <div className="mt-5 text-left">
          <NarrationBar
            clipId={`complete_${completedCoord.globalIndex}`}
            text={celebrationNarration}
            label={isFinalAdventureComplete ? 'Listen · Final Blessing' : 'Listen · Completion'}
            compact
            allowAutoStart
          />
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3 border-y border-[#f5f0e6]/10 py-5 sm:grid-cols-2">
          <div>
            <p className="text-xs text-[#b5ae9e]">Quiz Score</p>
            <p className="mt-1 text-2xl font-semibold text-[#f5f0e6] tabular-nums">
              {quizScore} / {quizTotal}
            </p>
            {isPerfectQuiz && (
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[#e8c36c]">
                100% Perfect Score
              </p>
            )}
          </div>
          <div>
            <p className="text-xs text-[#b5ae9e]">Overall Progress</p>
            <p className="mt-1 text-2xl font-semibold text-[#d4a853] tabular-nums">
              {completedTotal.toLocaleString()} / {totalChapters.toLocaleString()}
            </p>
          </div>
        </div>

        {newlyUnlockedBadges.length > 0 && (
          <div className="mt-6 rounded-lg border border-[#d4a853]/50 bg-[#1c1912] p-4 text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#d4a853]">
              {newlyUnlockedBadges.length === 1
                ? 'New Badge Unlocked'
                : `${newlyUnlockedBadges.length} New Badges Unlocked`}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {newlyUnlockedBadges.map((b) => {
                const st = TIER_STYLES[b.tier];
                return (
                  <div
                    key={b.id}
                    className={`flex items-center gap-3 rounded-lg border ${st.border} ${st.bg} p-3`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border ${st.iconBg}`}
                    >
                      <BadgeGlyph icon={b.icon} className={`h-4 w-4 ${st.iconColor}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display truncate text-xs font-semibold text-[#f5f0e6]">
                        {b.title}
                      </p>
                      <p className="truncate text-[11px] text-[#b5ae9e]">{b.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {nextCoord ? (
          <div className="mt-6 rounded-lg border border-[#6c8c58]/60 bg-[#182218] p-4">
            <p className="text-xs text-[#a8c991]">Next Chapter Unlocked</p>
            <p className="font-display mt-1 text-lg font-semibold text-[#f5f0e6]">
              {nextCoord.bookName} Chapter {nextCoord.chapter}
            </p>
          </div>
        ) : (
          <div className="mt-6 rounded-lg border border-[#d4a853]/50 bg-[#1f1c14] p-4">
            <p className="font-display text-lg font-semibold text-[#d4a853]">
              All 66 Books · 1,189 Chapters Completed
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {nextCoord && (
            <button
              type="button"
              onClick={onNextChapter}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d4a853] px-6 py-3 text-sm font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
            >
              <span>
                Open {nextCoord.bookName} {nextCoord.chapter}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#f5f0e6]/25 bg-[#0e1117] px-5 py-3 text-sm font-medium text-[#f5f0e6] hover:border-[#d4a853]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Replay</span>
          </button>
          <button
            type="button"
            onClick={onOpenChapters}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#f5f0e6]/25 bg-[#0e1117] px-5 py-3 text-sm font-medium text-[#f5f0e6] hover:border-[#d4a853]"
          >
            <Map className="h-4 w-4" aria-hidden="true" />
            <span>Chapter Map</span>
          </button>
        </div>
      </div>
    </main>
  );
}
