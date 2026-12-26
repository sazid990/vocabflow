import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Trophy, Timer, Volume2, Square, RotateCcw, AlertCircle } from 'lucide-react';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { ttsService } from '../services/ttsService';
import { useTTS } from '../hooks/useTTS';
import { sfxService } from '../services/sfxService';
import { generateFourOptions, isTrueMultiSyllableWord } from '../utils/gameUtils';
import { SyllableBuilderGame } from '../components/games/SyllableBuilderGame';

function buildChallengePool(challengeId) {
  const prefs = storageService.getPreferencesSync();
  const completedBatches = storageService.getCompletedBatchesSync();
  let srsIds = [];
  try {
    const rawSrs = localStorage.getItem('vocabflow_srs_items');
    if (rawSrs) {
      const parsed = JSON.parse(rawSrs);
      if (parsed && typeof parsed === 'object') srsIds = Object.keys(parsed);
    }
  } catch {
    srsIds = [];
  }

  const { words, allowedLevels } = vocabService.getScopedChallengePool({
    completedBatches,
    srsIds,
    startingLevel: prefs?.startingLevel || 'A0',
  });

  if (challengeId === 'syllable-master') {
    const multi = words.filter((w) => isTrueMultiSyllableWord(w));
    return { pool: multi.length >= 4 ? multi : words, allowedLevels };
  }
  return { pool: words, allowedLevels };
}

function pickNextRound(pool, prevWordId = null) {
  if (!pool || pool.length === 0) return { word: null, options: [], roundKey: `empty_${Date.now()}` };
  const candidates =
    pool.length > 1 && prevWordId ? pool.filter((w) => w.id !== prevWordId) : pool;
  const word = candidates[Math.floor(Math.random() * candidates.length)] || pool[0];
  const options = word ? generateFourOptions(word, [word], 'meaning_bn') : [];
  return {
    word,
    options,
    roundKey: `${word?.id || 'w'}_${Math.random().toString(36).slice(2, 8)}`,
  };
}

export function ChallengeSessionPage() {
  const { challengeId } = useParams();
  const navigate = useNavigate();
  const {
    isPlaying: isTTSPlaying,
    activeAudioId: activeTTSId,
    audioError: ttsError,
    errorAudioId: ttsErrorId,
    toggleSpeak,
  } = useTTS();

  const { pool: initialPool, allowedLevels } = useMemo(
    () => buildChallengePool(challengeId),
    [challengeId]
  );
  const poolRef = useRef(initialPool);
  useEffect(() => {
    poolRef.current = initialPool;
  }, [initialPool]);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isNewHigh, setIsNewHigh] = useState(false);
  const [hasStarted, setHasStarted] = useState(() => challengeId !== 'speed-blitz');
  const [isGameOver, setIsGameOver] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);
  const [isQuitting, setIsQuitting] = useState(false);

  // Mode-specific state
  const [timeLeft, setTimeLeft] = useState(60); // for speed-blitz
  const [lives, setLives] = useState(3); // for audio-survival
  const [dailyIndex, setDailyIndex] = useState(0); // for daily-20-mix

  // Current question word initialized strictly from scoped pool (defaults to A0)
  const [round, setRound] = useState(() => pickNextRound(initialPool));

  const [hasAnswered, setHasAnswered] = useState(false);
  const [selectedOptId, setSelectedOptId] = useState(null);

  const timerRef = useRef(null);
  const timeoutsRef = useRef([]);
  const scoreRef = useRef(0);
  const endedRef = useRef(false);
  const persistedRef = useRef(false);
  const scoredCurrentRoundRef = useRef(false);

  const clearScheduledTimeouts = useCallback(() => {
    timeoutsRef.current.forEach((id) => clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  const scheduleTimeout = useCallback((fn, delay) => {
    const id = setTimeout(() => {
      timeoutsRef.current = timeoutsRef.current.filter((t) => t !== id);
      fn();
    }, delay);
    timeoutsRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      clearScheduledTimeouts();
    };
  }, [clearScheduledTimeouts]);

  // Load existing high score
  useEffect(() => {
    let active = true;
    storageService
      .getChallengeHighScore(challengeId)
      .then((hs) => {
        if (active) setHighScore(hs);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [challengeId]);

  // Audio-survival initial speech
  useEffect(() => {
    if (challengeId === 'audio-survival' && round.word?.word) {
      const timer = setTimeout(() => {
        ttsService.speak(round.word.word);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [challengeId, round.roundKey, round.word]);

  const persistChallengeResult = useCallback(
    async (finalScore, { isQuit = false } = {}) => {
      if (persistedRef.current) return { isNewHigh: false, highScore };
      persistedRef.current = true;
      const safeScore = Math.max(0, Number(finalScore) || 0);
      if (isQuit && safeScore <= 0) {
        return { isNewHigh: false, highScore };
      }
      const res = await storageService.saveChallengeScore(challengeId, safeScore);
      const earnedXP = isQuit ? safeScore * 5 : Math.max(20, safeScore * 5);
      if (earnedXP > 0) {
        await storageService.addXP(earnedXP);
      }
      return res;
    },
    [challengeId, highScore]
  );

  const endGame = useCallback(
    async (finalScore) => {
      if (endedRef.current) return;
      endedRef.current = true;
      setIsGameOver(true);
      if (timerRef.current) clearInterval(timerRef.current);
      clearScheduledTimeouts();
      sfxService.playComplete();

      const res = await persistChallengeResult(finalScore, { isQuit: false });
      if (res?.isNewHigh) {
        setIsNewHigh(true);
        setHighScore(Math.max(0, Number(finalScore) || 0));
      }
    },
    [clearScheduledTimeouts, persistChallengeResult]
  );

  const handleQuitConfirm = async () => {
    if (isQuitting) return;
    setIsQuitting(true);
    sfxService.playTap();
    if (timerRef.current) clearInterval(timerRef.current);
    clearScheduledTimeouts();
    endedRef.current = true;
    try {
      // Persist High Score and earned XP before leaving when score > 0
      await persistChallengeResult(scoreRef.current, { isQuit: true });
    } finally {
      navigate('/challenges');
    }
  };

  // Speed-blitz timer (starts ONLY after the learner taps "শুরু করুন" on the Ready gate)
  useEffect(() => {
    if (challengeId === 'speed-blitz' && hasStarted && !isGameOver) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            endGame(scoreRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timerRef.current);
    }
  }, [challengeId, hasStarted, isGameOver, endGame]);

  const advanceToNextWord = useCallback((prevWordId = null) => {
    if (endedRef.current) return;
    scoredCurrentRoundRef.current = false;
    const next = pickNextRound(poolRef.current, prevWordId);
    setRound(next);
    setHasAnswered(false);
    setSelectedOptId(null);

    if (challengeId === 'audio-survival' && next.word?.word) {
      scheduleTimeout(() => {
        ttsService.speak(next.word.word);
      }, 200);
    }
  }, [challengeId, scheduleTimeout]);

  const incrementScoreSync = () => {
    const nextScore = scoreRef.current + 1;
    scoreRef.current = nextScore;
    setScore(nextScore);
    return nextScore;
  };

  const handleMultipleChoiceSelect = (opt) => {
    if (hasAnswered || isGameOver) return;
    setHasAnswered(true);
    setSelectedOptId(opt.id);

    sfxService.playTap();
    const isCorrect = opt.isCorrect;
    if (isCorrect) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      if (nextStreak >= 2) {
        sfxService.playCombo(nextStreak);
      } else {
        sfxService.playCorrect();
      }
      incrementScoreSync();
    } else {
      setStreak(0);
      sfxService.playWrong();
    }

    const currentWordId = round.word?.id || null;

    if (challengeId === 'speed-blitz') {
      if (isCorrect) {
        ttsService.speak(round.word.word);
      }
      scheduleTimeout(() => {
        advanceToNextWord(currentWordId);
      }, 450);
    } else if (challengeId === 'audio-survival') {
      if (isCorrect) {
        scheduleTimeout(() => {
          advanceToNextWord(currentWordId);
        }, 500);
      } else {
        const remainingLives = lives - 1;
        setLives(remainingLives);
        if (remainingLives <= 0) {
          endGame(scoreRef.current);
        } else {
          scheduleTimeout(() => {
            advanceToNextWord(currentWordId);
          }, 600);
        }
      }
    } else if (challengeId === 'daily-20-mix') {
      if (isCorrect) {
        ttsService.speak(round.word.word);
      }
      scheduleTimeout(() => {
        if (dailyIndex + 1 >= 20) {
          endGame(scoreRef.current);
        } else {
          setDailyIndex((prev) => prev + 1);
          advanceToNextWord(currentWordId);
        }
      }, 500);
    }
  };

  // Fires immediately on "Check Word" so Score increments 0 -> 1 with zero lag!
  const handleSyllableResultChecked = (isCorrect) => {
    if (scoredCurrentRoundRef.current || endedRef.current) return;
    scoredCurrentRoundRef.current = true;
    if (isCorrect) {
      setStreak((prev) => prev + 1);
      incrementScoreSync();
    } else {
      setStreak(0);
    }
  };

  const handleSyllableComplete = (isCorrect) => {
    if (!scoredCurrentRoundRef.current) {
      handleSyllableResultChecked(isCorrect);
    }
    if (isCorrect) {
      advanceToNextWord(round.word?.id || null);
    } else {
      endGame(scoreRef.current);
    }
  };

  const challengeTitles = {
    'speed-blitz': '60s Speed Blitz',
    'audio-survival': 'Audio-Only Survival',
    'syllable-master': 'Syllable Master',
    'daily-20-mix': 'Daily 20 Mix',
  };

  const currentWord = round.word;
  const options = round.options;
  const levelLabel =
    allowedLevels.length === 1
      ? `${allowedLevels[0]} Pool`
      : `${allowedLevels[0]}–${allowedLevels[allowedLevels.length - 1]} Pool`;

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
          aria-label="Quit challenge"
          className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Challenge Stats Indicator */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap justify-end">
          <span
            data-testid="challenge-level-scope"
            className="text-[10px] font-bold px-2 py-1 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)]"
          >
            {levelLabel}
          </span>

          {challengeId === 'speed-blitz' && (
            <div
              data-testid="speed-blitz-timer"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono font-bold text-sm ${
                hasStarted && timeLeft <= 10
                  ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 border-rose-300 dark:border-rose-800 animate-pulse'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--primary-text)]'
              }`}
            >
              <Timer className="w-4 h-4" />
              <span>{timeLeft}s</span>
            </div>
          )}

          {challengeId === 'audio-survival' && (
            <div className="flex items-center gap-1">
              {[1, 2, 3].map((heart) => (
                <Heart
                  key={heart}
                  className={`w-5 h-5 transition-all ${
                    heart <= lives
                      ? 'fill-rose-500 text-rose-500 scale-105'
                      : 'text-[var(--border)] opacity-30'
                  }`}
                />
              ))}
            </div>
          )}

          {challengeId === 'daily-20-mix' && (
            <span className="text-xs font-mono font-bold text-[var(--primary-text)]">
              Question {dailyIndex + 1} / 20
            </span>
          )}

          <div
            data-testid="challenge-score-badge"
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--primary-subtle)] border border-[var(--primary)]/20 text-[var(--primary-text)] text-xs font-bold font-mono"
          >
            <span>Score: {score}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Stage */}
      <div className="flex-1 flex items-center justify-center py-2">
        <AnimatePresence mode="wait">
          {challengeId === 'speed-blitz' && !hasStarted && !isGameOver && (
            <motion.div
              key="speed-blitz-ready"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              data-testid="speed-blitz-ready-card"
              className="w-full max-w-lg mx-auto p-6 sm:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto">
                <Timer className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[var(--secondary)]">
                  60s Speed Blitz
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[var(--text)] tracking-tight">
                  Speed Blitz • <span className="font-bengali">প্রস্তুত?</span>
                </h2>
                <p
                  data-testid="speed-blitz-ready-subtitle"
                  className="text-sm sm:text-[15px] font-bengali font-medium text-[var(--text)]/85 dark:text-[#D6E0EC] sepia:text-[#3B2F22] leading-relaxed max-w-sm mx-auto"
                >
                  ৬০ সেকেন্ডের মধ্যে যত বেশি সম্ভব শব্দের সঠিক অর্থ বেছে নিন। প্রতিটি সঠিক উত্তরে +5 XP। টাইমার এখনো বন্ধ আছে।
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)]">
                <Timer className="w-4 h-4 text-[var(--primary-text)]" />
                <span className="font-mono">60s</span>
                <span aria-hidden="true" className="opacity-40">•</span>
                <span className="font-bengali">{levelLabel}</span>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  data-testid="speed-blitz-start-btn"
                  onClick={() => {
                    sfxService.playTap();
                    setTimeLeft(60);
                    setHasStarted(true);
                  }}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white sepia:text-[#FFFDF7] font-bold font-bengali text-sm sm:text-base shadow-sm transition-all active:scale-[0.99] touch-target cursor-pointer"
                >
                  শুরু করুন (Start Blitz)
                </button>
              </div>
            </motion.div>
          )}

          {hasStarted && !isGameOver && currentWord && (
            <div key={round.roundKey} className="w-full max-w-lg mx-auto">
              {challengeId === 'syllable-master' ? (
                <SyllableBuilderGame
                  targetWord={currentWord}
                  streak={streak}
                  onResultChecked={handleSyllableResultChecked}
                  onComplete={handleSyllableComplete}
                />
              ) : (
                <div className="p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md space-y-6">
                  <div className="text-center space-y-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC]">
                      {challengeTitles[challengeId]}
                    </span>

                    {challengeId === 'audio-survival' ? (
                      <div className="py-6 space-y-3">
                        <button
                          type="button"
                          onClick={() =>
                            toggleSpeak(currentWord.word, `challenge_${currentWord.id}`, {
                              userInitiated: true,
                            })
                          }
                          aria-label={
                            isTTSPlaying && activeTTSId === `challenge_${currentWord.id}`
                              ? 'Stop audio'
                              : 'Replay audio'
                          }
                          aria-pressed={
                            isTTSPlaying && activeTTSId === `challenge_${currentWord.id}`
                          }
                          className={`w-20 h-20 rounded-full text-white flex items-center justify-center mx-auto shadow-lg hover:scale-105 active:scale-95 transition-all touch-target cursor-pointer ${
                            isTTSPlaying && activeTTSId === `challenge_${currentWord.id}`
                              ? 'bg-[var(--secondary)] ring-4 ring-[var(--secondary-subtle)]'
                              : 'bg-[var(--primary)] dark:ring-4 dark:ring-[#255BB5]/25'
                          }`}
                        >
                          {isTTSPlaying && activeTTSId === `challenge_${currentWord.id}` ? (
                            <Square className="w-8 h-8 fill-current text-white" />
                          ) : (
                            <Volume2 className="w-10 h-10 text-white" />
                          )}
                        </button>
                        <p className="text-xs font-semibold text-[var(--primary-text)]">
                          {isTTSPlaying && activeTTSId === `challenge_${currentWord.id}`
                            ? 'Playing… Tap to stop'
                            : 'Tap to replay spoken audio (No text given)'}
                        </p>
                        {ttsError && ttsErrorId === `challenge_${currentWord.id}` && (
                          <p
                            role="alert"
                            className="inline-flex items-center gap-1.5 text-[11px] font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] px-3 py-1.5 rounded-xl"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{ttsError}</span>
                          </p>
                        )}
                      </div>
                    ) : (
                      <div className="py-4">
                        <h2
                          data-testid="challenge-word-heading"
                          className="text-3xl font-black text-[var(--text)] tracking-tight"
                        >
                          {currentWord.word}
                        </h2>
                        <p
                          data-testid="challenge-word-level"
                          className="text-xs font-mono text-[var(--text-muted)] mt-1"
                        >
                          {currentWord.level} Level
                        </p>
                      </div>
                    )}
                  </div>

                  {/* 4 Options Grid */}
                  <div className="grid grid-cols-1 gap-2.5">
                    {options.map((opt) => {
                      let style =
                        'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]';

                      if (hasAnswered) {
                        if (opt.isCorrect) {
                          style =
                            'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] ring-2 ring-[#1B365D]/20 sepia:ring-[#B23F35]/20';
                        } else if (opt.id === selectedOptId) {
                          style =
                            'bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] ring-2 ring-[#8C2D2D]/20 sepia:ring-[#B23F35]/25';
                        } else {
                          style =
                            'text-[#8A857C] dark:text-[#8899A6] sepia:text-[#6E5D4B] bg-[#FAF8F5] dark:bg-[#151D28] sepia:bg-[#EAE0C8] border-[#EAE5DC] dark:border-[#243042] sepia:border-[#DDD1B5] opacity-75';
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={hasAnswered}
                          onClick={() => handleMultipleChoiceSelect(opt)}
                          className={`p-3.5 rounded-2xl border font-bengali font-bold text-sm lg:text-base flex items-center justify-between transition-all touch-target cursor-pointer ${style}`}
                        >
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {isGameOver && (
            <motion.div
              key="gameover"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg mx-auto p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md text-center space-y-6"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
                <Trophy className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
                  Challenge Over
                </span>
                <h2 className="text-3xl font-black text-[var(--text)]">
                  {isNewHigh ? '🎉 New High Score!' : 'Well Played!'}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  {challengeTitles[challengeId]}
                </p>
              </div>

              {/* Score Display */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center">
                  <span className="block text-3xl font-black text-[var(--primary-text)] font-mono">
                    {score}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">Your Score</span>
                </div>
                <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center">
                  <span className="block text-3xl font-black text-amber-600 dark:text-amber-400 font-mono">
                    {highScore}
                  </span>
                  <span className="text-xs font-semibold text-[var(--text-muted)]">High Score</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    sfxService.playTap();
                    clearScheduledTimeouts();
                    endedRef.current = false;
                    persistedRef.current = false;
                    scoredCurrentRoundRef.current = false;
                    scoreRef.current = 0;
                    setScore(0);
                    setStreak(0);
                    setTimeLeft(60);
                    setLives(3);
                    setDailyIndex(0);
                    setHasStarted(true);
                    setIsGameOver(false);
                    setIsNewHigh(false);
                    advanceToNextWord(null);
                  }}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Play Again</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sfxService.playTap();
                    navigate('/challenges');
                  }}
                  className="w-full py-3 px-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text)] font-bold text-xs lg:text-sm flex items-center justify-center gap-2 hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
                >
                  <span>Back to Challenges</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Exit Modal */}
      {showExitModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4 shadow-xl text-center"
          >
            <h3 className="text-base font-bold text-[var(--text)]">Quit Challenge?</h3>
            <p className="text-xs text-[var(--text-muted)]">
              {score > 0
                ? `Your score (${score}) and +${score * 5} XP will be saved before exiting.`
                : 'Your current challenge progress will end.'}
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  setShowExitModal(false);
                }}
                className="py-2.5 px-3 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)] touch-target cursor-pointer"
              >
                Keep Playing
              </button>
              <button
                type="button"
                disabled={isQuitting}
                onClick={handleQuitConfirm}
                className="py-2.5 px-3 rounded-xl bg-rose-600 text-white text-xs font-bold touch-target cursor-pointer disabled:opacity-60"
              >
                {isQuitting ? 'Saving...' : 'Quit'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
