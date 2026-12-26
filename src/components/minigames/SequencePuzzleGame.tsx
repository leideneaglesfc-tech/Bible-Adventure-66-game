import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { BookChapterConfig } from '../../types/game';
import { soundEngine } from '../../utils/audio';

interface SequencePuzzleGameProps {
  config: BookChapterConfig;
  onComplete: () => void;
}

export function SequencePuzzleGame({ config, onComplete }: SequencePuzzleGameProps) {
  const targetSteps = useMemo(
    () =>
      config.sequenceSteps && config.sequenceSteps.length > 0
        ? config.sequenceSteps
        : config.scriptureVerse.split(',').map((s) => s.trim()).filter(Boolean),
    [config]
  );

  const shuffleSteps = (steps: string[], seed: number) => {
    const arr = [...steps];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 7 + seed) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.every((item, idx) => item === steps[idx]) && arr.length > 1) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  };

  const [pool, setPool] = useState<string[]>(() =>
    shuffleSteps(targetSteps, config.bookNumber)
  );
  const [resetCount, setResetCount] = useState(0);

  const [chosen, setChosen] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [won, setWon] = useState(false);

  const handleTap = (phrase: string) => {
    if (won) return;
    const expected = targetSteps[chosen.length];
    if (phrase === expected) {
      const nextChosen = [...chosen, phrase];
      setChosen(nextChosen);
      setPool((prev) => prev.filter((p) => p !== phrase));
      setFeedback(null);
      soundEngine.playCorrect();
      if (nextChosen.length === targetSteps.length) {
        setWon(true);
        soundEngine.playTaskComplete();
      }
    } else {
      setFeedback('Not quite next — check the verse order and try another phrase.');
      soundEngine.playIncorrect();
    }
  };

  const handleReset = () => {
    const nextSeed = resetCount + 1;
    setResetCount(nextSeed);
    setChosen([]);
    setFeedback(null);
    setWon(false);
    setPool(shuffleSteps(targetSteps, config.bookNumber + nextSeed * 3));
  };

  return (
    <div className="rounded-xl border border-[#f5f0e6]/12 bg-[#12161f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f5f0e6]/10 pb-3">
        <p className="text-xs font-semibold text-[#d4a853] tabular-nums">
          Order Progress: {chosen.length} / {targetSteps.length}
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#f5f0e6]/15 px-2.5 py-1 text-xs text-[#d9d2c4] hover:border-[#d4a853]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>

      {/* Placed sequence */}
      <div className="mt-4 min-h-[76px] space-y-2 rounded-lg border border-[#f5f0e6]/10 bg-[#0e1117] p-3.5">
        {chosen.length === 0 ? (
          <p className="text-xs text-[#7f796c]">Tap the first phrase below to begin assembling the sequence.</p>
        ) : (
          chosen.map((item, idx) => (
            <div
              key={item}
              className="flex items-center gap-2.5 rounded-md border border-[#6c8c58]/60 bg-[#182218] px-3.5 py-2.5 text-sm text-[#f5f0e6]"
            >
              <span className="font-semibold text-[#a8c991] tabular-nums">{idx + 1}.</span>
              <span>{item}</span>
            </div>
          ))
        )}
      </div>

      {feedback && (
        <p className="mt-3 text-xs text-[#e3a0a0]">{feedback}</p>
      )}

      {/* Tap pool (large >= 48px touch targets for Android) */}
      {!won ? (
        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {pool.map((phrase) => (
            <button
              key={phrase}
              type="button"
              onClick={() => handleTap(phrase)}
              className="min-h-[52px] cursor-pointer rounded-lg border border-[#d4a853]/45 bg-[#151a24] px-4 py-3 text-left text-sm font-medium text-[#f5f0e6] transition-colors hover:border-[#d4a853] hover:bg-[#1e2330] active:bg-[#d4a853] active:text-[#0e1117]"
            >
              {phrase}
            </button>
          ))}
        </div>
      ) : (
        <div className="mt-5 flex flex-col items-center gap-3 rounded-lg border border-[#d4a853]/50 bg-[#1b1a14] p-5 text-center">
          <CheckCircle2 className="h-8 w-8 text-[#d4a853]" aria-hidden="true" />
          <h3 className="font-display text-xl font-semibold text-[#f5f0e6]">
            Sequence Complete
          </h3>
          <p className="text-xs text-[#d9d2c4]">“{config.scriptureVerse}” — {config.verseReference}</p>
          <button
            type="button"
            onClick={onComplete}
            className="mt-1 cursor-pointer rounded-md bg-[#d4a853] px-5 py-2.5 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
          >
            Continue to Quiz
          </button>
        </div>
      )}
    </div>
  );
}
