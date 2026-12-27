import { useEffect, useRef, useState } from 'react';
import { Check, Download, Loader2, Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import {
  CLOUD_MALE_VOICES,
  LOCAL_FEMALE_VOICES,
  LOCAL_MALE_VOICES,
  NarrationState,
  NarratorVoice,
  narrationManager,
} from '../utils/narration';
import { narratorVoice } from '../services/narratorVoice';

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
  const [exportPct, setExportPct] = useState<number | null>(null);
  const [exportStatus, setExportStatus] = useState<string>('');
  const [exportError, setExportError] = useState<string | null>(null);
  const autoStartedRef = useRef<string | null>(null);
  const completedFiredRef = useRef<string | null>(null);
  const isChapterClip = clipId.startsWith('chapter_');

  const handleSaveChapterAudio = async () => {
    if (!text.trim() || exportPct !== null) return;
    narratorVoice.unlockAudio();
    setExportError(null);
    setExportPct(1);
    setExportStatus('Preparing offline male voice…');
    try {
      await narrationManager.exportChapterWav(
        text,
        clipId.replace(/^chapter_/, ''),
        (pct, statusText) => {
          setExportPct(pct);
          setExportStatus(statusText);
        }
      );
      window.setTimeout(() => {
        setExportPct(null);
        setExportStatus('');
      }, 1600);
    } catch (err) {
      setExportPct(null);
      setExportStatus('');
      setExportError(
        err instanceof Error ? err.message : 'Unable to save offline chapter audio.'
      );
    }
  };

  useEffect(() => {
    return narrationManager.subscribe(setState);
  }, []);

  useEffect(() => {
    const shouldAuto = forceAutoStart || (allowAutoStart && state.autoNarrate);
    if (shouldAuto && text.trim() && autoStartedRef.current !== clipId) {
      autoStartedRef.current = clipId;
      completedFiredRef.current = null;
      narratorVoice.unlockAudio();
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
            disabled={!text.trim()}
            onClick={() => {
              narratorVoice.unlockAudio();
              if (isLoading) {
                narratorVoice.fallbackToBrowserSpeechNow(clipId, text);
              } else {
                void narrationManager.play(clipId, text);
              }
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#d4a853] px-3 py-1.5 text-xs font-semibold text-[#0e1117] whitespace-nowrap transition-colors hover:bg-[#e2bc6f] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                <span>Play / Speak</span>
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
              onChange={(e) => {
                if (e.target.checked) {
                  narratorVoice.unlockAudio();
                }
                narrationManager.setAutoNarrate(e.target.checked);
              }}
              className="h-3.5 w-3.5 accent-[#d4a853]"
            />
            <span>Auto</span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs text-[#b5ae9e]">
            <Volume2 className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
            <span className="sr-only">Narrator voice</span>
            <select
              value={state.voice}
              onChange={(e) => narrationManager.setVoice(e.target.value as NarratorVoice)}
              className="rounded border border-[#f5f0e6]/15 bg-[#0e1117] px-2 py-1 text-xs text-[#f5f0e6] focus:border-[#d4a853] focus:outline-none"
            >
              <optgroup label="Local Unlimited Male (No Limits)">
                {LOCAL_MALE_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} · {v.description}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Local Unlimited Female (No Limits)">
                {LOCAL_FEMALE_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} · {v.description}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Cloud Studio Male (Gemini)">
                {CLOUD_MALE_VOICES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label} · {v.description}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          {state.modelProgress !== null ? (
            <span className="inline-flex items-center gap-1 rounded border border-[#d4a853]/35 bg-[#1a1711] px-2 py-1 text-[11px] text-[#d4a853] tabular-nums">
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
              <span>{state.modelProgress}%</span>
            </span>
          ) : state.localModelReady ? (
            <span
              title="Kokoro-82M voices cached in your browser for unlimited offline narration"
              className="inline-flex items-center gap-1 rounded border border-[#8cb373]/35 bg-[#131b17] px-2 py-1 text-[11px] font-medium text-[#8cb373]"
            >
              <Check className="h-3 w-3" aria-hidden="true" />
              <span className="hidden sm:inline">Offline Ready</span>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => void narrationManager.preloadLocalVoices()}
              title="Download all 4 unlimited Kokoro-82M male voices (~92 MB, cached once in browser)"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d4a853]/45 bg-[#1b1812] px-2.5 py-1 text-[11px] font-medium text-[#e7c57a] transition-colors hover:border-[#d4a853] hover:bg-[#262015]"
            >
              <Download className="h-3 w-3" aria-hidden="true" />
              <span>Download Male Voices</span>
            </button>
          )}

          {isChapterClip && (
            <button
              type="button"
              disabled={!text.trim() || exportPct !== null}
              onClick={() => void handleSaveChapterAudio()}
              title="Download this entire readable chapter as an offline .wav audio file (unlimited)"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#f5f0e6]/20 bg-[#151a24] px-2.5 py-1 text-[11px] font-medium text-[#f5f0e6] transition-colors hover:border-[#d4a853] hover:text-[#d4a853] disabled:cursor-wait disabled:opacity-70"
            >
              {exportPct !== null ? (
                <>
                  <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                  <span className="tabular-nums">{exportPct}%</span>
                </>
              ) : (
                <>
                  <Download className="h-3 w-3 text-[#d4a853]" aria-hidden="true" />
                  <span>Save Audio (.wav)</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Offline chapter .wav export progress */}
      {exportPct !== null && (
        <div className="rounded-md border border-[#d4a853]/35 bg-[#151a24] px-3 py-2">
          <div className="flex items-center justify-between text-[11px] text-[#e6dfd3] tabular-nums">
            <span>{exportStatus || 'Rendering offline chapter audio…'}</span>
            <span className="text-[#d4a853]">{exportPct}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
            <div
              className="h-full bg-[#d4a853] transition-[width] duration-200"
              style={{ width: `${exportPct}%` }}
            />
          </div>
        </div>
      )}

      {exportError && exportPct === null && (
        <p className="rounded-md border border-[#b95757]/50 bg-[#2a1717] px-3 py-1.5 text-[11px] text-[#f0b4b4]">
          {exportError}
        </p>
      )}

      {/* One-time local neural model download progress (cached permanently in browser afterward) */}
      {state.modelProgress !== null && (
        <div className="rounded-md border border-[#d4a853]/35 bg-[#1a1711] px-3 py-2">
          <div className="flex items-center justify-between text-[11px] text-[#e6dfd3] tabular-nums">
            <span>{state.modelStatus || 'Downloading Kokoro-82M male voices…'}</span>
            <span className="text-[#d4a853]">{state.modelProgress}%</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
            <div
              className="h-full bg-[#d4a853] transition-[width] duration-200"
              style={{ width: `${state.modelProgress}%` }}
            />
          </div>
          <p className="mt-1 text-[10px] text-[#a9a293]">
            One-time download (~92 MB model + runtime) saved in your browser — unlocks George, Michael, Fenrir Local &amp; Adam with zero limits.
          </p>
        </div>
      )}

      {state.modelError && state.modelProgress === null && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#b95757]/50 bg-[#2a1717] px-3 py-1.5 text-[11px] text-[#f0b4b4]">
          <span>{state.modelError}</span>
          <button
            type="button"
            onClick={() => void narrationManager.preloadLocalVoices(true)}
            className="cursor-pointer font-semibold text-[#f5f0e6] underline underline-offset-2"
          >
            Retry Download
          </button>
        </div>
      )}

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

      {isThisClip && state.engine === 'local' && state.fallbackCode && (isPlaying || isPaused) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#d4a853]/30 bg-[#1c1912] px-3 py-1.5 text-[11px] text-[#d9d2c4]">
          <span>
            Cloud voice limit reached — seamlessly playing unlimited local male neural voice.
          </span>
          <button
            type="button"
            onClick={() => void narrationManager.retryStudioVoice(clipId, text)}
            className="cursor-pointer font-semibold text-[#d4a853] underline-offset-2 hover:underline"
          >
            Retry Cloud Voice
          </button>
        </div>
      )}

      {isThisClip && state.engine === 'speech' && (isPlaying || isPaused) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#d4a853]/30 bg-[#1c1912] px-3 py-1.5 text-[11px] text-[#d9d2c4]">
          <span>
            Neural voice temporarily unavailable — using device voice fallback.
          </span>
          <button
            type="button"
            onClick={() => void narrationManager.retryStudioVoice(clipId, text)}
            className="cursor-pointer font-semibold text-[#d4a853] underline-offset-2 hover:underline"
          >
            Retry Voice
          </button>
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
