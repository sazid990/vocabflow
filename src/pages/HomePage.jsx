import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play, CheckCircle2, ChevronRight, Sparkles, BookOpen, Lock } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { SpeakButton } from '../components/common/SpeakButton';
import { WordDetailSheet } from '../components/explore/WordDetailSheet';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';
import { useAuth } from '../context/useAuth';
import { getUnitBatchProgress, isBatchStoryUnlocked, isStoryLevelAvailable } from '../services/storyService';
import {
  isUnitUnlocked,
  isBatchUnlocked,
  getBatchUnlockInfo,
  getHeroTarget,
} from '../services/progressionService';

export function HomePage() {
  const navigate = useNavigate();
  const { dataVersion } = useAuth();
  const [selectedLevel, setSelectedLevel] = useState(
    () => storageService.getPreferencesSync()?.startingLevel || 'A0'
  );
  const [startingLevel, setStartingLevel] = useState(
    () => storageService.getPreferencesSync()?.startingLevel || 'A0'
  );
  const [userStats, setUserStats] = useState({
    todayWordsCount: 0,
    reviewsTodayCount: 0,
    storiesTodayCount: 0,
    dailyGoal: 10,
    streak: 0,
  });
  const [completedBatches, setCompletedBatches] = useState(
    () => storageService.getCompletedBatchesSync()
  );
  const [expandedUnitId, setExpandedUnitId] = useState(null);
  const [selectedBatches, setSelectedBatches] = useState({});
  const [selectedWord, setSelectedWord] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getUserStats(),
      storageService.getCompletedBatches(),
      storageService.getUserPreferences(),
    ])
      .then(([stats, batches, prefs]) => {
        if (active) {
          setUserStats(stats);
          setCompletedBatches(batches);
          if (prefs?.startingLevel) {
            setStartingLevel(prefs.startingLevel);
            setSelectedLevel(prefs.startingLevel);
          }
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [dataVersion]);

  const levels = ['All', 'A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
  const units = vocabService.getUnitsByLevel(selectedLevel);
  const completedBatchesSet = useMemo(
    () => new Set(completedBatches || []),
    [completedBatches]
  );

  // Dynamically compute next unlocked micro-batch for selected CEFR tab
  // (or follow user's startingLevel preference when 'All' is selected)
  const nextTarget = useMemo(
    () => getHeroTarget(selectedLevel, startingLevel, completedBatchesSet),
    [selectedLevel, startingLevel, completedBatchesSet]
  );

  const formatUnitTitle = (unit) => {
    if (!unit) return 'Vocabulary';
    const raw = unit.title || 'Vocabulary';
    if (/^unit\s+\d+\s*:/i.test(raw)) return raw;
    return `Unit ${unit.unitNumber || unit.unit_num || 1}: ${raw}`;
  };

  const formatUnitTitleBn = (unit) => {
    if (!unit) return '';
    const raw = unit.title_bn || '';
    if (!raw) return '';
    if (/^(ইউনিট|পর্ব)/i.test(raw)) return raw;
    return `ইউনিট ${unit.unitNumber || unit.unit_num || 1}: ${raw}`;
  };

  const toggleExpand = (unitId) => {
    sfxService.playTap();
    setExpandedUnitId((prev) => (prev === unitId ? null : unitId));
  };

  const handleBatchClick = (unitId, bIdx, e) => {
    e.stopPropagation();
    sfxService.playTap();
    // Expand unit if collapsed
    if (expandedUnitId !== unitId) {
      setExpandedUnitId(unitId);
    }
    // Toggle batch: deselect if already active, otherwise select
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

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-6 xl:gap-8 items-start">
      {/* ─── Desktop Left Column / Mobile Top Stack (col-span-4) ─── */}
      <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-8 mb-6 lg:mb-0">
        {/* 1. Daily Goal Card (Activity-Aware: New Words + Reviews + Stories) */}
        {(() => {
          const newWordsToday = userStats.todayWordsCount || 0;
          const reviewsToday = userStats.reviewsTodayCount || 0;
          const storiesToday = userStats.storiesTodayCount || 0;
          const storiesCredit = storiesToday * 5;
          const dailyActivityTotal = newWordsToday + reviewsToday + storiesCredit;
          const goalTarget = userStats.dailyGoal || 10;
          const goalReached = dailyActivityTotal >= goalTarget;
          return (
            <Card className="bg-gradient-to-br from-[var(--surface)] to-[var(--surface-hover)] lg:p-6 space-y-2.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="p-2 lg:p-2.5 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] shrink-0">
                    <Sparkles className="w-4 h-4 lg:w-5 lg:h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-sm lg:text-base font-bold text-[var(--text)] truncate">Daily Learning Goal</h2>
                    <p className="text-xs lg:text-sm text-[var(--text-muted)]">
                      {goalReached
                        ? '🎉 Daily goal reached! Keep it up!'
                        : 'Daily activity target'}
                    </p>
                  </div>
                </div>
                <span
                  data-testid="daily-goal-counter"
                  className="text-sm lg:text-base font-bold text-[var(--primary-text)] shrink-0 font-mono"
                >
                  {dailyActivityTotal} / {goalTarget}
                </span>
              </div>
              <ProgressBar
                value={dailyActivityTotal}
                max={goalTarget}
                color={goalReached ? 'success' : 'primary'}
                height="h-2.5 lg:h-3"
              />
              <p
                data-testid="daily-goal-breakdown"
                className="text-[11px] font-bengali text-[var(--text-muted)] flex flex-wrap items-center gap-x-2 gap-y-0.5"
              >
                <span>নতুন শব্দ: <strong className="text-[var(--text)]">{newWordsToday}</strong></span>
                <span>•</span>
                <span>রিভিউ: <strong className="text-[var(--text)]">{reviewsToday}</strong></span>
                <span>•</span>
                <span>স্টোরি: <strong className="text-[var(--text)]">{storiesToday}</strong>{storiesCredit > 0 ? ` (+${storiesCredit})` : ''}</span>
              </p>
            </Card>
          );
        })()}

        {/* 2. "Continue Learning" Hero CTA Card */}
        <Card
          highlighted
          className="bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--primary-subtle)]/40 relative overflow-hidden lg:p-6"
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <span className="text-[11px] lg:text-xs font-bold uppercase tracking-wider text-[var(--secondary)]">
                {nextTarget.isAllCompleted
                  ? 'All Micro-Batches Mastered!'
                  : `Next Micro-Batch ${nextTarget.batchNumber} (5 Words)`}
              </span>
              <h3 className="text-lg lg:text-xl font-extrabold text-[var(--text)] mt-0.5">
                {formatUnitTitle(nextTarget.unit)}
              </h3>
              <p className="text-xs lg:text-sm font-bengali text-[var(--text-muted)]">
                {formatUnitTitleBn(nextTarget.unit)}
              </p>
            </div>
            <CEFRBadge level={nextTarget.unit?.level || 'A0'} size="sm" />
          </div>

          {/* 5 Target Words Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {nextTarget.words.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => handleWordClick(w)}
                className="text-xs lg:text-sm px-2.5 py-1 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] font-medium shadow-2xs hover:border-[var(--primary)]/40 cursor-pointer transition-all"
              >
                {w.word} <span className="font-bengali text-[var(--text-muted)]">({w.meaning_bn})</span>
              </button>
            ))}
          </div>

          <Button
            fullWidth
            variant="primary"
            size="md"
            icon={Play}
            onClick={() => {
              sfxService.playTap();
              navigate(`/learn/${nextTarget.unit.id}/${nextTarget.batchIndex}`);
            }}
          >
            {nextTarget.isAllCompleted
              ? 'Review Micro-Batch 1'
              : `Start Micro-Batch ${nextTarget.batchNumber}`}
          </Button>
        </Card>
      </div>

      {/* ─── Desktop Right Column / Mobile Main Content (col-span-8) ─── */}
      <div className="lg:col-span-8 space-y-4">
        {/* 3. CEFR Level Filter Pills */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm lg:text-base font-bold text-[var(--text)] uppercase tracking-wider">
              Learning Roadmap
            </h3>
            <span className="text-xs lg:text-sm text-[var(--text-muted)]">{units.length} {units.length === 1 ? 'Unit' : 'Units'}</span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {levels.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  setSelectedLevel(lvl);
                }}
                className={`px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl text-xs lg:text-sm font-bold transition-all whitespace-nowrap touch-target select-none cursor-pointer ${
                  selectedLevel === lvl
                    ? 'bg-[var(--primary)] text-white shadow-xs'
                    : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Scrollable Unit Roadmap Cards */}
        <div className="space-y-3">
          {units.slice(0, 50).map((unit) => {
            const isExpanded = expandedUnitId === unit.id;
            const selectedBatch = selectedBatches[unit.id];
            const isBatchFiltered = selectedBatch !== undefined && selectedBatch !== null;
            const unitUnlocked = isUnitUnlocked(unit.id, completedBatchesSet);
            const activeBatchIdx = isBatchFiltered ? selectedBatch : 0;
            const activeBatchUnlockInfo = getBatchUnlockInfo(unit.id, activeBatchIdx, completedBatchesSet);
            const unitHasStories = isStoryLevelAvailable(unit.level);
            const batchStoryUnlocked =
              unitHasStories &&
              isBatchStoryUnlocked(unit.id, activeBatchIdx, completedBatchesSet);
            const unitBatchProgress = getUnitBatchProgress(unit.id, completedBatchesSet);
            const displayedWords = isExpanded
              ? isBatchFiltered
                ? vocabService.getWordsForBatch(unit.id, selectedBatch)
                : vocabService.getWordsForUnit(unit.id)
              : [];

            return (
              <Card
                key={unit.id}
                className={`transition-all lg:p-5 ${!unitUnlocked ? 'opacity-90' : ''}`}
              >
                <div
                  onClick={() => toggleExpand(unit.id)}
                  className="cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={`w-10 h-10 lg:w-11 lg:h-11 rounded-2xl flex items-center justify-center font-bold text-sm lg:text-base select-none shrink-0 ${
                        unitUnlocked
                          ? 'bg-[var(--primary-subtle)] text-[var(--primary-text)]'
                          : 'bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)]'
                      }`}
                    >
                      {unitUnlocked ? (unit.unitNumber || unit.unit_num) : <Lock className="w-4 h-4" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 min-w-0">
                        <h4
                          className={`text-sm lg:text-base font-bold truncate min-w-0 ${
                            unitUnlocked ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {unit.title}
                        </h4>
                        <CEFRBadge level={unit.level} size="xs" className="shrink-0" />
                      </div>
                      <p className="text-xs lg:text-sm font-bengali text-[var(--text-muted)] mt-0.5 truncate">
                        {unit.title_bn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 whitespace-nowrap">
                    <span className="text-xs lg:text-sm text-[var(--text-muted)] font-medium whitespace-nowrap">20 words</span>
                    <ChevronRight
                      className={`w-4 h-4 text-[var(--text-muted)] shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </div>

                {/* 4 Micro-Batch Checkpoint Indicators */}
                <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-[var(--border-light)]">
                  {[0, 1, 2, 3].map((bIdx) => {
                    const isDone = completedBatchesSet.has(`${unit.id}_b${bIdx}`);
                    const unlocked = isBatchUnlocked(unit.id, bIdx, completedBatchesSet);
                    const isBatchSelected = isExpanded && selectedBatches[unit.id] === bIdx;
                    return (
                      <button
                        key={bIdx}
                        type="button"
                        data-batch-state={isDone ? 'completed' : unlocked ? 'unlocked' : 'locked'}
                        onClick={(e) => handleBatchClick(unit.id, bIdx, e)}
                        className={`flex items-center justify-center gap-1 py-1.5 px-2 rounded-xl text-[11px] lg:text-xs font-bold border transition-all cursor-pointer ${
                          isBatchSelected
                            ? 'bg-[var(--primary)] text-white border-[var(--primary)] shadow-xs scale-[1.02]'
                            : isDone
                            ? 'bg-[#EDF1F7] dark:bg-[#1E2B3D] border-[#C4D2E4] dark:border-[#384F6E] text-[#1B365D] dark:text-[#D6E4F5] hover:border-[#1B365D]'
                            : unlocked
                            ? 'bg-[var(--surface)] border-[var(--primary)]/40 text-[var(--primary-text)] hover:border-[var(--primary)]'
                            : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] opacity-75 hover:opacity-100'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2
                            className={`w-3 h-3 shrink-0 ${isBatchSelected ? 'text-white' : 'text-[#1B365D] dark:text-[#9CB3CC]'}`}
                          />
                        ) : !unlocked ? (
                          <Lock
                            className={`w-3 h-3 shrink-0 ${isBatchSelected ? 'text-white' : 'text-[var(--text-muted)]'}`}
                          />
                        ) : null}
                        <span className="whitespace-nowrap">Batch {bIdx + 1}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Expanded Unit Words Preview */}
                {isExpanded && (
                  <div className="mt-4 pt-3 border-t border-[var(--border-light)] space-y-2.5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <p className="text-xs lg:text-sm font-semibold text-[var(--text-muted)]">
                          {isBatchFiltered ? (
                            <span>
                              Showing <strong className="text-[var(--primary-text)]">Batch {selectedBatch + 1}</strong> ({displayedWords.length} {displayedWords.length === 1 ? 'word' : 'words'}):
                            </span>
                          ) : (
                            <span>Unit Vocabulary (20 words):</span>
                          )}
                        </p>
                        {isBatchFiltered && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              sfxService.playTap();
                              setSelectedBatches((prev) => ({ ...prev, [unit.id]: null }));
                            }}
                            className="text-xs lg:text-sm font-bold text-[var(--primary-text)] hover:underline cursor-pointer"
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
                                navigate(`/story/${unit.id}/${activeBatchIdx}`);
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
                            variant={isBatchFiltered ? 'primary' : 'outline'}
                            icon={Play}
                            onClick={(e) => {
                              e.stopPropagation();
                              sfxService.playTap();
                              navigate(`/learn/${unit.id}/${activeBatchIdx}`);
                            }}
                          >
                            {isBatchFiltered ? `Start Batch ${selectedBatch + 1}` : 'Start Batch 1'}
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
                        <p className="text-[11px] font-bengali text-[var(--text-muted)] flex items-center gap-1.5">
                          <Lock className="w-3.5 h-3.5 shrink-0" />
                          <span>{activeBatchUnlockInfo.messageBn}</span>
                        </p>
                        {activeBatchUnlockInfo.nextPlayable && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              sfxService.playTap();
                              navigate(
                                `/learn/${activeBatchUnlockInfo.nextPlayable.unitId}/${activeBatchUnlockInfo.nextPlayable.batchIndex}`
                              );
                            }}
                            className="text-[11px] font-bold text-[var(--primary-text)] hover:underline cursor-pointer whitespace-nowrap"
                          >
                            Start Batch {activeBatchUnlockInfo.nextPlayable.batchNumber} →
                          </button>
                        )}
                      </div>
                    )}

                    {unitHasStories && (
                      <div className="space-y-1.5 pt-0.5">
                        {!batchStoryUnlocked && (
                          <p className="text-[11px] font-bengali text-[var(--text-muted)]">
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
                                  navigate(`/story/${unit.id}/capstone/${capIdx}`);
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

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-2.5">
                      {displayedWords.map((w) => (
                        <div
                          key={w.id}
                          onClick={() => handleWordClick(w)}
                          className="p-2.5 lg:p-3 rounded-xl bg-[var(--surface-hover)] hover:bg-[var(--surface)] border border-[var(--border-light)] hover:border-[var(--primary)]/30 hover:shadow-2xs transition-all cursor-pointer flex items-center justify-between gap-2.5 group"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-[var(--text)] text-xs lg:text-sm group-hover:text-[var(--primary-text)] transition-colors truncate">
                                {w.word}
                              </span>
                              <CEFRBadge level={w.level} size="xs" />
                            </div>
                            <p className="font-bengali text-[var(--text-muted)] text-[11px] lg:text-xs truncate mt-0.5">
                              {w.meaning_bn}
                            </p>
                          </div>
                          <div className="shrink-0">
                            <SpeakButton text={w.word} size="sm" stopPropagation={true} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </Card>
            );
          })}

          {units.length > 50 && (
            <p className="text-center text-xs lg:text-sm text-[var(--text-muted)] py-2">
              Showing first 50 units. Select a specific level above to see all units for that level.
            </p>
          )}
        </div>
      </div>

      {/* ─── Word Detail Modal Sheet ─── */}
      <WordDetailSheet
        word={selectedWord}
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />
    </div>
  );
}
