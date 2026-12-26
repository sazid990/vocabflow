import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  Play,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  Lock,
  Map as MapIcon,
  Trophy,
  Pencil,
  Check,
  X,
  Bell,
} from 'lucide-react';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { SpeakButton } from '../components/common/SpeakButton';
import { WordDetailSheet } from '../components/explore/WordDetailSheet';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';
import { goalReminderService } from '../services/goalReminderService';
import { useAuth } from '../context/useAuth';
import {
  getUnitBatchProgress,
  getGlobalStoryTrack,
  isBatchStoryUnlocked,
  isStoryLevelAvailable,
} from '../services/storyService';
import {
  isUnitUnlocked,
  isBatchUnlocked,
  getBatchUnlockInfo,
  getHeroTarget,
  getUnitCompletedCount,
} from '../services/progressionService';

const LEVELS = ['All', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
const GOAL_PRESETS = [10, 15, 20, 30, 50];
const MIN_GOAL = 5;
const MAX_GOAL = 200;

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return { en: 'Good morning', bn: 'শুভ সকাল' };
  if (hour >= 12 && hour < 17) return { en: 'Good afternoon', bn: 'শুভ দুপুর' };
  if (hour >= 17 && hour < 21) return { en: 'Good evening', bn: 'শুভ সন্ধ্যা' };
  return { en: 'Good night', bn: 'শুভ রাত্রি' };
}

function stripUnitPrefixEn(title) {
  if (!title) return 'Vocabulary';
  return String(title).replace(/^unit\s+\d+\s*:\s*/i, '').trim() || title;
}

function stripUnitPrefixBn(titleBn) {
  if (!titleBn) return '';
  return String(titleBn).replace(/^(ইউনিট|পর্ব)\s*[\d০-৯]+\s*:\s*/i, '').trim() || titleBn;
}

export function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { dataVersion } = useAuth();
  const [startingLevel, setStartingLevel] = useState(
    () => storageService.getPreferencesSync()?.startingLevel || 'A0'
  );
  const urlView = searchParams.get('view');
  const urlLevel = searchParams.get('level');
  const urlUnit = searchParams.get('unit');
  const isRoadmapOpen = urlView === 'roadmap';
  const selectedLevel = LEVELS.includes(urlLevel) ? urlLevel : startingLevel;
  const expandedUnitId = urlUnit || null;
  const currentFullPath = `${location.pathname}${location.search}`;
  const [userStats, setUserStats] = useState({
    todayWordsCount: 0,
    reviewsTodayCount: 0,
    storiesTodayCount: 0,
    dailyGoal: 10,
    streak: 0,
  });
  const [dailyChallenge, setDailyChallenge] = useState({
    progress: 0,
    target: 5,
    completed: false,
    claimed: false,
    rewardXP: 30,
  });
  const [completedBatches, setCompletedBatches] = useState(
    () => storageService.getCompletedBatchesSync()
  );
  const [completedStories, setCompletedStories] = useState(
    () => storageService.getCompletedStoriesSync()
  );
  const [isEditingGoal, setIsEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState('');
  const [goalError, setGoalError] = useState('');
  const [missedGoal, setMissedGoal] = useState(null);
  const [selectedBatches, setSelectedBatches] = useState({});
  const [selectedWord, setSelectedWord] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const greeting = useMemo(() => getTimeGreeting(), []);
  const allUnits = useMemo(() => vocabService.getAllUnits(), []);
  const totalUnitCount = allUnits.length;

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getUserStats(),
      storageService.getCompletedBatches(),
      storageService.getCompletedStories(),
      storageService.getUserPreferences(),
      storageService.getDailyChallengeState(),
    ])
      .then(async ([stats, batches, stories, prefs, dailyState]) => {
        if (!active) return;
        if (stats) setUserStats(stats);
        if (batches) setCompletedBatches(batches);
        if (Array.isArray(stories)) setCompletedStories(stories);
        if (dailyState) setDailyChallenge(dailyState);
        if (prefs?.startingLevel) {
          setStartingLevel(prefs.startingLevel);
        }
        try {
          if (stats) await goalReminderService.syncTodayGoalSnapshot(stats);
          const missed = await goalReminderService.evaluateMissedGoalReminder();
          if (active) setMissedGoal(missed);
        } catch {}
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [dataVersion]);

  // Schedule lightweight in-session rollover check for long-open PWA tabs
  useEffect(() => {
    return goalReminderService.scheduleNextDayReminderCheck((missed) => {
      setMissedGoal(missed);
    });
  }, []);

  const handleDismissMissedGoal = async () => {
    if (!missedGoal?.date) return;
    sfxService.playTap();
    const targetDate = missedGoal.date;
    setMissedGoal(null);
    await goalReminderService.dismissMissedGoalReminder(targetDate);
  };

  const closeRoadmap = useCallback(() => {
    setSearchParams({}, { replace: false });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [setSearchParams]);

  // Return cleanly to Focus view when clicking the brand logo while on Home
  useEffect(() => {
    const handleHomeReset = () => {
      setSearchParams({}, { replace: true });
    };
    window.addEventListener('vocabflow:home-reset', handleHomeReset);
    return () => window.removeEventListener('vocabflow:home-reset', handleHomeReset);
  }, [setSearchParams]);

  // Close Roadmap view with Escape key (when word detail sheet isn't open)
  useEffect(() => {
    if (!isRoadmapOpen || isDetailOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeRoadmap();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRoadmapOpen, isDetailOpen, closeRoadmap]);

  const units = useMemo(
    () => vocabService.getUnitsByLevel(selectedLevel),
    [selectedLevel]
  );

  const completedBatchesSet = useMemo(
    () => new Set(completedBatches || []),
    [completedBatches]
  );

  const storyTrack = useMemo(
    () => getGlobalStoryTrack(allUnits, completedStories),
    [allUnits, completedStories]
  );

  // Hero always tracks the user's primary starting level (calm single-focus target)
  const heroTarget = useMemo(
    () => getHeroTarget(startingLevel, startingLevel, completedBatchesSet),
    [startingLevel, completedBatchesSet]
  );

  const heroUnitNumber = heroTarget.unit?.unitNumber || heroTarget.unit?.unit_num || 1;
  const heroLevel = heroTarget.unit?.level || 'A0';
  const heroUnitDoneCount = heroTarget.unit
    ? getUnitCompletedCount(heroTarget.unit.id, completedBatchesSet)
    : 0;
  const heroWordsCount = heroTarget.words?.length || 5;

  const newWordsToday = userStats.todayWordsCount || 0;
  const reviewsToday = userStats.reviewsTodayCount || 0;
  const storiesToday = userStats.storiesTodayCount || 0;
  const dailyActivityTotal = newWordsToday + reviewsToday + storiesToday * 5;
  const goalTarget = userStats.dailyGoal || 10;
  const goalReached = dailyActivityTotal >= goalTarget;

  const openGoalEditor = () => {
    sfxService.playTap();
    setGoalDraft(String(goalTarget));
    setGoalError('');
    setIsEditingGoal(true);
  };

  const closeGoalEditor = () => {
    sfxService.playTap();
    setGoalError('');
    setIsEditingGoal(false);
  };

  const saveDailyGoal = async (rawValue) => {
    const parsed = Number.parseInt(String(rawValue), 10);
    if (!Number.isFinite(parsed) || parsed < MIN_GOAL || parsed > MAX_GOAL) {
      setGoalError(`${MIN_GOAL}–${MAX_GOAL} এর মধ্যে সংখ্যা দিন`);
      return;
    }
    sfxService.playTap();
    setGoalError('');
    setUserStats((prev) => ({ ...prev, dailyGoal: parsed }));
    setIsEditingGoal(false);
    const [updatedStats] = await Promise.all([
      storageService.updateUserStats({ dailyGoal: parsed }),
      storageService.updateUserPreferences({ dailyGoal: parsed }),
    ]);
    await goalReminderService.syncTodayGoalSnapshot(updatedStats);
  };

  const challengeSubtitle = dailyChallenge.claimed
    ? 'Claimed today ✓'
    : dailyChallenge.completed
    ? `Claim +${dailyChallenge.rewardXP || 30} XP`
    : dailyChallenge.progress > 0
    ? `${dailyChallenge.progress}/${dailyChallenge.target || 5} · +${dailyChallenge.rewardXP || 30} XP`
    : `Earn +${dailyChallenge.rewardXP || 30} XP`;

  const openRoadmap = () => {
    sfxService.playTap();
    setSearchParams({ view: 'roadmap', level: selectedLevel || startingLevel }, { replace: false });
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectLevel = (lvl) => {
    sfxService.playTap();
    setSearchParams({ view: 'roadmap', level: lvl }, { replace: true });
  };

  const toggleExpand = (unitId) => {
    sfxService.playTap();
    const nextUnit = expandedUnitId === unitId ? null : unitId;
    const params = { view: 'roadmap', level: selectedLevel };
    if (nextUnit) params.unit = nextUnit;
    setSearchParams(params, { replace: true });
  };

  const handleBatchClick = (unitId, bIdx, e) => {
    e.stopPropagation();
    sfxService.playTap();
    if (expandedUnitId !== unitId) {
      setSearchParams({ view: 'roadmap', level: selectedLevel, unit: unitId }, { replace: true });
    }
    setSelectedBatches((prev) => ({
      ...prev,
      [unitId]: prev[unitId] === bIdx ? null : bIdx,
    }));
  };

  const handleWordClick = (word) => {
    sfxService.playTap();
    setSelectedWord(word);
    setIsDetailOpen(true);
  };

  // ─── Full Interactive Learning Roadmap View (All 200 Units) ───
  if (isRoadmapOpen) {
    return (
      <div
        data-testid="roadmap-view"
        className="w-full max-w-3xl lg:max-w-4xl mx-auto py-2 sm:py-4 space-y-5"
      >
        {/* Top Back Header */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            data-testid="roadmap-back-btn"
            onClick={() => {
              sfxService.playTap();
              closeRoadmap();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] border border-transparent hover:border-[var(--border)] transition-all cursor-pointer touch-target"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Focus</span>
          </button>

          <span className="text-xs sm:text-sm font-medium text-[var(--text-muted)] shrink-0">
            {units.length} {units.length === 1 ? 'Unit' : 'Units'}
          </span>
        </div>

        {/* Title & CEFR Filter Pills */}
        <div className="space-y-3">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[var(--text)] tracking-tight">
              Learning Roadmap
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] font-bengali mt-0.5">
              A0–C1 সম্পূর্ণ কারিকুলাম • যেকোনো ইউনিটে ট্যাপ করে ব্যাচ দেখুন
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter units by CEFR level"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          >
            {LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                role="tab"
                aria-selected={selectedLevel === lvl}
                onClick={() => handleSelectLevel(lvl)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap select-none cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-[var(--primary)] text-white shadow-xs'
                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--primary)]/30'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Compact 1-Line Collapsible Rows for ALL 200 Units */}
        <div className="space-y-2">
          {units.map((unit) => {
            const isExpanded = expandedUnitId === unit.id;
            const isActiveTarget = heroTarget.unit?.id === unit.id;
            const selectedBatch = selectedBatches[unit.id];
            const isBatchFiltered = selectedBatch !== undefined && selectedBatch !== null;
            const unitUnlocked = isUnitUnlocked(unit.id, completedBatchesSet);
            const activeBatchIdx = isBatchFiltered ? selectedBatch : 0;
            const activeBatchUnlockInfo = getBatchUnlockInfo(
              unit.id,
              activeBatchIdx,
              completedBatchesSet
            );
            const unitHasStories = isStoryLevelAvailable(unit.level);
            const batchStoryUnlocked =
              unitHasStories &&
              isBatchStoryUnlocked(unit.id, activeBatchIdx, completedBatchesSet);
            const unitBatchProgress = getUnitBatchProgress(unit.id, completedBatchesSet);
            const unitDoneAll = unitBatchProgress.allDone;
            const displayedWords = isExpanded && unitUnlocked
              ? isBatchFiltered
                ? vocabService.getWordsForBatch(unit.id, selectedBatch)
                : vocabService.getWordsForUnit(unit.id)
              : [];

            return (
              <div
                key={unit.id}
                data-testid={`roadmap-unit-${unit.id}`}
                data-expanded={String(isExpanded)}
                className={`rounded-2xl bg-[var(--surface)] border transition-colors ${
                  isExpanded
                    ? 'border-[var(--primary)]/50 shadow-[var(--card-shadow)]'
                    : isActiveTarget
                    ? 'border-[var(--primary)]/40 shadow-2xs'
                    : 'border-[var(--border)] hover:border-[var(--primary)]/25'
                }`}
              >
                {/* Compact 1-Line Collapsed Row */}
                <button
                  type="button"
                  onClick={() => toggleExpand(unit.id)}
                  aria-expanded={isExpanded}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-2.5 text-left cursor-pointer rounded-2xl transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 select-none ${
                        unitDoneAll
                          ? 'bg-[var(--primary)] text-white'
                          : unitUnlocked
                          ? 'bg-[var(--primary-subtle)] text-[var(--primary-text)]'
                          : 'bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)]'
                      }`}
                    >
                      {unitDoneAll ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : unitUnlocked ? (
                        unit.unitNumber || unit.unit_num
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                    </div>

                    <span
                      className={`text-sm font-semibold truncate min-w-0 ${
                        unitUnlocked ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {stripUnitPrefixEn(unit.title)}
                    </span>

                    <CEFRBadge level={unit.level} size="xs" className="shrink-0" />
                  </div>

                  <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
                    {unitDoneAll ? (
                      <span className="text-[11px] font-semibold text-[var(--primary-text)]">
                        Done
                      </span>
                    ) : unitUnlocked && unitBatchProgress.completedCount > 0 ? (
                      <span className="text-[11px] font-mono font-semibold text-[var(--primary-text)]">
                        {unitBatchProgress.completedCount}/4
                      </span>
                    ) : isActiveTarget ? (
                      <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--primary-text)] bg-[var(--primary-subtle)] px-2 py-0.5 rounded-full">
                        Current
                      </span>
                    ) : null}
                    <ChevronRight
                      className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Expanded Panel: Bangla Subtitle + 4 Batch Buttons + Stories + Words */}
                {isExpanded && (
                  <div className="px-3.5 pb-4 pt-1 border-t border-[var(--border-light)] space-y-3">
                    {unit.title_bn && (
                      <p className="text-xs sm:text-sm font-bengali text-[var(--text-muted)] pt-2">
                        {unit.title_bn}
                      </p>
                    )}

                    {/* 4 Micro-Batch Checkpoint Buttons */}
                    <div className="grid grid-cols-4 gap-2">
                      {[0, 1, 2, 3].map((bIdx) => {
                        const isDone = completedBatchesSet.has(`${unit.id}_b${bIdx}`);
                        const unlocked = isBatchUnlocked(unit.id, bIdx, completedBatchesSet);
                        const isBatchLockedInUnit = !unitUnlocked;
                        const isBatchSelected = !isBatchLockedInUnit && selectedBatches[unit.id] === bIdx;
                        return (
                          <button
                            key={bIdx}
                            type="button"
                            disabled={isBatchLockedInUnit}
                            data-batch-state={
                              isDone ? 'completed' : unlocked ? 'unlocked' : 'locked'
                            }
                            title={
                              isBatchLockedInUnit
                                ? 'আগের ইউনিট সম্পন্ন করে আনলক করুন'
                                : undefined
                            }
                            aria-label={
                              isBatchLockedInUnit
                                ? `Batch ${bIdx + 1} locked — আগের ইউনিট সম্পন্ন করে আনলক করুন`
                                : undefined
                            }
                            onClick={(e) => {
                              if (isBatchLockedInUnit) {
                                e.stopPropagation();
                                return;
                              }
                              handleBatchClick(unit.id, bIdx, e);
                            }}
                            className={`flex items-center justify-center gap-1 py-2 px-2 rounded-xl text-[11px] sm:text-xs font-bold border transition-all ${
                              isBatchLockedInUnit
                                ? 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] opacity-65 cursor-not-allowed'
                                : isBatchSelected
                                ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-xs cursor-pointer'
                                : isDone
                                ? 'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] hover:border-[#1B365D] sepia:hover:border-[#B23F35] cursor-pointer'
                                : unlocked
                                ? 'bg-[var(--surface)] border-[var(--primary)]/40 text-[var(--primary-text)] hover:border-[var(--primary)] cursor-pointer'
                                : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] opacity-75 hover:opacity-100 cursor-pointer'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2
                                className={`w-3 h-3 shrink-0 ${
                                  isBatchSelected
                                    ? 'text-white'
                                    : 'text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27]'
                                }`}
                              />
                            ) : !unlocked ? (
                              <Lock
                                className={`w-3 h-3 shrink-0 ${
                                  isBatchSelected ? 'text-white' : 'text-[var(--text-muted)]'
                                }`}
                              />
                            ) : null}
                            <span className="whitespace-nowrap">Batch {bIdx + 1}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Batch Action Controls */}
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-xs font-semibold text-[var(--text-muted)]">
                          {!unitUnlocked ? (
                            <span className="font-bengali">ইউনিটটি লক করা আছে (20 শব্দ)</span>
                          ) : isBatchFiltered ? (
                            <span>
                              Showing{' '}
                              <strong className="text-[var(--primary-text)]">
                                Batch {selectedBatch + 1}
                              </strong>{' '}
                              ({displayedWords.length}{' '}
                              {displayedWords.length === 1 ? 'word' : 'words'}):
                            </span>
                          ) : (
                            <span>Unit Vocabulary (20 words):</span>
                          )}
                        </p>
                        {unitUnlocked && isBatchFiltered && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              sfxService.playTap();
                              setSelectedBatches((prev) => ({ ...prev, [unit.id]: null }));
                            }}
                            className="text-xs font-bold text-[var(--primary-text)] hover:underline cursor-pointer"
                          >
                            (Show all 20)
                          </button>
                        )}
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {unitHasStories &&
                          (batchStoryUnlocked ? (
                            <Button
                              size="sm"
                              variant="outline"
                              icon={BookOpen}
                              onClick={(e) => {
                                e.stopPropagation();
                                sfxService.playTap();
                                navigate(`/story/${unit.id}/${activeBatchIdx}`, {
                                  state: { returnTo: currentFullPath },
                                });
                              }}
                            >
                              Read Story
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              icon={Lock}
                              disabled
                              title={`আগে Batch ${activeBatchIdx + 1} শেষ করুন`}
                              aria-label={`Story Locked — আগে Batch ${activeBatchIdx + 1} শেষ করুন`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              Story Locked
                            </Button>
                          ))}
                        {activeBatchUnlockInfo.unlocked ? (
                          <Button
                            size="sm"
                            variant="primary"
                            icon={Play}
                            onClick={(e) => {
                              e.stopPropagation();
                              sfxService.playTap();
                              navigate(`/learn/${unit.id}/${activeBatchIdx}`, {
                                state: { returnTo: currentFullPath },
                              });
                            }}
                          >
                            {isBatchFiltered
                              ? `Start Batch ${selectedBatch + 1}`
                              : 'Start Batch 1'}
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            icon={Lock}
                            disabled
                            title={activeBatchUnlockInfo.messageBn}
                            aria-label={`Batch ${activeBatchIdx + 1} Locked — ${activeBatchUnlockInfo.messageBn}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            Batch {activeBatchIdx + 1} Locked
                          </Button>
                        )}
                      </div>
                    </div>

                    {!activeBatchUnlockInfo.unlocked && (
                      <div className="p-2.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] flex items-center justify-between gap-2 flex-wrap">
                        <p className="text-xs font-bengali text-[var(--text-muted)] flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {!unitUnlocked
                              ? 'আগের ইউনিট সম্পন্ন করে আনলক করুন'
                              : activeBatchUnlockInfo.messageBn}
                          </span>
                        </p>
                        {activeBatchUnlockInfo.nextPlayable && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              sfxService.playTap();
                              navigate(
                                `/learn/${activeBatchUnlockInfo.nextPlayable.unitId}/${activeBatchUnlockInfo.nextPlayable.batchIndex}`,
                                { state: { returnTo: currentFullPath } }
                              );
                            }}
                            className="text-xs font-bold font-bengali text-[var(--primary-text)] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Unit {activeBatchUnlockInfo.nextPlayable.unit?.unitNumber || activeBatchUnlockInfo.nextPlayable.unit?.unit_num} · Batch {activeBatchUnlockInfo.nextPlayable.batchNumber} চালু করুন →
                          </button>
                        )}
                      </div>
                    )}

                    {/* Unit Capstone Stories */}
                    {unitHasStories && (
                      <div className="space-y-1.5 pt-0.5">
                        {!batchStoryUnlocked && (
                          <p className="text-xs font-bengali text-[var(--text-muted)]">
                            আগে Batch {activeBatchIdx + 1} শেষ করুন — গল্প আনলক হবে
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-2">
                          {[0, 1].map((capIdx) =>
                            unitBatchProgress.allDone ? (
                              <button
                                key={capIdx}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  sfxService.playTap();
                                  navigate(`/story/${unit.id}/capstone/${capIdx}`, {
                                    state: { returnTo: currentFullPath },
                                  });
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[var(--primary-subtle)] text-[var(--primary-text)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors cursor-pointer"
                              >
                                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                                <span>Unit Story {capIdx + 1} (20 Words)</span>
                              </button>
                            ) : (
                              <button
                                key={capIdx}
                                type="button"
                                disabled
                                title="সব ৪টি ব্যাচ শেষ করলে আনলক হবে"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[var(--surface-hover)] text-[var(--text-muted)] border border-[var(--border)] opacity-80 cursor-not-allowed"
                              >
                                <Lock className="w-3.5 h-3.5 shrink-0" />
                                <span>Unit Story {capIdx + 1} (20 Words)</span>
                                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-md bg-[var(--surface)] border border-[var(--border)]">
                                  {unitBatchProgress.completedCount}/4
                                </span>
                              </button>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    {/* Unit Words Grid — gated behind unit unlock */}
                    {unitUnlocked && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {displayedWords.map((w) => (
                          <div
                            key={w.id}
                            onClick={() => handleWordClick(w)}
                            className="p-2.5 rounded-xl bg-[var(--surface-hover)] hover:bg-[var(--surface)] border border-[var(--border-light)] hover:border-[var(--primary)]/30 transition-all cursor-pointer flex items-center justify-between gap-2.5 group"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold text-[var(--text)] text-xs sm:text-sm group-hover:text-[var(--primary-text)] transition-colors truncate">
                                  {w.word}
                                </span>
                                <CEFRBadge level={w.level} size="xs" />
                              </div>
                              <p className="font-bengali text-[var(--text-muted)] text-xs sm:text-[13px] truncate mt-0.5">
                                {w.meaning_bn}
                              </p>
                            </div>
                            <div className="shrink-0">
                              <SpeakButton text={w.word} size="sm" stopPropagation={true} />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Word Detail Modal Sheet */}
        <WordDetailSheet
          word={selectedWord}
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
        />
      </div>
    );
  }

  // ─── Ultra-Minimal Zen Focus View (Default Home) ───
  return (
    <div
      data-testid="zen-home-view"
      className="flex-1 flex flex-col justify-start md:justify-center w-full max-w-xl md:max-w-5xl xl:max-w-[1120px] mx-auto pt-1 pb-6 md:py-2 lg:py-2 md:px-2 lg:px-4"
    >
      <div className="space-y-4 lg:space-y-4">
        {/* In-App 24h Missed-Goal Summary Banner (Dismissible, always works on iOS PWA) */}
        {missedGoal && (
          <div
            role="status"
            aria-live="polite"
            data-testid="missed-goal-banner"
            className="rounded-2xl bg-[#FEF3E2] dark:bg-[#3D260D]/60 sepia:bg-[#EFE0B9] border border-[#F0D4A8] dark:border-[#6B4416] sepia:border-[#D4BE92] px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-start sm:items-center justify-between gap-2.5 transition-colors"
          >
            <div className="flex items-start sm:items-center gap-2.5 min-w-0">
              <Bell className="w-4 h-4 text-[#9A5B13] dark:text-[#F3BA6A] sepia:text-[#8F2F27] shrink-0 mt-0.5 sm:mt-0" />
              <p className="text-xs sm:text-sm font-bengali font-semibold text-[#6E3F0A] dark:text-[#F9DEC0] sepia:text-[#3B2F22] leading-snug">
                {missedGoal.messageBn}
              </p>
            </div>
            <button
              type="button"
              data-testid="missed-goal-dismiss-btn"
              onClick={handleDismissMissedGoal}
              aria-label="Dismiss missed goal reminder"
              className="p-1 rounded-lg text-[#9A5B13] dark:text-[#F3BA6A] sepia:text-[#6E5D4B] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* A. Larger, Clearer Time-Aware Bilingual Greeting */}
        <p
          data-testid="zen-greeting"
          className="text-center text-lg sm:text-xl md:text-2xl lg:text-[1.75rem] font-semibold leading-snug text-[var(--text)]/90 tracking-tight whitespace-nowrap"
        >
          <span>{greeting.en}</span>
          <span aria-hidden="true" className="mx-2 text-[var(--text-muted)] opacity-60">•</span>
          <span className="font-bengali">{greeting.bn}</span>
        </p>

        {/* B. Centered Hero Focus Card (Refined Desktop Proportions + Dual Tracks) */}
        <section
          aria-label="Next lesson focus"
          data-testid="zen-hero-card"
          className="rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] p-4 sm:p-6 md:p-8 lg:p-8 space-y-3 sm:space-y-4 lg:space-y-4 transition-colors"
        >
          <div className="space-y-1 sm:space-y-2.5 text-center max-w-2xl mx-auto">
            {/* Subtle Eyebrow + Level Badge */}
            <div className="inline-flex items-center justify-center gap-2">
              <span className="text-[10.5px] sm:text-xs font-bold uppercase tracking-widest text-[var(--secondary)]">
                {heroTarget.isAllCompleted
                  ? `ALL LEARNED • UNIT ${heroUnitNumber}`
                  : `NEXT UP • UNIT ${heroUnitNumber}`}
              </span>
              <CEFRBadge level={heroLevel} size="xs" />
            </div>

            {/* High-Contrast Unit Title & Bangla Subtitle */}
            <div className="space-y-0.5 sm:space-y-1.5">
              <h2 className="text-[20px] sm:text-3xl lg:text-[2.25rem] font-black text-[var(--text)] tracking-tight leading-tight sm:leading-snug">
                {stripUnitPrefixEn(heroTarget.unit?.title)}
              </h2>
              {heroTarget.unit?.title_bn && (
                <p className="text-[12.5px] sm:text-base lg:text-lg font-bengali text-[var(--text-muted)] leading-snug sm:leading-relaxed">
                  {stripUnitPrefixBn(heroTarget.unit.title_bn)}
                </p>
              )}
            </div>

            {/* Concise Batch Line */}
            <p className="text-xs sm:text-sm lg:text-base font-semibold text-[var(--primary-text)]">
              {heroTarget.isAllCompleted
                ? 'Review Batch 1 • Keep it sharp'
                : heroUnitDoneCount > 0
                ? `Continue Batch ${heroTarget.batchNumber} • ${heroWordsCount} New Words`
                : `Batch ${heroTarget.batchNumber} • ${heroWordsCount} New Words`}
            </p>
          </div>

          {/* Primary CTA Button */}
          <div className="w-full md:max-w-md md:mx-auto">
            <Button
              fullWidth
              variant="primary"
              size="md"
              className="sm:text-base sm:py-3 sm:min-h-[48px] lg:min-h-[52px]"
              icon={Play}
              data-testid="zen-start-learning-btn"
              onClick={() => {
                sfxService.playTap();
                navigate(`/learn/${heroTarget.unit.id}/${heroTarget.batchIndex}`, {
                  state: { returnTo: '/home' },
                });
              }}
            >
              Start Learning
            </Button>
          </div>

          {/* Dual Progress Tracks: Vocabulary Track (Inline Editable Goal) + Story Track (Auto Read-Only) */}
          <div className="mt-5 pt-5 md:mt-0 md:pt-4 lg:pt-4 border-t border-[var(--border-light)] grid grid-cols-1 md:grid-cols-2 items-start gap-3.5 sm:gap-4 lg:gap-5">
            {/* A. Vocabulary Track — Inline Editable Daily Goal */}
            <div
              data-testid="vocab-track-card"
              className="rounded-2xl bg-[var(--surface-hover)]/70 border border-[var(--border-light)] p-4 md:p-4 lg:p-5 flex flex-col justify-between gap-2 lg:gap-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs sm:text-sm lg:text-base font-bold font-bengali text-[var(--text)]">
                  ভোকেবুলারি ট্র্যাক
                </span>
                {!isEditingGoal ? (
                  <button
                    type="button"
                    data-testid="vocab-goal-edit-btn"
                    onClick={openGoalEditor}
                    aria-label="Edit daily vocabulary goal"
                    className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg text-xs font-bold font-bengali text-[var(--primary-text)] bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/50 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3 h-3 shrink-0" />
                    <span>লক্ষ্য বদলান</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    data-testid="vocab-goal-cancel-btn"
                    onClick={closeGoalEditor}
                    aria-label="Cancel editing goal"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Cancel</span>
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span
                  data-testid="daily-goal-counter"
                  className="font-medium text-[var(--text-muted)]"
                >
                  <strong className="font-mono font-bold text-[var(--text)]">
                    {dailyActivityTotal} / {goalTarget}
                  </strong>{' '}
                  words today
                </span>
                {goalReached && (
                  <span className="text-[11px] font-semibold text-[var(--primary-text)]">
                    Reached ✓
                  </span>
                )}
              </div>

              <ProgressBar
                value={dailyActivityTotal}
                max={goalTarget}
                color={goalReached ? 'success' : 'primary'}
                height="h-1.5 sm:h-2"
              />

              {/* Inline Goal Editor (Presets 10/15/20/30/50 + Custom 5–200) */}
              {isEditingGoal && (
                <div
                  data-testid="vocab-goal-editor"
                  className="pt-2 border-t border-[var(--border-light)] space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {GOAL_PRESETS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        data-testid={`vocab-goal-preset-${preset}`}
                        onClick={() => saveDailyGoal(preset)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                          goalTarget === preset
                            ? 'bg-[var(--primary)] border-[var(--primary)] text-white sepia:text-[#FFFDF7]'
                            : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]/50'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      saveDailyGoal(goalDraft);
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="number"
                      min={MIN_GOAL}
                      max={MAX_GOAL}
                      value={goalDraft}
                      onChange={(e) => {
                        setGoalDraft(e.target.value);
                        if (goalError) setGoalError('');
                      }}
                      data-testid="vocab-goal-input"
                      aria-label="Custom daily word goal (5 to 200)"
                      placeholder="5–200"
                      className="w-24 px-2.5 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-xs font-mono font-bold text-[var(--text)] focus:outline-none focus:border-[var(--primary)]"
                    />
                    <button
                      type="submit"
                      data-testid="vocab-goal-save-btn"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white sepia:text-[#FFFDF7] text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Save</span>
                    </button>
                  </form>

                  {goalError && (
                    <p
                      role="alert"
                      className="text-xs font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E]"
                    >
                      {goalError}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* B. Story Track — 100% Automatic, Read-Only */}
            <button
              type="button"
              data-testid="story-track-card"
              onClick={() => {
                if (!storyTrack.runningStory) return;
                sfxService.playTap();
                navigate(storyTrack.runningStory.route, {
                  state: { returnTo: '/home' },
                });
              }}
              className="group rounded-2xl bg-[var(--surface-hover)]/70 hover:bg-[var(--surface-hover)] border border-[var(--border-light)] hover:border-[var(--primary)]/40 p-4 md:p-4 lg:p-5 flex flex-col justify-between gap-2 lg:gap-2.5 text-left transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm lg:text-base font-bold font-bengali text-[var(--text)]">
                  <BookOpen className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[var(--primary-text)] shrink-0" />
                  <span>স্টোরি ট্র্যাক</span>
                </span>
                <span
                  data-testid="story-track-read-link"
                  className="text-xs lg:text-sm font-bold font-bengali text-[var(--primary-text)] group-hover:translate-x-0.5 transition-transform whitespace-nowrap"
                >
                  পড়ুন →
                </span>
              </div>

              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm w-full">
                <span
                  data-testid="story-track-count"
                  className="font-medium text-[var(--text-muted)]"
                >
                  Completed:{' '}
                  <strong className="font-mono font-bold text-[var(--text)]">
                    {storyTrack.completedCount.toLocaleString('en-US')} /{' '}
                    {storyTrack.totalStories.toLocaleString('en-US')}
                  </strong>
                </span>
                {storiesToday > 0 && (
                  <span className="text-xs font-semibold font-bengali text-[var(--primary-text)] whitespace-nowrap">
                    আজ +{storiesToday}
                  </span>
                )}
              </div>

              <ProgressBar
                value={storyTrack.completedCount}
                max={storyTrack.totalStories || 1}
                color="primary"
                height="h-1.5 sm:h-2"
              />

              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs sm:text-[13px] font-bengali text-[var(--text-muted)] w-full">
                {storyTrack.allCompleted ? (
                  <span className="font-semibold text-[var(--primary-text)]">
                    সব{' '}
                    {storyTrack.totalStories.toLocaleString('bn-BD')}টি স্টোরি সম্পন্ন!
                  </span>
                ) : (
                  <>
                    <span data-testid="story-track-running" className="text-[var(--text)] font-semibold">
                      চলমান: স্টোরি #{storyTrack.runningStory?.number.toLocaleString('en-US')}
                    </span>
                    <span aria-hidden="true" className="opacity-50">•</span>
                    <span data-testid="story-track-next">
                      {storyTrack.nextStory
                        ? `পরবর্তী: স্টোরি #${storyTrack.nextStory.number.toLocaleString('en-US')}`
                        : 'সর্বশেষ স্টোরি'}
                    </span>
                  </>
                )}
              </div>
            </button>
          </div>
        </section>

        {/* C. Two Clean Side-by-Side Shortcut Tiles */}
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:gap-5">
          {/* Left Tile: Roadmap */}
          <button
            type="button"
            data-testid="shortcut-roadmap-tile"
            onClick={openRoadmap}
            className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] hover:border-[var(--primary)]/40 hover:shadow-[var(--card-shadow-hover)] p-4 md:p-4 lg:p-5 text-left transition-all active:scale-[0.98] cursor-pointer flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
              <MapIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="space-y-0.5 min-w-0 w-full sm:w-auto sm:flex-1">
              <h3 className="text-[13px] sm:text-base lg:text-lg font-bold text-[var(--text)] truncate leading-tight">
                Roadmap
              </h3>
              <p className="text-[11px] sm:text-xs lg:text-sm text-[var(--text-muted)] truncate">
                A0–C1 · {totalUnitCount} Units
              </p>
            </div>
            <ChevronRight className="hidden sm:block w-4 h-4 lg:w-5 lg:h-5 text-[var(--text-muted)] group-hover:text-[var(--primary-text)] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>

          {/* Right Tile: Daily Challenges */}
          <button
            type="button"
            data-testid="shortcut-challenges-tile"
            onClick={() => {
              sfxService.playTap();
              navigate('/challenges');
            }}
            className="group rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] hover:border-[var(--primary)]/40 hover:shadow-[var(--card-shadow-hover)] p-4 md:p-4 lg:p-5 text-left transition-all active:scale-[0.98] cursor-pointer flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:gap-3.5"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-xl bg-[#FEF3E2] dark:bg-[#3D260D]/60 sepia:bg-[#EFE0B9] text-[#9A5B13] dark:text-[#F3BA6A] sepia:text-[#7A440E] flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="space-y-0.5 min-w-0 w-full sm:w-auto sm:flex-1">
              <h3 className="text-[13px] sm:text-base lg:text-lg font-bold text-[var(--text)] leading-tight whitespace-nowrap">
                Daily Challenges
              </h3>
              <p className="text-[11px] sm:text-xs lg:text-sm text-[var(--text-muted)] truncate">
                {challengeSubtitle}
              </p>
            </div>
            <ChevronRight className="hidden sm:block w-4 h-4 lg:w-5 lg:h-5 text-[var(--text-muted)] group-hover:text-[var(--primary-text)] group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
