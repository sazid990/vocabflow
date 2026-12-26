import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, ArrowLeft, ArrowRight, RotateCcw, Home, BookOpen, Lock } from 'lucide-react';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { srsService } from '../services/srsService';
import { sfxService } from '../services/sfxService';
import { ttsService } from '../services/ttsService';
import { getUnitCapstoneStories, isStoryLevelAvailable } from '../services/storyService';
import { getBatchUnlockInfo, getNextSequentialTarget } from '../services/progressionService';
import { getMilestoneProgress } from '../constants/milestones';
import { ProgressBar } from '../components/common/ProgressBar';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { MilestoneMedal } from '../components/common/MilestoneMedal';

// 6 Mini-Game components + WordPreviewCard
import { WordPreviewCard } from '../components/games/WordPreviewCard';
import { MeaningMatchGame } from '../components/games/MeaningMatchGame';
import { ListeningChoiceGame } from '../components/games/ListeningChoiceGame';
import { ReverseRecallGame } from '../components/games/ReverseRecallGame';
import { SyllableBuilderGame } from '../components/games/SyllableBuilderGame';
import { ContextClozeGame } from '../components/games/ContextClozeGame';
import { QuickPairMatchGame } from '../components/games/QuickPairMatchGame';

function buildPracticeQueue(batchWords) {
  if (!batchWords || batchWords.length < 5) return [];
  const prefs = storageService.getPreferencesSync();
  const listeningAllowed = prefs.listeningExercises !== false;

  const items = [{ type: 'meaning_match', word: batchWords[0], isReattempt: false }];
  if (listeningAllowed) {
    items.push({ type: 'listening_choice', word: batchWords[1], isReattempt: false });
  } else {
    items.push({ type: 'meaning_match', word: batchWords[1], isReattempt: false });
  }
  items.push(
    { type: 'reverse_recall', word: batchWords[2], isReattempt: false },
    { type: 'syllable_builder', word: batchWords[3], isReattempt: false },
    { type: 'context_cloze', word: batchWords[4], isReattempt: false },
    { type: 'quick_pair', word: null, isReattempt: false }
  );
  return items;
}

export function LearnSessionPage() {
  const { unitId, batchIndex: rawBatchIndex } = useParams();
  const batchIndex = parseInt(rawBatchIndex || '0', 10);
  const sessionKey = `${unitId}_${batchIndex}`;
  // Keying the inner session guarantees a 100% clean state reset on every batch change
  // so preview words, exercises, Pair Match, results, and SRS always use the exact same 5 words.
  return <LearnSessionContent key={sessionKey} unitId={unitId} batchIndex={batchIndex} sessionKey={sessionKey} />;
}

function LearnSessionContent({ unitId, batchIndex, sessionKey }) {
  const navigate = useNavigate();
  const location = useLocation();
  const rawReturnTo = location.state?.returnTo;
  const returnTo =
    typeof rawReturnTo === 'string' && rawReturnTo.startsWith('/') && !rawReturnTo.startsWith('//')
      ? rawReturnTo
      : null;

  const handleExitToOrigin = () => {
    sfxService.playTap();
    ttsService.cancel();
    if (returnTo) {
      navigate(returnTo);
    } else if (window.history.length > 1 && window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/home');
    }
  };

  const unit = vocabService.getUnitById(unitId);
  const words = useMemo(() => {
    return vocabService.getWordsForBatch(unitId, batchIndex);
  }, [unitId, batchIndex]);

  // Session Stages: 'preview' | 'practice' | 'summary'
  const [stage, setStage] = useState('preview');
  const [previewIndex, setPreviewIndex] = useState(0);
  const [isReplay, setIsReplay] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);
  const [xpBreakdown, setXpBreakdown] = useState({ base: 0, bonus: 0, correctCount: 0 });

  // Practice Queue State
  const [initialQueue] = useState(() => buildPracticeQueue(words));
  const [queue, setQueue] = useState(initialQueue);
  const initialGradableCount = initialQueue.length;
  const [queueIndex, setQueueIndex] = useState(0);
  const [correctFirstTryCount, setCorrectFirstTryCount] = useState(0);
  const [reattemptCount, setReattemptCount] = useState(0);
  const [streakCount, setStreakCount] = useState(0);
  const [unlockedMilestone, setUnlockedMilestone] = useState(null);
  const [failedWordIds, setFailedWordIds] = useState(() => new Set());
  const [showExitModal, setShowExitModal] = useState(false);
  const [batchStory, setBatchStory] = useState(null);
  const [isStoryCompleted, setIsStoryCompleted] = useState(false);
  const [unitAllBatchesDone, setUnitAllBatchesDone] = useState(false);
  const [unitCapstones, setUnitCapstones] = useState([]);
  const [completedStoriesSet, setCompletedStoriesSet] = useState(() => new Set());
  const [completedBatches, setCompletedBatches] = useState(
    () => storageService.getCompletedBatchesSync()
  );

  // Preload story & capstone metadata + completion state for this batch summary
  useEffect(() => {
    if (!unit) return;
    let active = true;
    Promise.all([
      vocabService.getStoryForBatch(unit.level, unitId, batchIndex),
      storageService.isStoryCompleted(unitId, batchIndex),
      isStoryLevelAvailable(unit.level) ? getUnitCapstoneStories(unitId, unit.level) : Promise.resolve([]),
      storageService.getCompletedStories(),
      storageService.getCompletedBatches(),
    ])
      .then(([loadedStory, done, capList, doneStories, doneBatches]) => {
        if (active) {
          const batchesArr = Array.isArray(doneBatches) ? doneBatches : [];
          setCompletedBatches(batchesArr);
          setBatchStory(loadedStory || null);
          setIsStoryCompleted(Boolean(done));
          setUnitCapstones(Array.isArray(capList) ? capList : []);
          setCompletedStoriesSet(new Set(Array.isArray(doneStories) ? doneStories : []));
          if (isStoryLevelAvailable(unit.level)) {
            setUnitAllBatchesDone([0, 1, 2, 3].every((idx) => batchesArr.includes(`${unitId}_b${idx}`)));
          }
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [unit, unitId, batchIndex]);

  // Handle preview step progression
  const handleNextPreview = () => {
    if (previewIndex + 1 < words.length) {
      setPreviewIndex((prev) => prev + 1);
    } else {
      setStage('practice');
    }
  };

  const handlePrevPreview = () => {
    setPreviewIndex((prev) => Math.max(0, prev - 1));
  };

  // Handle outcome of a practice question
  const handlePracticeOutcome = async (isCorrect, meta = {}) => {
    const isSkipped = Boolean(meta?.skipped);
    const currentItem = queue[queueIndex];
    const isFirstAttempt = !currentItem?.isReattempt;
    let nextCorrectFirstTry = correctFirstTryCount;

    if (!isSkipped) {
      setStreakCount((prev) => (isCorrect ? prev + 1 : 0));

      if (!isFirstAttempt) {
        setReattemptCount((prev) => prev + 1);
      }

      if (currentItem?.word) {
        // Record in SM-2 SRS engine (do not clear weak status via same-session reattempt)
        await srsService.recordWordOutcome(currentItem.word.id, isCorrect, {
          clearWeakOnCorrect: isFirstAttempt && !failedWordIds.has(currentItem.word.id),
        });

        if (isCorrect) {
          if (isFirstAttempt && !failedWordIds.has(currentItem.word.id)) {
            nextCorrectFirstTry = correctFirstTryCount + 1;
            setCorrectFirstTryCount(nextCorrectFirstTry);
          }
        } else {
          // Re-queue word for reinforcement (excluded from first-attempt accuracy denominator)
          setFailedWordIds((prev) => new Set([...prev, currentItem.word.id]));
          setQueue((prev) => [
            ...prev,
            {
              type: currentItem.type === 'syllable_builder' ? 'meaning_match' : currentItem.type,
              word: currentItem.word,
              isReattempt: true,
            },
          ]);
        }
      } else if (isCorrect && isFirstAttempt) {
        // QuickPair match game
        nextCorrectFirstTry = correctFirstTryCount + 1;
        setCorrectFirstTryCount(nextCorrectFirstTry);
      }
    }

    // Advance queue or finish
    if (queueIndex + 1 < queue.length) {
      setQueueIndex((prev) => prev + 1);
    } else {
      // Finish session with exact final first-try count (avoids stale closure)
      await finalizeSession(nextCorrectFirstTry);
    }
  };

  const finalizeSession = async (finalCorrectFirstTry = correctFirstTryCount) => {
    const [wasAlreadyCompleted, beforeCount] = await Promise.all([
      storageService.isBatchCompleted(unitId, batchIndex),
      storageService.getLearnedWordsCount(),
    ]);
    const prevMilestoneNum = getMilestoneProgress(beforeCount).current.number;

    if (wasAlreadyCompleted) {
      setIsReplay(true);
      setEarnedXP(0);
      setXpBreakdown({ base: 0, bonus: 0, correctCount: 0 });
      setUnlockedMilestone(null);
      await storageService.recordStudiedWordCount(0);
    } else {
      const baseXP = 50;
      const bonusXP = finalCorrectFirstTry * 10;
      const xp = baseXP + bonusXP;
      setIsReplay(false);
      setEarnedXP(xp);
      setXpBreakdown({ base: baseXP, bonus: bonusXP, correctCount: finalCorrectFirstTry });
      await Promise.all([
        storageService.markBatchCompleted(unitId, batchIndex),
        storageService.recordStudiedWordCount(words.length),
        storageService.addXP(xp),
      ]);
      const afterCount = await storageService.getLearnedWordsCount();
      const nextProg = getMilestoneProgress(afterCount);
      if (nextProg.current.number > prevMilestoneNum) {
        setUnlockedMilestone(nextProg.current);
      } else {
        setUnlockedMilestone(null);
      }
    }
    const batchesNow = await storageService.getCompletedBatches();
    const safeBatches = Array.isArray(batchesNow) ? batchesNow : [];
    setCompletedBatches(safeBatches);
    if (isStoryLevelAvailable(unit?.level)) {
      setUnitAllBatchesDone([0, 1, 2, 3].every((idx) => safeBatches.includes(`${unitId}_b${idx}`)));
    }
    sfxService.playComplete();
    setStage('summary');
  };

  // Per-level sequential lock info (used to guard direct URL access before session starts)
  const unlockInfo = useMemo(
    () => getBatchUnlockInfo(unitId, batchIndex, completedBatches),
    [unitId, batchIndex, completedBatches]
  );

  // Calculate Next Batch target within the same unit/level
  const nextTarget = useMemo(() => {
    if (!unit) return { unitId, batchIndex: 0 };
    return getNextSequentialTarget(unit.id, batchIndex);
  }, [unit, batchIndex, unitId]);

  if (!unit || !words || words.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <p className="text-sm font-bold text-[var(--text)]">Batch data not found.</p>
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate('/home');
            }}
            className="px-4 py-2 rounded-xl bg-[var(--primary)] text-white text-xs font-bold cursor-pointer"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  // Direct URL Lock Guard (allow summary screen after finishing the batch we just unlocked)
  if (stage !== 'summary' && !unlockInfo.unlocked) {
    const targetPlayable = unlockInfo.nextPlayable;
    return (
      <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text)] flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-md rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6 lg:p-8 shadow-md text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto shrink-0 aspect-square">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-center gap-2">
              <CEFRBadge level={unit.level} size="xs" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Unit {unit.unitNumber || unit.unit_num} • Batch {batchIndex + 1}
              </span>
            </div>
            <h2 className="text-xl font-black text-[var(--text)] font-bengali">
              এই ব্যাচটি এখনো লক করা আছে
            </h2>
            <p className="text-sm text-[var(--text-muted)] font-bengali">
              {unlockInfo.messageBn}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {unlockInfo.messageEn}
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            {targetPlayable && (
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  navigate(`/learn/${targetPlayable.unitId}/${targetPlayable.batchIndex}`);
                }}
                className="w-full py-3 px-4 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-bold flex items-center justify-center gap-2 transition-all touch-target cursor-pointer"
              >
                <span>
                  Start Unlocked Batch (Unit {targetPlayable.unit?.unitNumber || targetPlayable.unit?.unit_num} • Batch {targetPlayable.batchNumber})
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                navigate('/home');
              }}
              className="w-full py-3 px-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] text-sm font-bold flex items-center justify-center gap-2 hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentItem = queue[queueIndex];
  const progressPercent = queue.length > 0 ? (queueIndex / queue.length) * 100 : 0;
  const totalGradableQuestions = initialGradableCount || queue.filter((q) => !q.isReattempt).length;
  const accuracy =
    totalGradableQuestions > 0
      ? Math.round((correctFirstTryCount / totalGradableQuestions) * 100)
      : 100;
  const sessionPrefs = storageService.getPreferencesSync();
  const showBengaliAssist = sessionPrefs.bengaliAssist !== false;
  const showCheers = sessionPrefs.motivationalCheers !== false;

  return (
    <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text)] flex flex-col justify-between p-4 lg:p-8 pb-8 lg:pb-8 overflow-y-auto select-none">
      {/* ─── Top Bar: Close Button & Progress ─── */}
      <div className="w-full max-w-lg mx-auto flex items-center justify-between gap-4 mb-4">
        <button
          type="button"
          data-testid="learn-back-btn"
          onClick={() => {
            sfxService.playTap();
            ttsService.cancel();
            setShowExitModal(true);
          }}
          className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
          title="ফিরে যান"
          aria-label="ফিরে যান"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex-1">
          {stage === 'practice' ? (
            <ProgressBar
              value={progressPercent}
              max={100}
              color="primary"
              height="h-2.5"
            />
          ) : stage === 'preview' ? (
            <div className="flex items-center gap-1.5 justify-center">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full transition-all ${
                    i <= previewIndex ? 'bg-[var(--primary)]' : 'bg-[var(--border)]'
                  }`}
                />
              ))}
            </div>
          ) : (
            <div className="h-2.5 w-full bg-[var(--primary)] rounded-full" />
          )}
        </div>

        <CEFRBadge level={unit.level} size="xs" />
      </div>

      {/* ─── Main Content Interactive Stages ─── */}
      <div className="flex-1 flex items-center justify-center py-2">
        <AnimatePresence mode="wait">
          {stage === 'preview' && (
            <WordPreviewCard
              key={`${sessionKey}_preview_${previewIndex}`}
              word={words[previewIndex]}
              index={previewIndex}
              total={words.length}
              onNext={handleNextPreview}
              onPrev={handlePrevPreview}
            />
          )}

          {stage === 'practice' && currentItem && (
            <div key={`${sessionKey}_practice_${queueIndex}`} className="w-full">
              {currentItem.type === 'meaning_match' && (
                <MeaningMatchGame
                  targetWord={currentItem.word}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handlePracticeOutcome}
                />
              )}
              {currentItem.type === 'listening_choice' && (
                <ListeningChoiceGame
                  targetWord={currentItem.word}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handlePracticeOutcome}
                />
              )}
              {currentItem.type === 'reverse_recall' && (
                <ReverseRecallGame
                  targetWord={currentItem.word}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handlePracticeOutcome}
                />
              )}
              {currentItem.type === 'syllable_builder' && (
                <SyllableBuilderGame
                  targetWord={currentItem.word}
                  streak={streakCount}
                  onComplete={handlePracticeOutcome}
                />
              )}
              {currentItem.type === 'context_cloze' && (
                <ContextClozeGame
                  targetWord={currentItem.word}
                  batchWords={words}
                  streak={streakCount}
                  onComplete={handlePracticeOutcome}
                />
              )}
              {currentItem.type === 'quick_pair' && (
                <QuickPairMatchGame
                  batchWords={words}
                  onComplete={handlePracticeOutcome}
                />
              )}
            </div>
          )}

          {stage === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg mx-auto p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                {isReplay ? (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-semibold text-[var(--text-muted)]">
                    <span>Practice Replay • Already Learned (+0 XP)</span>
                  </div>
                ) : (
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC] sepia:text-[#6E5D4B]">
                    Micro-Batch {batchIndex + 1} Complete
                  </span>
                )}
                <h2 className="text-2xl lg:text-3xl font-black text-[var(--text)] mt-1">
                  {isReplay
                    ? 'Review Finished!'
                    : showCheers
                    ? 'Words Learned! 🎉'
                    : 'Batch Complete'}
                </h2>
                {showBengaliAssist && (
                  <p className="text-xs text-[var(--text-muted)] font-bengali">
                    {isReplay
                      ? 'আপনি পূর্বের অনুশীলিত শব্দগুলো পুনরায় সফলভাবে অনুশীলন করেছেন।'
                      : 'অভিনন্দন! আপনি ৫টি নতুন শব্দের প্রাথমিক অনুশীলন সম্পন্ন করেছেন।'}
                  </p>
                )}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center space-y-0.5">
                  <span className="block text-2xl font-black text-[var(--primary-text)] font-mono">
                    +{earnedXP}
                  </span>
                  <span className="block text-[11px] font-semibold text-[var(--text-muted)]">
                    {isReplay ? 'XP (Replay)' : 'XP Earned'}
                  </span>
                  {!isReplay && xpBreakdown.base > 0 && (
                    <span
                      data-testid="xp-breakdown"
                      className="block text-xs font-bengali font-semibold text-[var(--text-muted)] pt-0.5 leading-snug"
                    >
                      {xpBreakdown.bonus > 0
                        ? `বেস +${xpBreakdown.base} XP • সঠিক উত্তর বোনাস +${xpBreakdown.bonus} XP (${xpBreakdown.correctCount}×10)`
                        : `বেস ব্যাচ সম্পন্ন +${xpBreakdown.base} XP`}
                    </span>
                  )}
                </div>
                <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center space-y-0.5">
                  <span className="block text-2xl font-black text-[var(--primary-text)] font-mono">
                    {accuracy}%
                  </span>
                  <span className="block text-[11px] font-semibold text-[var(--text-muted)]">Accuracy</span>
                  <span
                    data-testid="accuracy-breakdown"
                    className="block text-xs font-bengali font-semibold text-[var(--text-muted)] pt-0.5"
                  >
                    প্রথম চেষ্টায় সঠিক: {correctFirstTryCount} / {totalGradableQuestions}
                  </span>
                  {reattemptCount > 0 && (
                    <span className="block text-xs font-bengali text-[var(--text-muted)]">
                      পুনঃচেষ্টা: {reattemptCount}
                    </span>
                  )}
                </div>
              </div>

              {unlockedMilestone && showCheers && (
                <div className="p-3.5 rounded-2xl bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] flex items-center justify-center gap-3 text-left">
                  <MilestoneMedal number={unlockedMilestone.number} unlocked size="md" />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary-text)] block">
                      New Milestone Unlocked!
                    </span>
                    <span className="text-sm font-black text-[var(--text)]">
                      {unlockedMilestone.title} • {unlockedMilestone.target} {unlockedMilestone.target === 1 ? 'Word' : 'Words'}
                    </span>
                  </div>
                </div>
              )}

              {/* Learned Word Pills */}
              <div className="space-y-2 text-left">
                <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                  Words Added to SRS:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {words.map((w) => (
                    <span
                      key={w.id}
                      className="text-xs px-2.5 py-1 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] font-semibold"
                    >
                      {w.word}{' '}
                      {showBengaliAssist && (
                        <span className="font-bengali text-[var(--text-muted)]">({w.meaning_bn})</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Phase 3 Story & Speaking Bridge CTA */}
              {batchStory ? (
                <div className="p-4 rounded-2xl bg-[var(--primary-subtle)]/60 border border-[var(--border)] text-left space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary-text)] flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Real-Life Story &amp; Speaking Bridge</span>
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)]">
                      {isStoryCompleted ? 'Completed' : '+25 XP'}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-[var(--text)] leading-snug">
                      {batchStory.episode_title_en}
                    </p>
                    {showBengaliAssist && batchStory.episode_title_bn && (
                      <p className="text-xs font-bengali text-[var(--text-muted)]">
                        {batchStory.episode_title_bn}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-[var(--bg)] border border-dashed border-[var(--border)] text-center space-y-1 opacity-80">
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--secondary)]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Real-Life Story Bridge ({unit.level})</span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Episodic story scenes for Level {unit.level} will unlock soon.
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                {batchStory && (
                  <button
                    type="button"
                    onClick={() => {
                      sfxService.playTap();
                      navigate(`/story/${unitId}/${batchIndex}`, {
                        state: returnTo ? { returnTo } : undefined,
                      });
                    }}
                    className={`w-full py-3.5 px-5 rounded-2xl font-bold text-sm lg:text-base flex items-center justify-center gap-2 transition-all touch-target cursor-pointer ${
                      !isStoryCompleted
                        ? 'bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-sm'
                        : 'bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{isStoryCompleted ? 'Read the Story Again' : 'Read the Story'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                {isStoryLevelAvailable(unit?.level) && unitAllBatchesDone && unitCapstones.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--primary)]/35 text-left space-y-3">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary-text)] flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" />
                        <span>All 20 Words Learned — 2 Full-Unit Stories Ready!</span>
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {unitCapstones.map((cp, idx) => {
                        const cIdx = cp.capstone_index ?? idx;
                        const capDone = completedStoriesSet.has(`${unitId}_c${cIdx}`);
                        return (
                          <button
                            key={cIdx}
                            type="button"
                            onClick={() => {
                              sfxService.playTap();
                              navigate(`/story/${unitId}/capstone/${cIdx}`, {
                                state: returnTo ? { returnTo } : undefined,
                              });
                            }}
                            className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)] text-left transition-all cursor-pointer flex flex-col justify-between gap-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                Full-Unit Story {cIdx + 1}
                              </span>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--primary-subtle)] text-[var(--primary-text)]">
                                {capDone ? 'Completed' : '+40 XP'}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-[var(--text)] leading-snug line-clamp-2">
                              {cp.episode_title_en}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {nextTarget && (
                  <button
                    type="button"
                    onClick={() => {
                      sfxService.playTap();
                      navigate(`/learn/${nextTarget.unitId}/${nextTarget.batchIndex}`, {
                        state: returnTo ? { returnTo } : undefined,
                      });
                    }}
                    className={`w-full py-3.5 px-5 rounded-2xl font-bold text-sm lg:text-base flex items-center justify-center gap-2 transition-all touch-target cursor-pointer ${
                      !batchStory || isStoryCompleted
                        ? 'bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-sm'
                        : 'bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface)]'
                    }`}
                  >
                    <span>Continue to Next Batch</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleExitToOrigin}
                  className="w-full py-3 px-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] font-bold text-xs lg:text-sm flex items-center justify-center gap-2 hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
                >
                  <Home className="w-4 h-4" />
                  <span>{returnTo?.includes('view=roadmap') ? 'Return to Learning Roadmap' : returnTo === '/stories' || returnTo?.startsWith('/stories?') ? 'Return to Stories' : 'Return Home'}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ─── Confirm Exit Modal ─── */}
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
              <h3 className="text-base font-bold text-[var(--text)]">Leave Session?</h3>
              <p className="text-xs text-[var(--text-muted)]">
                If you exit now, progress in this 5-word micro-batch won't be recorded.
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
                Keep Learning
              </button>
              <button
                type="button"
                data-testid="learn-confirm-exit-btn"
                onClick={handleExitToOrigin}
                className="py-2.5 px-3 rounded-xl bg-rose-600 text-white text-xs font-bold touch-target cursor-pointer"
              >
                Exit Session
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
