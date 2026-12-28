import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle } from 'lucide-react';
import { buildDynamicChapterQuiz } from '../data/dynamicChapterQuiz';
import { loadChapterScripture } from '../data/scriptureLoader';
import { QuizQuestion } from '../types/game';
import { soundEngine } from '../utils/audio';

interface QuizModalProps {
  title: string;
  nkjvRef: string;
  questions: QuizQuestion[];
  bookId?: string;
  bookName?: string;
  chapter?: number;
  useDynamicScriptureQuiz?: boolean;
  onCancel: () => void;
  onPass: (score: number, total: number) => void;
}

export function QuizModal({
  title,
  nkjvRef,
  questions,
  bookId,
  bookName,
  chapter,
  useDynamicScriptureQuiz = false,
  onCancel,
  onPass,
}: QuizModalProps) {
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>(questions);
  const [activeRef, setActiveRef] = useState<string>(nkjvRef);
  const [loadingQuiz, setLoadingQuiz] = useState<boolean>(
    Boolean(useDynamicScriptureQuiz && bookId && bookName && chapter)
  );
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Always reset quiz progress cleanly when the chapter or question set changes,
  // and build a verse-grounded quiz from the chapter text when no curated quiz exists.
  useEffect(() => {
    let cancelled = false;
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
    setActiveQuestions(questions);
    setActiveRef(nkjvRef);

    if (useDynamicScriptureQuiz && bookId && bookName && chapter) {
      setLoadingQuiz(true);
      loadChapterScripture(bookId, chapter)
        .then((loaded) => {
          if (cancelled) return;
          if (loaded.source !== 'study-outline' && loaded.text) {
            const generated = buildDynamicChapterQuiz(
              bookId,
              bookName,
              chapter,
              loaded.text,
              loaded.source === 'builtin' ? 'NKJV' : loaded.nkjvRef
            );
            if (generated && generated.length >= 2) {
              setActiveQuestions(generated);
              setActiveRef(loaded.nkjvRef);
            }
          }
        })
        .catch(() => {
          // Gracefully keep fallback questions when offline
        })
        .finally(() => {
          if (!cancelled) setLoadingQuiz(false);
        });
    } else {
      setLoadingQuiz(false);
    }

    return () => {
      cancelled = true;
    };
  }, [nkjvRef, title, questions, bookId, bookName, chapter, useDynamicScriptureQuiz]);

  if (loadingQuiz) {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-col px-4 pb-20 pt-10 sm:px-6">
        <button
          type="button"
          onClick={onCancel}
          className="mb-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b5ae9e] hover:text-[#d4a853]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>
        <div className="rounded-xl border border-[#f5f0e6]/12 bg-[#151a24] px-6 py-14 text-center">
          <p className="text-xs text-[#d4a853] tabular-nums">
            {nkjvRef} · {title}
          </p>
          <p className="mt-3 text-sm text-[#d9d2c4]">
            Preparing chapter quiz from {bookName ?? ''} Chapter {chapter ?? ''}…
          </p>
        </div>
      </main>
    );
  }

  if (activeQuestions.length === 0) {
    return null;
  }

  const safeIndex = Math.min(index, activeQuestions.length - 1);
  const current = activeQuestions[safeIndex];
  const passThreshold = Math.ceil(activeQuestions.length * 0.6);

  const handleSelect = (optionIdx: number) => {
    if (selected !== null) return;
    setSelected(optionIdx);
    const isCorrect = optionIdx === current.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      soundEngine.playCorrect();
    } else {
      soundEngine.playIncorrect();
    }
  };

  const handleNext = () => {
    if (safeIndex + 1 < activeQuestions.length) {
      setIndex((i) => Math.min(i + 1, activeQuestions.length - 1));
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  const handleRetry = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const passed = score >= passThreshold;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col px-4 pb-20 pt-10 sm:px-6">
      <button
        type="button"
        onClick={onCancel}
        className="mb-5 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium text-[#b5ae9e] hover:text-[#d4a853]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back</span>
      </button>

      <div className="rounded-xl border border-[#f5f0e6]/12 bg-[#151a24] p-6 sm:p-8">
        <p className="text-xs text-[#d4a853] tabular-nums">
          {activeRef} · {title}
        </p>

        {!finished ? (
          <>
            <div className="mt-3 flex items-center justify-between text-xs text-[#b5ae9e] tabular-nums">
              <span>
                Question {safeIndex + 1} of {activeQuestions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#0e1117]">
              <div
                className="h-full bg-[#d4a853] transition-all duration-300"
                style={{ width: `${((safeIndex + (selected !== null ? 1 : 0)) / activeQuestions.length) * 100}%` }}
              />
            </div>

            <h1 className="font-display mt-6 text-xl font-semibold text-[#f5f0e6] sm:text-2xl">
              {current.question}
            </h1>

            <div className="mt-6 space-y-3">
              {current.options.map((option, optIdx) => {
                const isChosen = selected === optIdx;
                const isCorrect = optIdx === current.correctIndex;
                let style =
                  'border-[#f5f0e6]/15 bg-[#0e1117] text-[#e6dfd3] hover:border-[#d4a853]/60';
                if (selected !== null) {
                  if (isCorrect) {
                    style = 'border-[#6c8c58] bg-[#1a261b] text-[#f5f0e6]';
                  } else if (isChosen) {
                    style = 'border-[#b95757] bg-[#2a1717] text-[#f5f0e6]';
                  } else {
                    style = 'border-[#f5f0e6]/10 bg-[#0e1117]/60 text-[#8f897d]';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={selected !== null}
                    onClick={() => handleSelect(optIdx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left text-sm transition-colors disabled:cursor-default ${style}`}
                  >
                    <span>{option}</span>
                    {selected !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8cb373]" aria-hidden="true" />
                    )}
                    {selected !== null && isChosen && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 text-[#df7a7a]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-6 rounded-lg border border-[#f5f0e6]/12 bg-[#0e1117] p-4">
                <p className="text-xs font-semibold text-[#d4a853]">
                  {selected === current.correctIndex ? 'Correct' : 'Note'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#d9d2c4]">
                  {current.explanation}
                </p>
                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="cursor-pointer rounded-md bg-[#d4a853] px-5 py-2 text-xs font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                  >
                    {safeIndex + 1 < activeQuestions.length ? 'Next Question' : 'View Results'}
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="py-4 text-center">
            <h1 className="font-display mt-2 text-3xl font-semibold text-[#f5f0e6]">
              {passed ? 'Quiz Passed' : 'Keep Trying'}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[#d4a853] tabular-nums">
              {score} / {activeQuestions.length} Correct
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#b5ae9e]">
              {passed
                ? 'You met the chapter objective threshold. Continue to display TASK COMPLETE and unlock the next chapter.'
                : `Score at least ${passThreshold} of ${activeQuestions.length} to complete this chapter and unlock the next one.`}
            </p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {passed ? (
                <button
                  type="button"
                  onClick={() => onPass(score, activeQuestions.length)}
                  className="cursor-pointer rounded-md bg-[#d4a853] px-6 py-3 text-sm font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                >
                  Complete Chapter
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="cursor-pointer rounded-md bg-[#d4a853] px-6 py-3 text-sm font-semibold text-[#0e1117] hover:bg-[#e2bc6f]"
                >
                  Retry Quiz
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
