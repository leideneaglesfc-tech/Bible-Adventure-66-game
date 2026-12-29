import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, MessageSquare, Volume2 } from 'lucide-react';
import { StoryLine, buildDialogueSpokenText } from '../data/storyDialogueBuilder';
import { narratorVoice } from '../services/narratorVoice';
import { NarrationBar } from './NarrationBar';

interface StoryDialogueViewProps {
  clipId: string;
  lines: StoryLine[];
  listenLabel?: string;
  compact?: boolean;
  onComplete?: () => void;
}

const HUMAN_TINTS = [
  { border: 'border-[#7cc4fa]/35', bg: 'bg-[#17202e]', hoverBg: 'hover:bg-[#17202e]', badge: 'bg-[#253b54] text-[#9ad2ff]', name: 'text-[#9ad2ff]' },
  { border: 'border-[#8cb373]/35', bg: 'bg-[#17211a]', hoverBg: 'hover:bg-[#17211a]', badge: 'bg-[#283b2c] text-[#a7d18c]', name: 'text-[#a7d18c]' },
  { border: 'border-[#d4a853]/35', bg: 'bg-[#201c15]', hoverBg: 'hover:bg-[#201c15]', badge: 'bg-[#3b301d] text-[#e8c36c]', name: 'text-[#e8c36c]' },
  { border: 'border-[#d4967d]/35', bg: 'bg-[#231917]', hoverBg: 'hover:bg-[#231917]', badge: 'bg-[#3f2924] text-[#ebb199]', name: 'text-[#ebb199]' },
];

function getSpeakerTint(speaker: string) {
  let hash = 0;
  for (let i = 0; i < speaker.length; i++) {
    hash = (hash * 31 + speaker.charCodeAt(i)) >>> 0;
  }
  return HUMAN_TINTS[hash % HUMAN_TINTS.length];
}

function getInitials(speaker: string): string {
  const words = speaker.trim().split(/\s+/);
  if (words.length >= 2) {
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }
  return speaker.slice(0, 2).toUpperCase();
}

export function StoryDialogueView({
  clipId,
  lines,
  listenLabel = 'Play Scene',
  compact = false,
  onComplete,
}: StoryDialogueViewProps) {
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const lineRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const fullSpokenText = useMemo(() => buildDialogueSpokenText(lines), [lines]);

  useEffect(() => {
    setActiveLineIdx(0);
  }, [clipId]);

  const focusAndSpeakLine = (idx: number) => {
    const clamped = Math.max(0, Math.min(lines.length - 1, idx));
    setActiveLineIdx(clamped);
    const line = lines[clamped];
    if (!line) return;
    lineRefs.current[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    narratorVoice.unlockAudio();
    const spoken = line.role === 'narrator' ? line.text : `${line.speaker} says: ${line.text}`;
    void narratorVoice.speak(spoken, `${clipId}_line_${clamped}`);
  };

  if (lines.length === 0) return null;

  return (
    <div className="space-y-3">
      <NarrationBar
        clipId={clipId}
        text={fullSpokenText}
        label={listenLabel}
        compact
        onComplete={onComplete}
      />

      <div
        className={`overflow-y-auto pr-1.5 space-y-2.5 ${
          compact ? 'max-h-[46vh]' : 'max-h-[38vh]'
        }`}
      >
        {lines.map((line, idx) => {
          const isActive = idx === activeLineIdx;

          if (line.role === 'narrator') {
            return (
              <button
                key={line.id}
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => focusAndSpeakLine(idx)}
                className={`group w-full cursor-pointer rounded-r-lg border-l-2 px-3.5 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-[#d4a853] bg-[#171b26]'
                    : 'border-[#d4a853]/45 bg-[#11151f] hover:bg-[#161a25]'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#d4a853]">
                    <BookOpen className="h-3 w-3" aria-hidden="true" />
                    <span>Narrator</span>
                  </span>
                  <Volume2
                    className={`h-3 w-3 transition-opacity ${
                      isActive ? 'text-[#d4a853] opacity-100' : 'text-[#b5ae9e] opacity-0 group-hover:opacity-80'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[13px] italic leading-relaxed text-[#e6dfd3]">
                  {line.text}
                </p>
              </button>
            );
          }

          if (line.role === 'traveler') {
            return (
              <div key={line.id} className="flex justify-end pl-6">
                <button
                  ref={(el) => {
                    lineRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => focusAndSpeakLine(idx)}
                  className={`group w-full max-w-[92%] cursor-pointer rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                    isActive
                      ? 'border-[#d4a853]/75 bg-[#292217]'
                      : 'border-[#d4a853]/30 bg-[#1e1a13] hover:border-[#d4a853]/60'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#e8c36c]">
                      <MessageSquare className="h-3 w-3" aria-hidden="true" />
                      <span>You · {line.speaker}</span>
                    </span>
                    <Volume2
                      className={`h-3 w-3 transition-opacity ${
                        isActive ? 'text-[#d4a853] opacity-100' : 'text-[#b5ae9e] opacity-0 group-hover:opacity-80'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#f5f0e6]">
                    “{line.text}”
                  </p>
                </button>
              </div>
            );
          }

          const tint = getSpeakerTint(line.speaker);
          return (
            <div key={line.id} className="flex items-start gap-2.5 pr-5">
              <div
                aria-hidden="true"
                className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#f5f0e6]/10 text-[11px] font-bold tracking-tight ${tint.badge}`}
              >
                {getInitials(line.speaker)}
              </div>
              <button
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                type="button"
                onClick={() => focusAndSpeakLine(idx)}
                className={`group flex-1 cursor-pointer rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                  isActive ? `${tint.border} ${tint.bg} ring-1 ring-[#d4a853]/40` : `${tint.border} bg-[#181d28] ${tint.hoverBg}`
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className={`text-[11px] font-semibold tracking-wide ${tint.name}`}>
                    {line.speaker}
                  </span>
                  <Volume2
                    className={`h-3 w-3 transition-opacity ${
                      isActive ? 'text-[#d4a853] opacity-100' : 'text-[#b5ae9e] opacity-0 group-hover:opacity-80'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[13px] leading-relaxed text-[#f5f0e6]">
                  “{line.text}”
                </p>
              </button>
            </div>
          );
        })}
      </div>

      {lines.length > 1 && (
        <div className="flex items-center justify-between gap-2 border-t border-[#f5f0e6]/10 pt-2">
          <button
            type="button"
            disabled={activeLineIdx <= 0}
            onClick={() => focusAndSpeakLine(activeLineIdx - 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#f5f0e6]/15 px-2.5 py-1 text-[11px] font-medium text-[#d9d2c4] hover:border-[#d4a853] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Prev Line</span>
          </button>
          <span className="text-[11px] text-[#b5ae9e] tabular-nums">
            Line {activeLineIdx + 1} of {lines.length} · Tap any line to hear it
          </span>
          <button
            type="button"
            disabled={activeLineIdx >= lines.length - 1}
            onClick={() => focusAndSpeakLine(activeLineIdx + 1)}
            className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#f5f0e6]/15 px-2.5 py-1 text-[11px] font-medium text-[#d9d2c4] hover:border-[#d4a853] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next Line</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
