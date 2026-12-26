import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCcw, Trophy, ArrowRight, Sparkles } from 'lucide-react';
import { srsService } from '../services/srsService';
import { storageService } from '../services/storageService';
import { vocabService } from '../services/vocabService';
import { sfxService } from '../services/sfxService';
import { ProgressBar } from '../components/common/ProgressBar';

// Mini-games for review
import { MeaningMatchGame } from '../components/games/MeaningMatchGame';
import { ListeningChoiceGame } from '../components/games/ListeningChoiceGame';
import { ReverseRecallGame } from '../components/games/ReverseRecallGame';
import { ContextClozeGame } from '../components/games/ContextClozeGame';
import { SyllableBuilderGame } from '../components/games/SyllableBuilderGame';

const MAX_RETRIES_PER_WORD = 2;

export function ReviewSessionPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get('mode') || 'due'; // 'due' | 'weak' | 'bookmarks'

  const [words, setWords] = useState([]);
  const [queue, setQueue] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [queueIndex, setQueueIndex] = useState(0);
  const [correctFirstTryCount, setCorrectFirstTryCount] = useState(0);
  const [reattemptCount, setReattemptCount] = useState(0);
  const [failedWordIds, setFailedWordIds] = useState(() => new Set());
  const [streakCount, setStreakCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchPool() {
      try {
        let pool = [];
        if (mode === 'due') {
          pool = await srsService.getDueWords();
        } else if (mode === 'weak') {
          pool = await srsService.getWeakWords();
        } else if (mode === 'bookmarks') {
          const ids = await storageService.getBookmarks();
          pool = vocabService.getWordsByIds(ids);
        }

        if (active) {
          // Cap at 20 unique words per review session for optimal cognitive load
          const capped = pool.slice(0, 20);
          setWords(capped);
          setQueue(
            capped.map((w, idx) => ({
              key: `${w.id}_0_${idx}`,
              word: w,
              isReattempt: false,
              retryCount: 0,
              slotIndex: idx,
            }))
          );
          setIsLoading(false);
        }
      } catch {
        if (active) setIsLoading(false);
      }
    }

    fetchPool();
    return () => {
      active = false;
    };
  }, [mode]);

  const modeLabels = {
    due: { title: 'Due Today Review', subtitle: 'আজকের নির্ধারিত পুনরাবৃত্তি' },
    weak: { title: 'Weak Words Drill', subtitle: 'দুর্বল শব্দ ভাণ্ডার অনুশীলন' },
    bookmarks: { title: 'Saved Words Review', subtitle: 'সেভ করা শব্দসমূহ অনুশীলন' },
  };

  const handleAnswer = async (isCorrect, meta = {}) => {
    const isSkipped = Boolean(meta?.skipped);
    const currentItem = queue[queueIndex];
    const isFirstAttempt = !currentItem?.isReattempt;
    let nextQueue = queue;

    if (!isSkipped) {
      setStreakCount((prev) => (isCorrect ? prev + 1 : 0));

      if (!isFirstAttempt) {
        setReattemptCount((prev) => prev + 1);
      }

      if (currentItem?.word) {
        const wordId = currentItem.word.id;
        const shouldClearWeak = isCorrect && isFirstAttempt && !failedWordIds.has(wordId);
        await srsService.recordWordOutcome(wordId, isCorrect, {
          clearWeakOnCorrect: shouldClearWeak,
        });

        if (isCorrect) {
          if (isFirstAttempt && !failedWordIds.has(wordId)) {
            setCorrectFirstTryCount((prev) => prev + 1);
          }
        } else {
          setFailedWordIds((prev) => {
            const next = new Set(prev);
            next.add(wordId);
            return next;
          });

          // Re-queue missed item at the end of the active session (capped to avoid infinite loop)
          if ((currentItem.retryCount || 0) < MAX_RETRIES_PER_WORD) {
            const nextRetry = (currentItem.retryCount || 0) + 1;
            const retryEntry = {
              key: `${wordId}_retry${nextRetry}_${queue.length}`,
              word: currentItem.word,
              isReattempt: true,
              retryCount: nextRetry,
              slotIndex: queue.length,
              forceGameType: nextRetry >= 2 ? 'meaning_match' : null,
            };
            nextQueue = [...queue, retryEntry];
            setQueue(nextQueue);
          }
        }
      }
    }

    if (queueIndex + 1 < nextQueue.length) {
      setQueueIndex((prev) => prev + 1);
    } else {
      // Completed session — award XP and daily review credit per unique reviewed word
      sfxService.playComplete();
      const uniqueCount = words.length;
      const earnedXP = uniqueCount * 10;
      await Promise.all([
        storageService.addXP(earnedXP),
        storageService.recordReviewsCompleted(uniqueCount),
      ]);
      setIsFinished(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg)]">
        <p className="text-sm font-bold text-[var(--text-muted)] animate-pulse">
          Loading review session...
        </p>
      </div>
    );
  }

  if (words.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-[var(--bg)] text-center">
        <div className="max-w-sm space-y-4 p-6 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[var(--text)]">No Words to Review!</h3>
          <p className="text-xs text-[var(--text-muted)]">
            {mode === 'due'
              ? 'You have zero pending SRS reviews right now. Great job keeping your memory fresh!'
              : mode === 'weak'
              ? 'No weak words recorded! Your recall is in top shape.'
              : 'You have not saved any words to review yet.'}
          </p>
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate('/review');
            }}
            className="w-full py-2.5 rounded-xl bg-[var(--primary)] text-white text-xs font-bold touch-target cursor-pointer"
          >
            Back to Review Tab
          </button>
        </div>
      </div>
    );
  }

  const currentItem = queue[queueIndex];
  const currentWord = currentItem?.word;
  const totalQueueCount = queue.length;
  const progressPercent = totalQueueCount > 0 ? (queueIndex / totalQueueCount) * 100 : 0;
  const prefs = storageService.getPreferencesSync();
  const gameTypes = prefs.listeningExercises === false
    ? ['meaning_match', 'reverse_recall', 'context_cloze', 'syllable_builder']
    : ['meaning_match', 'listening_choice', 'reverse_recall', 'context_cloze', 'syllable_builder'];
  const currentGameType =
    currentItem?.forceGameType || gameTypes[queueIndex % gameTypes.length];
  const uniqueTotal = words.length;
  const earnedXP = uniqueTotal * 10;
  const accuracy = uniqueTotal > 0 ? Math.round((correctFirstTryCount / uniqueTotal) * 100) : 100;
  const showCheers = prefs.motivationalCheers !== false;
  const showBengaliAssist = prefs.bengaliAssist !== false;

  return (
    <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text)] flex flex-col justify-between p-4 lg:p-8 pb-8 lg:pb-8 overflow-y-auto select-none">
      {/* Top Bar */}
      <div className="w-full max-w-lg mx-auto flex items-center justify-between gap-4 mb-4">
        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            setShowExitModal(true);
          }}
          className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1">
          <ProgressBar
            value={isFinished ? 100 : progressPercent}
            max={100}
            color="primary"
            height="h-2.5"
          />
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isFinished && currentItem?.isReattempt && (
            <span
              data-testid="review-retry-badge"
              className="text-[10px] font-bengali font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800"
            >
              পুনঃচেষ্টা
            </span>
          )}
          <span
            data-testid="review-queue-counter"
            className="text-xs font-mono font-bold text-[var(--primary-text)]"
          >
            {Math.min(queueIndex + 1, totalQueueCount)}/{totalQueueCount}
          </span>
        </div>
      </div>

      {/* Main Exercise View */}
      <div className="flex-1 flex items-center justify-center py-2">
        <AnimatePresence mode="wait">
          {!isFinished && currentWord && (
            <div key={currentItem.key} className="w-full">
              {currentGameType === 'meaning_match' && (
                <MeaningMatchGame
                  targetWord={currentWord}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handleAnswer}
                />
              )}
              {currentGameType === 'listening_choice' && (
                <ListeningChoiceGame
                  targetWord={currentWord}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handleAnswer}
                />
              )}
              {currentGameType === 'reverse_recall' && (
                <ReverseRecallGame
                  targetWord={currentWord}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handleAnswer}
                />
              )}
              {currentGameType === 'context_cloze' && (
                <ContextClozeGame
                  targetWord={currentWord}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handleAnswer}
                />
              )}
              {currentGameType === 'syllable_builder' && (
                <SyllableBuilderGame
                  targetWord={currentWord}
                  streak={streakCount}
                  onComplete={handleAnswer}
                />
              )}
            </div>
          )}

          {isFinished && (
            <motion.div
              key="finished"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg mx-auto p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC] sepia:text-[#6E5D4B]">
                  {modeLabels[mode]?.title || 'Review Complete'}
                </span>
                <h2 className="text-2xl font-black text-[var(--text)]">
                  {showCheers ? 'Review Session Finished! 🎉' : 'Review Session Complete'}
                </h2>
                {showBengaliAssist && (
                  <p className="text-xs text-[var(--text-muted)] font-bengali">
                    আপনার অনুশীলনের ফলাফলের ভিত্তিতে স্পেসড রিপিটেশন আপডেট করা হয়েছে।
                  </p>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center">
                  <span className="block text-2xl font-black text-[var(--primary-text)] font-mono">
                    +{earnedXP}
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">XP Earned</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center space-y-0.5">
                  <span className="block text-2xl font-black text-[var(--primary-text)] font-mono">
                    {accuracy}%
                  </span>
                  <span className="block text-[11px] font-semibold text-[var(--text-muted)]">Accuracy</span>
                  <span
                    data-testid="review-accuracy-breakdown"
                    className="block text-[11px] font-bengali font-semibold text-[var(--text-muted)] pt-0.5"
                  >
                    প্রথম চেষ্টায় সঠিক: {correctFirstTryCount} / {uniqueTotal}
                  </span>
                  {reattemptCount > 0 && (
                    <span className="block text-[10px] font-bengali text-[var(--text-muted)]">
                      পুনঃচেষ্টা: {reattemptCount}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  navigate('/review');
                }}
                className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer"
              >
                <span>Return to Review Tab</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Confirm Exit Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4 shadow-xl text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">Quit Review?</h3>
              <p className="text-xs text-[var(--text-muted)]">
                You can resume or practice whenever you like.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  setShowExitModal(false);
                }}
                className="py-2.5 px-3 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)] touch-target cursor-pointer"
              >
                Keep Going
              </button>
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  navigate('/review');
                }}
                className="py-2.5 px-3 rounded-xl bg-rose-600 text-white text-xs font-bold touch-target cursor-pointer"
              >
                Quit Session
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
