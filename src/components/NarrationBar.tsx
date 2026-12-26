import { useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import {
  MALE_NARRATOR_VOICES,
  NarrationState,
  NarratorVoice,
  narrationManager,
} from '../utils/narration';

interface NarrationBarProps {
  clipId: string;
  text: string;
  label?: string;
  compact?: boolean;
  allowAutoStart?: boolean;
  forceAutoStart?: boolean;
  showSubtitles?: boolean;
  onComplete?: () => void;
}

export function NarrationBar({
  clipId,
  text,
  label = 'Listen (Male Narrator)',
  compact = false,
  allowAutoStart = false,
  forceAutoStart = false,
  showSubtitles = true,
  onComplete,
}: NarrationBarProps) {
  const [state, setState] = useState<NarrationState>(() => narrationManager.getState());
  const autoStartedRef = useRef<string | null>(null);
  const completedFiredRef = useRef<string | null>(null);

  useEffect(() => {
    return narrationManager.subscribe(setState);
  }, []);

  useEffect(() => {
    const shouldAuto = forceAutoStart || (allowAutoStart && state.autoNarrate);
    if (shouldAuto && text.trim() && autoStartedRef.current !== clipId) {
      autoStartedRef.current = clipId;
      completedFiredRef.current = null;
      void narrationManager.play(clipId, text);
    }
  }, [allowAutoStart, clipId, forceAutoStart, state.autoNarrate, text]);

  useEffect(() => {
    if (
      onComplete &&
      state.completedId === clipId &&
      completedFiredRef.current !== clipId
    ) {
      completedFiredRef.current = clipId;
      onComplete();
    }
  }, [clipId, onComplete, state.completedId]);

  const isThisClip = state.activeId === clipId;
  const isLoading = isThisClip && state.status === 'loading';
  const isPlaying = isThisClip && state.status === 'playing';
  const isPaused = isThisClip && state.status === 'paused';
  const hasError = isThisClip && state.status === 'error' && state.error;

  return (
    <div className="space-y-2">
      <div
        className={`flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#d4a853]/35 bg-[#12161f] ${
          compact ? 'px-3 py-2' : 'px-3.5 py-2.5'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isLoading || !text.trim()}
            onClick={() => narrationManager.play(clipId, text)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#d4a853] px-3 py-1.5 text-xs font-semibold text-[#0e1117] whitespace-nowrap transition-colors hover:bg-[#e2bc6f] disabled:cursor-wait disabled:opacity-75"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Preparing voice…</span>
              </>
            ) : isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : isPaused ? (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </>
            )}
          </button>

          {(isPlaying || isPaused) && (
            <>
              <button
                type="button"
                onClick={() => narrationManager.replay(clipId, text)}
                aria-label="Replay narration"
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-2.5 py-1.5 text-xs text-[#d9d2c4] hover:border-[#d4a853]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Replay</span>
              </button>
              <button
                type="button"
                onClick={() => narrationManager.stop()}
                aria-label="Stop narration"
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-2.5 py-1.5 text-xs text-[#d9d2c4] hover:border-[#d4a853]"
              >
                <Square className="h-3 w-3" aria-hidden="true" />
                <span className="hidden sm:inline">Stop</span>
              </button>
            </>
          )}

          <label className="ml-1 inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[#b5ae9e] select-none">
            <input
              type="checkbox"
              checked={state.autoNarrate}
              onChange={(e) => narrationManager.setAutoNarrate(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#d4a853]"
            />
            <span>Auto</span>
          </label>
        </div>

        <label className="flex items-center gap-1.5 text-xs text-[#b5ae9e]">
          <Volume2 className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
          <span className="sr-only">Narrator voice</span>
          <select
            value={state.voice}
            onChange={(e) => narrationManager.setVoice(e.target.value as NarratorVoice)}
            className="rounded border border-[#f5f0e6]/15 bg-[#0e1117] px-2 py-1 text-xs text-[#f5f0e6] focus:border-[#d4a853] focus:outline-none"
          >
            {MALE_NARRATOR_VOICES.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label} · {v.description}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Synced progress & subtitle line */}
      {showSubtitles && (isPlaying || isPaused) && state.activeSubtitle && (
        <div className="rounded-md border border-[#f5f0e6]/10 bg-[#0e1117]/90 px-3 py-2">
          <div className="mb-1.5 h-1 w-full overflow-hidden rounded-full bg-[#f5f0e6]/10">
            <div
              className="h-full bg-[#d4a853] transition-[width] duration-200"
              style={{ width: `${Math.round(state.progress * 100)}%` }}
            />
          </div>
          <p className="text-xs leading-relaxed text-[#ece6da]">
            “{state.activeSubtitle}”
          </p>
        </div>
      )}

      {hasError && (
        <p className="rounded-md border border-[#b95757]/50 bg-[#2a1717] px-3 py-2 text-xs text-[#f0b4b4]">
          {state.error}
        </p>
      )}
    </div>
  );
}
