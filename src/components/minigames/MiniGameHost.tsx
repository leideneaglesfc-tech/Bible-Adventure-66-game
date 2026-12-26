import { ArrowLeft, Cpu, Smartphone } from 'lucide-react';
import { getBookConfig } from '../../data/chapters';
import { GraphicsQuality } from '../../types/game';
import { NarrationBar } from '../NarrationBar';
import { GatherBuildGame } from './GatherBuildGame';
import { JourneyRunnerGame } from './JourneyRunnerGame';
import { SequencePuzzleGame } from './SequencePuzzleGame';
import { VoyageNavGame } from './VoyageNavGame';

interface MiniGameHostProps {
  bookId: string;
  chapter: number;
  quality: GraphicsQuality;
  onChangeQuality: (q: GraphicsQuality) => void;
  onBack: () => void;
  onComplete: () => void;
}

export function MiniGameHost({
  bookId,
  chapter,
  quality,
  onChangeQuality,
  onBack,
  onComplete,
}: MiniGameHostProps) {
  const config = getBookConfig(bookId);

  return (
    <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-6 sm:px-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b5ae9e] hover:text-[#d4a853]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to {config.title} {chapter}</span>
        </button>

        <button
          type="button"
          onClick={() => onChangeQuality(quality === 'mobile-lite' ? 'pc-high' : 'mobile-lite')}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#f5f0e6]/15 bg-[#151a24] px-3 py-1.5 text-xs font-medium text-[#f5f0e6] hover:border-[#d4a853]"
        >
          {quality === 'mobile-lite' ? (
            <>
              <Smartphone className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
              <span>Mobile Lite</span>
            </>
          ) : (
            <>
              <Cpu className="h-3.5 w-3.5 text-[#d4a853]" aria-hidden="true" />
              <span>PC High</span>
            </>
          )}
        </button>
      </div>

      <div className="mb-4 rounded-xl border border-[#f5f0e6]/10 bg-[#151a24] p-4 sm:p-5">
        <p className="text-xs text-[#d4a853]">
          Book {config.bookNumber} · {config.verseReference}
        </p>
        <h1 className="font-display mt-1 text-2xl font-semibold text-[#f5f0e6]">
          {config.miniGameTitle}
        </h1>
        <p className="mt-1 text-xs text-[#b5ae9e] sm:text-sm">{config.miniGameGoal}</p>
        <div className="mt-3">
          <NarrationBar
            clipId={`minigame_verse_${config.id}`}
            text={`${config.scriptureVerse} ${config.verseReference}`}
            label="Listen to Key Verse"
            compact
          />
        </div>
      </div>

      {config.miniGameType === 'journey_runner' && (
        <JourneyRunnerGame config={config} quality={quality} onComplete={onComplete} />
      )}
      {config.miniGameType === 'gather_build' && (
        <GatherBuildGame config={config} quality={quality} onComplete={onComplete} />
      )}
      {config.miniGameType === 'sequence_puzzle' && (
        <SequencePuzzleGame config={config} onComplete={onComplete} />
      )}
      {config.miniGameType === 'voyage_nav' && (
        <VoyageNavGame config={config} quality={quality} onComplete={onComplete} />
      )}
    </main>
  );
}
