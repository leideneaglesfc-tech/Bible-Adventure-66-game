import { BookOpen } from 'lucide-react';
import { CustomChapterText } from '../utils/storage';
import { NarrationBar } from './NarrationBar';

interface ChapterTextEditorProps {
  nkjvRef: string;
  savedEntry?: CustomChapterText;
  compact?: boolean;
}

function formatVerses(raw: string): { num?: string; body: string; isHeading?: boolean }[] {
  const normalized = raw
    .replace(/\r?\n/g, '\n')
    .replace(/(^|\s)(\d{1,3})([A-Za-z“"‘'])/g, '$1\n$2 $3');
  const lines = normalized
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return lines.map((line, idx) => {
    const match = line.match(/^(\d{1,3})[.):\s]+(.+)$/);
    if (match) {
      return { num: match[1], body: match[2] };
    }
    const isHeading = idx === 0 && line.length < 60 && !/[.!?]$/.test(line);
    return { body: line, isHeading };
  });
}

export function ChapterTextEditor({
  nkjvRef,
  savedEntry,
  compact = false,
}: ChapterTextEditorProps) {
  const verses = savedEntry ? formatVerses(savedEntry.text) : [];

  return (
    <section
      className={`rounded-xl border border-[#f5f0e6]/12 bg-[#0e1117] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e6]/10 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#d4a853]" aria-hidden="true" />
          <h3 className="text-xs font-semibold tracking-wide text-[#f5f0e6] sm:text-sm">
            Chapter Text · {nkjvRef}
          </h3>
        </div>
      </div>

      {savedEntry ? (
        <div className="mt-4 space-y-3">
          <NarrationBar
            clipId={`chapter_${nkjvRef}`}
            text={savedEntry.text}
            label="Listen to Chapter"
            compact={compact}
            allowAutoStart
            showSubtitles
          />
          <p className="text-[11px] text-[#b5ae9e]">
            {savedEntry.label} · {verses.length}{' '}
            {verses.length === 1 ? 'passage' : 'lines'}
          </p>
          <div className={`space-y-2.5 text-sm leading-relaxed text-[#ece6da] ${compact ? 'max-h-[42vh] overflow-y-auto pr-2' : 'max-h-[380px] overflow-y-auto pr-2'}`}>
            {verses.map((v, i) =>
              v.isHeading ? (
                <h4
                  key={i}
                  className="font-display pb-1 text-base font-semibold text-[#d4a853]"
                >
                  {v.body}
                </h4>
              ) : (
                <p key={i} className="whitespace-pre-wrap">
                  {v.num && (
                    <sup className="mr-1.5 font-semibold text-[#d4a853] tabular-nums">
                      {v.num}
                    </sup>
                  )}
                  {v.body}
                </p>
              )
            )}
          </div>
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-start gap-2 text-xs leading-relaxed text-[#b5ae9e]">
          <p>
            Chapter text is currently unavailable for {nkjvRef}. Connect to the internet to load this chapter or explore the story stations inside the 3D scene.
          </p>
        </div>
      )}
    </section>
  );
}
