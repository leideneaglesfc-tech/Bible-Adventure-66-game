import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Lock, Play } from 'lucide-react';
import {
  TOTAL_CHAPTERS,
  getBookById,
  getChapterStudyContent,
  getCoordinateByGlobalIndex,
  getGlobalChapterIndex,
} from '../data/bibleCatalog';
import { LoadedChapterScripture, loadChapterScripture } from '../data/scriptureLoader';
import { PlayerProfile } from '../types/game';
import { CustomChapterText, isChapterCompleted, isChapterUnlocked } from '../utils/storage';
import { ChapterTextEditor } from './ChapterTextEditor';
import { narratorVoice } from '../services/narratorVoice';

interface StoryPreviewPanelProps {
  profile: PlayerProfile;
  bookId: string;
  chapter: number;
  savedChapterText?: CustomChapterText;
  onSaveChapterText: (globalIndex: number, text: string, label: string) => void;
  onClearChapterText: (globalIndex: number) => void;
  onSelectChapter: (bookId: string, chapter: number) => void;
  onBack: () => void;
  onStartQuiz: () => void;
  onLaunch3D: () => void;
}

export function StoryPreviewPanel({
  profile,
  bookId,
  chapter,
  savedChapterText,
  onSaveChapterText,
  onClearChapterText,
  onSelectChapter,
  onBack,
  onStartQuiz,
  onLaunch3D,
}: StoryPreviewPanelProps) {
  const book = getBookById(bookId);
  const globalIndex = getGlobalChapterIndex(bookId, chapter);
  const unlocked = isChapterUnlocked(profile, globalIndex);
  const completed = isChapterCompleted(profile, globalIndex);
  const study = getChapterStudyContent(bookId, chapter);
  const [loadedScripture, setLoadedScripture] = useState<LoadedChapterScripture | null>(null);
  const [loadingScripture, setLoadingScripture] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    narratorVoice.stop();
    setLoadedScripture(null);
    setLoadingScripture(true);
    loadChapterScripture(bookId, chapter)
      .then((entry) => {
        if (!cancelled) setLoadedScripture(entry);
      })
      .finally(() => {
        if (!cancelled) setLoadingScripture(false);
      });
    return () => {
      cancelled = true;
      narratorVoice.stop();
    };
  }, [bookId, chapter]);

  const displayedEntry: CustomChapterText | undefined =
    savedChapterText ??
    (loadedScripture
      ? { text: loadedScripture.text, label: loadedScripture.label, updatedAt: '' }
      : undefined);

  const prevCoord = globalIndex > 1 ? getCoordinateByGlobalIndex(globalIndex - 1) : null;
  const nextCoord =
    globalIndex < TOTAL_CHAPTERS ? getCoordinateByGlobalIndex(globalIndex + 1) : null;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-4 pb-20 pt-8 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b5ae9e] hover:text-[#d4a853]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to {book.name} Chapters</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            aria-label={`Jump to chapter in ${book.name}`}
            value={chapter}
            onChange={(e) => onSelectChapter(bookId, Number(e.target.value))}
            className="rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-2.5 py-1.5 text-xs text-[#f5f0e6] focus:border-[#d4a853] focus:outline-none"
          >
            {Array.from({ length: book.chapters }, (_, i) => i + 1).map((ch) => (
              <option key={ch} value={ch}>
                Ch. {ch}
              </option>
            ))}
          </select>
          {prevCoord && (
            <button
              type="button"
              onClick={() => onSelectChapter(prevCoord.bookId, prevCoord.chapter)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-2.5 py-1.5 text-[#d9d2c4] hover:border-[#d4a853] hover:text-[#d4a853]"
            >
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              <span>
                {prevCoord.bookName} {prevCoord.chapter}
              </span>
            </button>
          )}
          {nextCoord && (
            <button
              type="button"
              onClick={() => onSelectChapter(nextCoord.bookId, nextCoord.chapter)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-2.5 py-1.5 text-[#d9d2c4] hover:border-[#d4a853] hover:text-[#d4a853]"
            >
              <span>
                {nextCoord.bookName} {nextCoord.chapter}
              </span>
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6 rounded-xl border border-[#f5f0e6]/12 bg-[#151a24] p-6 sm:p-9">
        <div>
          <p className="text-xs text-[#d4a853] tabular-nums">
            {study.nkjvRef} · Chapter #{globalIndex.toLocaleString()} of{' '}
            {TOTAL_CHAPTERS.toLocaleString()}
          </p>
          <h1 className="font-display mt-2 text-3xl font-semibold text-[#f5f0e6]">
            {study.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#d9d2c4] sm:text-base">
            {study.summary}
          </p>
        </div>

        {loadingScripture && !displayedEntry ? (
          <div className="rounded-xl border border-[#f5f0e6]/12 bg-[#0e1117] px-5 py-10 text-center text-xs text-[#b5ae9e]">
            Loading {book.name} Chapter {chapter} Scripture…
          </div>
        ) : (
          <ChapterTextEditor
            nkjvRef={loadedScripture?.nkjvRef || study.nkjvRef}
            savedEntry={displayedEntry}
            onSave={(text, label) => onSaveChapterText(globalIndex, text, label)}
            onClear={() => onClearChapterText(globalIndex)}
          />
        )}

        <div className="border-t border-[#f5f0e6]/10 pt-6">
          <h2 className="text-xs font-semibold tracking-wide text-[#d4a853]">
            Chapter Objectives
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#e6dfd3]">
            {study.objectives.map((obj, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-0.5 text-xs font-semibold text-[#d4a853] tabular-nums">
                  {idx + 1}.
                </span>
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        {!unlocked ? (
          <div className="flex items-start gap-3 rounded-lg border border-[#f5f0e6]/15 bg-[#0e1117] p-4">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#b5ae9e]" aria-hidden="true" />
            <div className="text-xs leading-relaxed text-[#b5ae9e]">
              <p className="font-semibold text-[#f5f0e6]">Reading Unlocked · 3D World Locked</p>
              <p className="mt-1">
                Every chapter across all 66 books is open to read and listen to anytime. Complete chapter #{(globalIndex - 1).toLocaleString()} to unlock the interactive 3D world and quiz for {book.name} Chapter {chapter}.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onLaunch3D}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d4a853] px-5 py-3 text-sm font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>
                Launch {book.name} {chapter} (3D)
              </span>
            </button>
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#f5f0e6]/25 bg-[#0e1117] px-5 py-3 text-sm font-semibold text-[#f5f0e6] hover:border-[#d4a853]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{completed ? 'Retake Chapter Quiz' : 'Start Chapter Quiz'}</span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
