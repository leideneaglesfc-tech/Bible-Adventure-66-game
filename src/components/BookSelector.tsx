import { useMemo, useState } from 'react';
import { Lock, Search } from 'lucide-react';
import {
  BIBLE_BOOKS,
  NT_CHAPTER_COUNT,
  OT_CHAPTER_COUNT,
  getDivisionsForTestament,
} from '../data/bibleCatalog';
import { BookDivision, PlayerProfile, Testament } from '../types/game';
import { OfflineMaleVoiceCard } from './OfflineMaleVoiceCard';

interface BookSelectorProps {
  profile: PlayerProfile;
  initialTestament: Testament;
  onChangeTestament: (t: Testament) => void;
  onSelectBook: (bookId: string) => void;
}

export function BookSelector({
  profile,
  initialTestament,
  onChangeTestament,
  onSelectBook,
}: BookSelectorProps) {
  const [division, setDivision] = useState<BookDivision | 'All'>('All');
  const [query, setQuery] = useState('');

  const divisions = useMemo(
    () => getDivisionsForTestament(initialTestament),
    [initialTestament]
  );

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BIBLE_BOOKS.filter((b) => {
      if (b.testament !== initialTestament) return false;
      if (division !== 'All' && b.division !== division) return false;
      if (q && !b.name.toLowerCase().includes(q) && !b.theme.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [initialTestament, division, query]);

  const handleTestamentSwitch = (t: Testament) => {
    onChangeTestament(t);
    setDivision('All');
    setQuery('');
  };

  return (
    <main className="mx-auto w-full max-w-[1320px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-[#f5f0e6]/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs text-[#d4a853] tabular-nums">
            {initialTestament === 'OT'
              ? `Old Testament · 39 Books · ${OT_CHAPTER_COUNT} Chapters`
              : `New Testament · 27 Books · ${NT_CHAPTER_COUNT} Chapters`}
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[#f5f0e6] sm:text-4xl">
            Select a Book
          </h1>
        </div>

        {/* Testament Segmented Control */}
        <div className="inline-flex w-fit items-center gap-1 rounded-lg border border-[#f5f0e6]/12 bg-[#151a24] p-1">
          <button
            type="button"
            onClick={() => handleTestamentSwitch('OT')}
            className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
              initialTestament === 'OT'
                ? 'bg-[#d4a853] text-[#0e1117]'
                : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
            }`}
          >
            Old Testament (39)
          </button>
          <button
            type="button"
            onClick={() => handleTestamentSwitch('NT')}
            className={`cursor-pointer rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm ${
              initialTestament === 'NT'
                ? 'bg-[#d4a853] text-[#0e1117]'
                : 'text-[#b5ae9e] hover:text-[#f5f0e6]'
            }`}
          >
            New Testament (27)
          </button>
        </div>
      </div>

      {/* Offline Downloadable Unlimited Male Audio Voices (Kokoro-82M) */}
      <div className="mt-6">
        <OfflineMaleVoiceCard />
      </div>

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          {(['All', ...divisions] as const).map((div) => (
            <button
              key={div}
              type="button"
              onClick={() => setDivision(div)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                division === div
                  ? 'bg-[#f5f0e6] text-[#0e1117]'
                  : 'border border-[#f5f0e6]/12 bg-[#151a24] text-[#b5ae9e] hover:text-[#f5f0e6]'
              }`}
            >
              {div}
            </button>
          ))}
        </div>

        <label className="relative flex w-full max-w-xs items-center">
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-[#b5ae9e]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search book or theme..."
            className="w-full rounded-md border border-[#f5f0e6]/15 bg-[#151a24] py-2 pl-9 pr-3 text-sm text-[#f5f0e6] placeholder:text-[#7f796c] focus:border-[#d4a853] focus:outline-none"
          />
        </label>
      </div>

      {/* Book Grid */}
      {filteredBooks.length === 0 ? (
        <div className="mt-12 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-10 text-center">
          <p className="text-sm text-[#b5ae9e]">No books match “{query}”.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => {
            const bookCompleted = Object.keys(profile.completedChapters).filter((k) => {
              const g = Number(k);
              return g >= book.startGlobalIndex && g < book.startGlobalIndex + book.chapters;
            }).length;
            const isBookUnlocked = profile.highestUnlockedGlobalIndex >= book.startGlobalIndex;
            const pct = Math.round((bookCompleted / book.chapters) * 100);

            return (
              <button
                key={book.id}
                type="button"
                onClick={() => onSelectBook(book.id)}
                className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-5 text-left transition-colors hover:border-[#d4a853]/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a853]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#b5ae9e]">
                    <span className="tabular-nums">
                      Book {book.order} · {book.division}
                    </span>
                    {!isBookUnlocked ? (
                      <span className="inline-flex items-center gap-1 text-[#d4a853]/85">
                        <Lock className="h-3 w-3 text-[#8f897d]" aria-hidden="true" />
                        <span>Read Chapters</span>
                      </span>
                    ) : book.hasPlayable3D ? (
                      <span className="text-[#d4a853]">Read · 3D</span>
                    ) : (
                      <span className="text-[#8cb373]">Read · Unlocked</span>
                    )}
                  </div>

                  <h2 className="font-display mt-2 text-xl font-semibold text-[#f5f0e6] transition-colors group-hover:text-[#d4a853]">
                    {book.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-[#d4a853]/90">{book.theme}</p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#b5ae9e]">
                    {book.summary}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs text-[#b5ae9e] tabular-nums">
                    <span>
                      {bookCompleted} / {book.chapters}{' '}
                      {book.chapters === 1 ? 'chapter' : 'chapters'}
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
                    <div
                      className="h-full bg-[#d4a853] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </main>
  );
}
