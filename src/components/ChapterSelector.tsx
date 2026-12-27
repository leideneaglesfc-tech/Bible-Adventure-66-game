import { ArrowLeft, CheckCircle2, Lock, Play } from 'lucide-react';
import {
  BIBLE_BOOKS,
  TOTAL_CHAPTERS,
  getBookById,
  getGlobalChapterIndex,
} from '../data/bibleCatalog';
import { PlayerProfile } from '../types/game';
import { isChapterCompleted, isChapterUnlocked } from '../utils/storage';
import { OfflineMaleVoiceCard } from './OfflineMaleVoiceCard';

interface ChapterSelectorProps {
  profile: PlayerProfile;
  selectedBookId: string;
  onChangeBook: (bookId: string) => void;
  onSelectChapter: (bookId: string, chapter: number) => void;
  onBackToBooks: () => void;
}

export function ChapterSelector({
  profile,
  selectedBookId,
  onChangeBook,
  onSelectChapter,
  onBackToBooks,
}: ChapterSelectorProps) {
  const book = getBookById(selectedBookId);
  const chapters = Array.from({ length: book.chapters }, (_, i) => i + 1);
  const completedInBook = chapters.filter((ch) =>
    isChapterCompleted(profile, getGlobalChapterIndex(book.id, ch))
  ).length;

  return (
    <main className="mx-auto w-full max-w-[1320px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-[#f5f0e6]/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackToBooks}
            className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b5ae9e] hover:text-[#d4a853]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All 66 Books</span>
          </button>
          <p className="text-xs text-[#d4a853] tabular-nums">
            {book.testament === 'OT' ? 'Old Testament' : 'New Testament'} · {book.division} ·{' '}
            {completedInBook} / {book.chapters} Completed
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[#f5f0e6] sm:text-4xl">
            {book.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#b5ae9e]">{book.summary}</p>
          <button
            type="button"
            onClick={() => onSelectChapter(book.id, 1)}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#d4a853] px-4 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
          >
            <span>Read {book.name} Chapter 1</span>
          </button>
        </div>

        {/* Quick Book Jump */}
        <label className="flex flex-col gap-1.5 text-xs text-[#b5ae9e]">
          <span>Jump to Book ({TOTAL_CHAPTERS.toLocaleString()} Chapters)</span>
          <select
            value={book.id}
            onChange={(e) => onChangeBook(e.target.value)}
            className="rounded-md border border-[#f5f0e6]/20 bg-[#151a24] px-3 py-2 text-sm text-[#f5f0e6] focus:border-[#d4a853] focus:outline-none"
          >
            <optgroup label="Old Testament (39 Books · 929 Chapters)">
              {BIBLE_BOOKS.filter((b) => b.testament === 'OT').map((b) => (
                <option key={b.id} value={b.id}>
                  {b.order}. {b.name} ({b.chapters})
                </option>
              ))}
            </optgroup>
            <optgroup label="New Testament (27 Books · 260 Chapters)">
              {BIBLE_BOOKS.filter((b) => b.testament === 'NT').map((b) => (
                <option key={b.id} value={b.id}>
                  {b.order}. {b.name} ({b.chapters})
                </option>
              ))}
            </optgroup>
          </select>
        </label>
      </div>

      {/* Offline Unlimited Male Voice Pack */}
      <div className="mt-6">
        <OfflineMaleVoiceCard compact />
      </div>

      {/* Legend */}
      <div className="mt-5 flex flex-wrap items-center gap-5 text-xs text-[#b5ae9e]">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-[#8cb373]" aria-hidden="true" />
          <span>Completed · Read</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Play className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
          <span>Readable + 3D World</span>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Lock className="h-3.5 w-3.5 text-[#787266]" aria-hidden="true" />
          <span>Readable (complete previous chapter to unlock 3D)</span>
        </span>
      </div>

      {/* Chapter Grid */}
      <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10">
        {chapters.map((ch) => {
          const globalIndex = getGlobalChapterIndex(book.id, ch);
          const completed = isChapterCompleted(profile, globalIndex);
          const unlocked = isChapterUnlocked(profile, globalIndex);

          return (
            <button
              key={ch}
              type="button"
              onClick={() => onSelectChapter(book.id, ch)}
              aria-label={`Read ${book.name} Chapter ${ch}${
                completed ? ', completed' : unlocked ? ', 3D unlocked' : ', 3D locked'
              }`}
              className={`group flex min-h-[76px] cursor-pointer flex-col items-center justify-center rounded-lg border p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853] ${
                completed
                  ? 'border-[#6c8c58]/70 bg-[#1a241b] text-[#f5f0e6] hover:border-[#8cb373]'
                  : unlocked
                  ? 'border-[#d4a853]/65 bg-[#1b1a14] text-[#f5f0e6] hover:bg-[#242117]'
                  : 'border-[#f5f0e6]/15 bg-[#141822] text-[#d9d2c4] hover:border-[#d4a853]/55'
              }`}
            >
              <span className="text-base font-semibold tabular-nums">{ch}</span>
              <span className="mt-1 inline-flex items-center gap-1 text-[10px]">
                {completed ? (
                  <>
                    <CheckCircle2 className="h-3 w-3 text-[#8cb373]" aria-hidden="true" />
                    <span className="text-[#a8c991]">Read</span>
                  </>
                ) : unlocked ? (
                  <>
                    <Play className="h-3 w-3 text-[#d4a853]" aria-hidden="true" />
                    <span className="text-[#d4a853]">Read · 3D</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-2.5 w-2.5 text-[#8f897d]" aria-hidden="true" />
                    <span className="text-[#b5ae9e]">Read</span>
                  </>
                )}
              </span>
            </button>
          );
        })}
      </div>
    </main>
  );
}
