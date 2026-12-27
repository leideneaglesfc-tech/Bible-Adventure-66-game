import { useEffect, useState } from 'react';
import { Check, Download, Headphones, Loader2 } from 'lucide-react';
import {
  LOCAL_MALE_VOICES,
  NarrationState,
  narrationManager,
} from '../utils/narration';

interface OfflineMaleVoiceCardProps {
  compact?: boolean;
}

export function OfflineMaleVoiceCard({ compact = false }: OfflineMaleVoiceCardProps) {
  const [state, setState] = useState<NarrationState>(() => narrationManager.getState());

  useEffect(() => {
    return narrationManager.subscribe(setState);
  }, []);

  const isDownloading = state.modelProgress !== null;

  return (
    <section
      className={`rounded-xl border border-[#d4a853]/35 bg-[#151a24] ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d4a853]/35 bg-[#1b1812]">
            <Headphones className="h-4 w-4 text-[#d4a853]" aria-hidden="true" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-semibold text-[#f5f0e6]">
                Offline Unlimited Male Audio Voices
              </h2>
              {state.localModelReady && !isDownloading && (
                <span className="inline-flex items-center gap-1 rounded border border-[#8cb373]/40 bg-[#131b17] px-2 py-0.5 text-[11px] font-medium text-[#8cb373]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  <span>Offline Ready</span>
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#b5ae9e]">
              Download Kokoro-82M once (~92 MB, cached in browser) for unlimited offline reading across all 66 books — zero API limits.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isDownloading ? (
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#d4a853]/45 bg-[#1b1812] px-3 py-2 text-xs font-medium text-[#e7c57a] tabular-nums">
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              <span>{state.modelProgress}%</span>
            </span>
          ) : state.localModelReady ? (
            <button
              type="button"
              onClick={() => void narrationManager.preloadLocalVoices(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#f5f0e6]/15 bg-[#0e1117] px-3 py-2 text-xs font-medium text-[#d9d2c4] hover:border-[#d4a853] hover:text-[#f5f0e6]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Re-download</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void narrationManager.preloadLocalVoices()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#d4a853] px-3.5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Offline Voices</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Male Voice Preset Selector */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11px] text-[#b5ae9e]">Male voice:</span>
        {LOCAL_MALE_VOICES.map((voice) => {
          const active = state.voice === voice.id;
          return (
            <button
              key={voice.id}
              type="button"
              onClick={() => narrationManager.setVoice(voice.id)}
              title={voice.description}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#d4a853] bg-[#d4a853] text-[#0e1117]'
                  : 'border-[#f5f0e6]/15 bg-[#0e1117] text-[#d9d2c4] hover:border-[#d4a853]/60'
              }`}
            >
              {voice.label}
            </button>
          );
        })}
      </div>

      {/* Live MB Download Progress */}
      {isDownloading && (
        <div className="mt-3 rounded-lg border border-[#d4a853]/30 bg-[#1a1711] px-3 py-2">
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
        </div>
      )}

      {state.modelError && !isDownloading && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#b95757]/50 bg-[#2a1717] px-3 py-2 text-xs text-[#f0b4b4]">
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
    </section>
  );
}
