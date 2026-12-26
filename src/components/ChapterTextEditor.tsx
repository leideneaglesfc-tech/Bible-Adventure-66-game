import { FormEvent, useState } from 'react';
import { BookOpen, Check, Edit3, Plus, Trash2, X } from 'lucide-react';
import { CustomChapterText } from '../utils/storage';
import { NarrationBar } from './NarrationBar';

interface ChapterTextEditorProps {
  nkjvRef: string;
  savedEntry?: CustomChapterText;
  onSave: (text: string, label: string) => void;
  onClear?: () => void;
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
  onSave,
  onClear,
  compact = false,
}: ChapterTextEditorProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(savedEntry?.text ?? '');
  const [label, setLabel] = useState(savedEntry?.label ?? 'NKJV');
  const [justSaved, setJustSaved] = useState(false);

  const openEditor = () => {
    setDraft(savedEntry?.text ?? '');
    setLabel(savedEntry?.label ?? 'NKJV');
    setEditing(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft, label);
    setEditing(false);
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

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

        <div className="flex items-center gap-2">
          {justSaved && (
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[#8cb373]">
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Saved</span>
            </span>
          )}
          {!editing && (
            <button
              type="button"
              onClick={openEditor}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#d4a853]/60 bg-[#151a24] px-3 py-1.5 text-xs font-semibold text-[#d4a853] hover:bg-[#1e2330]"
            >
              {savedEntry ? (
                <>
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Text</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Chapter Text</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="chapter-label-input" className="text-xs text-[#b5ae9e]">
              Translation / Edition Label
            </label>
            <input
              id="chapter-label-input"
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="NKJV"
              className="w-full max-w-xs rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-3 py-2 text-sm text-[#f5f0e6] focus:border-[#d4a853] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="chapter-text-input" className="text-xs text-[#b5ae9e]">
              Paste full chapter text (one verse per line works best, e.g. “1 In the beginning God created…”)
            </label>
            <textarea
              id="chapter-text-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={compact ? 8 : 11}
              placeholder={`Paste ${nkjvRef} here…`}
              className="w-full rounded-md border border-[#f5f0e6]/15 bg-[#151a24] p-3 text-sm leading-relaxed text-[#f5f0e6] placeholder:text-[#6f695d] focus:border-[#d4a853] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div>
              {savedEntry && onClear && (
                <button
                  type="button"
                  onClick={() => {
                    onClear();
                    setDraft('');
                    setEditing(false);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-2 text-xs text-[#b5ae9e] hover:bg-[#2a1717] hover:text-[#df7a7a]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Remove</span>
                </button>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#f5f0e6]/15 px-3.5 py-2 text-xs font-medium text-[#d9d2c4] hover:border-[#f5f0e6]/40"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancel</span>
              </button>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#d4a853] px-4 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Chapter</span>
              </button>
            </div>
          </div>
        </form>
      ) : savedEntry ? (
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
            No chapter text has been added yet for {nkjvRef}. Paste your text here (for example from your licensed NKJV copy) to read it directly inside the chapter and 3D scene.
          </p>
        </div>
      )}
    </section>
  );
}
