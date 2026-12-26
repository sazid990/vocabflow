import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Search,
  X,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Lock,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';
import {
  getCapstonesForLevel,
  getGlobalStoryTrack,
  getUnitBatchProgress,
  isBatchStoryUnlocked,
} from '../services/storyService';

const CEFR_LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

export function StoriesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlLevel = searchParams.get('level');
  const selectedLevel = CEFR_LEVELS.includes(urlLevel) ? urlLevel : 'A0';
  const defaultUnitId = vocabService.getUnitsByLevel(selectedLevel)[0]?.id || 'u001';
  const urlUnit = searchParams.get('unit');
  const expandedUnitId = urlUnit === 'none' ? null : urlUnit || defaultUnitId;
  const currentStoriesFullPath = `${location.pathname}${location.search}`;
  const [stories, setStories] = useState([]);
  const [capstones, setCapstones] = useState([]);
  const [completedStories, setCompletedStories] = useState([]);
  const [completedBatches, setCompletedBatches] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const allUnits = useMemo(() => vocabService.getAllUnits(), []);
  const levelUnits = useMemo(
    () => vocabService.getUnitsByLevel(selectedLevel),
    [selectedLevel]
  );

  useEffect(() => {
    let active = true;
    Promise.all([
      vocabService.getStoriesForLevel(selectedLevel),
      getCapstonesForLevel(selectedLevel),
      storageService.getCompletedStories(),
      storageService.getCompletedBatches(),
    ])
      .then(([loadedStories, loadedCaps, doneStories, doneBatches]) => {
        if (active) {
          setStories(Array.isArray(loadedStories) ? loadedStories : []);
          setCapstones(Array.isArray(loadedCaps) ? loadedCaps : []);
          setCompletedStories(Array.isArray(doneStories) ? doneStories : []);
          setCompletedBatches(Array.isArray(doneBatches) ? doneBatches : []);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedLevel]);

  const handleSelectLevel = (lvl) => {
    sfxService.playTap();
    setSearchQuery('');
    setIsLoading(true);
    const nextUnits = vocabService.getUnitsByLevel(lvl);
    const params = { level: lvl };
    if (nextUnits[0]?.id) params.unit = nextUnits[0].id;
    setSearchParams(params, { replace: true });
  };

  const completedBatchesSet = useMemo(
    () => new Set(completedBatches || []),
    [completedBatches]
  );

  // Group selected level batch episodes & full-unit capstones by unit_id
  const unitGroups = useMemo(() => {
    const map = new Map();
    levelUnits.forEach((u) => {
      map.set(u.id, { unit: u, episodes: [], capstones: [] });
    });

    stories.forEach((s) => {
      const entry = map.get(s.unit_id);
      if (entry) {
        entry.episodes.push(s);
      }
    });

    capstones.forEach((c) => {
      const entry = map.get(c.unit_id);
      if (entry) {
        entry.capstones.push(c);
      }
    });

    const cleanQ = searchQuery.trim().toLowerCase();
    const list = Array.from(map.values()).map((grp) => ({
      ...grp,
      episodes: grp.episodes.sort((a, b) => a.batch_index - b.batch_index),
      capstones: grp.capstones.sort((a, b) => (a.capstone_index ?? 0) - (b.capstone_index ?? 0)),
    }));

    if (!cleanQ) return list;

    return list
      .map((grp) => {
        const unitMatch =
          grp.unit.title.toLowerCase().includes(cleanQ) ||
          (grp.unit.title_bn && grp.unit.title_bn.includes(cleanQ));
        if (unitMatch) return grp;

        const matchesItem = (item) =>
          item.episode_title_en?.toLowerCase().includes(cleanQ) ||
          item.episode_title_bn?.includes(cleanQ) ||
          (item.target_words || []).some((w) => w.toLowerCase().includes(cleanQ));

        const matchingEps = grp.episodes.filter(matchesItem);
        const matchingCaps = grp.capstones.filter(matchesItem);
        return matchingEps.length > 0 || matchingCaps.length > 0
          ? { ...grp, episodes: matchingEps, capstones: matchingCaps }
          : null;
      })
      .filter(Boolean);
  }, [levelUnits, stories, capstones, searchQuery]);

  const globalStoryTrack = useMemo(
    () => getGlobalStoryTrack(allUnits, completedStories),
    [allUnits, completedStories]
  );
  const completedCount = useMemo(() => {
    const doneSet = new Set(completedStories);
    let count = 0;
    stories.forEach((ep) => {
      if (doneSet.has(`${ep.unit_id}_b${ep.batch_index}`)) count += 1;
    });
    capstones.forEach((cp, idx) => {
      if (doneSet.has(`${cp.unit_id}_c${cp.capstone_index ?? idx}`)) count += 1;
    });
    return count;
  }, [stories, capstones, completedStories]);
  const totalCurriculumStories = globalStoryTrack.totalStories || allUnits.length * 6;

  return (
    <div className="space-y-5">
      {/* ─── Header & Active Level Badge ─── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl lg:text-2xl font-black text-[var(--text)] tracking-tight">
              Real-Life Stories
            </h2>
            <p className="text-xs lg:text-sm text-[var(--text-muted)] font-bengali">
              বাস্তব দৃশ্যের গল্প ও বাংলা → ইংরেজি স্পিকিং ব্রিজ
            </p>
          </div>
        </div>

        <CEFRBadge level={selectedLevel} fullLabel size="sm" />
      </div>

      {/* ─── CEFR Level Filter Tabs (A0–C1) ─── */}
      <div
        role="tablist"
        aria-label="CEFR Story Levels"
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
      >
        {CEFR_LEVELS.map((lvl) => {
          const isActive = selectedLevel === lvl;
          return (
            <button
              key={lvl}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectLevel(lvl)}
              className={`px-3 py-1.5 lg:px-4 lg:py-2 rounded-xl text-xs lg:text-sm font-bold transition-all whitespace-nowrap touch-target select-none cursor-pointer ${
                isActive
                  ? 'bg-[var(--primary)] text-white shadow-xs'
                  : 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {lvl}
            </button>
          );
        })}
      </div>

      {/* ─── Progress Banner Card ─── */}
          <Card className="p-4 lg:p-5 bg-gradient-to-br from-[var(--surface)] to-[var(--surface-hover)] space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs lg:text-sm">
              <span className="font-bold text-[var(--text)] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[var(--primary-text)]" />
                <span>All Stories Progress (A0–C1)</span>
              </span>
              <span
                data-testid="stories-total-progress"
                className="font-bold font-mono text-[var(--primary-text)]"
              >
                {globalStoryTrack.completedCount.toLocaleString('en-US')} /{' '}
                {totalCurriculumStories.toLocaleString('en-US')}
              </span>
            </div>
            <ProgressBar
              value={globalStoryTrack.completedCount}
              max={totalCurriculumStories || 1}
              color="primary"
              height="h-2.5"
            />
            <p className="text-[11px] text-[var(--text-muted)]">
              {allUnits.length} units total • Viewing {selectedLevel} ({levelUnits.length}{' '}
              {levelUnits.length === 1 ? 'unit' : 'units'}, {completedCount} completed) •
              Complete each batch to unlock its story (+25 XP), and finish all 4 batches for both
              20-word unit stories (+40 XP).
            </p>
          </Card>

          {/* ─── Locked-Level Friendly Bangla Helper Banner ─── */}
          {(() => {
            const unlockedBatchCount = stories.filter((ep) =>
              completedBatchesSet.has(`${ep.unit_id}_b${ep.batch_index}`)
            ).length;
            const totalUnitsReady = stories.length || levelUnits.length * 4;
            if (unlockedBatchCount < Math.max(2, Math.floor(totalUnitsReady * 0.25))) {
              return (
                <div
                  data-testid="stories-unlock-helper-bn"
                  className="p-3.5 rounded-2xl bg-[var(--primary-subtle)] border border-[var(--border)] flex items-start gap-2.5"
                >
                  <Lock className="w-4 h-4 text-[var(--primary-text)] shrink-0 mt-0.5" />
                  <p className="text-xs font-bengali font-semibold text-[var(--primary-text)] leading-relaxed">
                    প্রতিটি ইউনিটের ব্যাচ প্র্যাকটিস শেষ করলেই সেই ব্যাচের গল্পগুলো আনলক হয়ে যাবে।
                  </p>
                </div>
              );
            }
            return null;
          })()}

          {/* ─── Search Input ─── */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[var(--text-muted)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search story episodes, unit names, or target words..."
              className="w-full pl-10 pr-10 py-3 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)] transition-all shadow-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  setSearchQuery('');
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* ─── Unit Groups Accordion / List ─── */}
          {isLoading ? (
            <div className="py-12 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : unitGroups.length === 0 ? (
            <Card className="text-center py-12 space-y-2">
              <BookOpen className="w-10 h-10 text-[var(--text-muted)] mx-auto opacity-60" />
              <p className="text-sm font-bold text-[var(--text)]">No matching episodes found</p>
              <p className="text-xs text-[var(--text-muted)]">Try searching another keyword or unit title.</p>
            </Card>
          ) : (
            <div className="space-y-3">
              {unitGroups.map(({ unit, episodes, capstones: unitCapstones }) => {
                const isExpanded = searchQuery.trim().length > 0 || expandedUnitId === unit.id;
                const unitBatchDoneCount = episodes.filter((ep) =>
                  completedStories.includes(`${ep.unit_id}_b${ep.batch_index}`)
                ).length;
                const unitCapDoneCount = unitCapstones.filter((cp) =>
                  completedStories.includes(`${cp.unit_id}_c${cp.capstone_index ?? 0}`)
                ).length;
                const unitDoneCount = unitBatchDoneCount + unitCapDoneCount;
                const unitTotalCount = episodes.length + unitCapstones.length;
                const unitProgress = getUnitBatchProgress(unit.id, completedBatchesSet);

                return (
                  <Card key={unit.id} className="p-4 lg:p-5 space-y-3">
                    <button
                      type="button"
                      onClick={() => {
                        sfxService.playTap();
                        const nextUnit = expandedUnitId === unit.id ? 'none' : unit.id;
                        setSearchParams(
                          { level: selectedLevel, unit: nextUnit },
                          { replace: true }
                        );
                      }}
                      className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center font-black text-sm shrink-0">
                          {unit.unitNumber || unit.unit_num}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 min-w-0">
                            <h3 className="text-sm lg:text-base font-bold text-[var(--text)] truncate">
                              {unit.title}
                            </h3>
                            <CEFRBadge level={unit.level || 'A0'} size="xs" className="shrink-0" />
                          </div>
                          <p className="text-xs font-bengali text-[var(--text-muted)] truncate mt-0.5">
                            {unit.title_bn}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-mono font-bold text-[var(--primary-text)] bg-[var(--primary-subtle)] px-2.5 py-1 rounded-xl">
                          {unitDoneCount}/{unitTotalCount}
                        </span>
                        <ChevronRight
                          className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${
                            isExpanded ? 'rotate-90' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="space-y-4 pt-2 border-t border-[var(--border-light)]">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {episodes.map((ep) => {
                            const storyKey = `${ep.unit_id}_b${ep.batch_index}`;
                            const isStoryDone = completedStories.includes(storyKey);
                            const isUnlocked = isBatchStoryUnlocked(
                              ep.unit_id,
                              ep.batch_index,
                              completedBatchesSet
                            );

                            return (
                              <div
                                key={storyKey}
                                data-testid={`story-card-${storyKey}`}
                                className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-3 ${
                                  isStoryDone
                                    ? 'bg-[#EDF1F7]/60 dark:bg-[#1E2B3D]/50 sepia:bg-[#EFE0B9]/75 border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92]'
                                    : isUnlocked
                                    ? 'bg-[var(--surface-hover)] border-[var(--border-light)]'
                                    : 'bg-[var(--surface)]/70 border-[var(--border)] opacity-90'
                                }`}
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                      Batch {ep.batch_index + 1} {isUnlocked ? '• Unlocked' : ''}
                                    </span>
                                    {!isUnlocked ? (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)]">
                                        <Lock className="w-3 h-3" /> Locked
                                      </span>
                                    ) : isStoryDone ? (
                                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)]">
                                        <CheckCircle2 className="w-3 h-3" /> Completed
                                      </span>
                                    ) : (
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)]">
                                        +25 XP
                                      </span>
                                    )}
                                  </div>

                                  <div className="space-y-0.5">
                                    <h4 className="text-sm font-bold text-[var(--text)] leading-snug">
                                      {ep.episode_title_en}
                                    </h4>
                                    {ep.episode_title_bn && (
                                      <p className="text-xs font-bengali text-[var(--text-muted)]">
                                        {ep.episode_title_bn}
                                      </p>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap gap-1 pt-0.5">
                                    {(ep.target_words || []).map((w) => (
                                      <span
                                        key={w}
                                        className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]"
                                      >
                                        {w}
                                      </span>
                                    ))}
                                  </div>
                                </div>

                                {!isUnlocked ? (
                                  <div className="space-y-2 pt-1">
                                    <p className="text-[11px] font-bengali text-[var(--text-muted)]">
                                      আগে Batch {ep.batch_index + 1} ভোকাবুলারি শেষ করুন
                                    </p>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        sfxService.playTap();
                                        navigate(`/learn/${ep.unit_id}/${ep.batch_index}`, {
                                          state: { returnTo: currentStoriesFullPath },
                                        });
                                      }}
                                      className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all touch-target cursor-pointer bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--primary-text)] hover:border-[var(--primary)]"
                                    >
                                      <Lock className="w-3.5 h-3.5" />
                                      <span>Learn Batch {ep.batch_index + 1}</span>
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      sfxService.playTap();
                                      navigate(`/story/${ep.unit_id}/${ep.batch_index}`, {
                                        state: { returnTo: currentStoriesFullPath },
                                      });
                                    }}
                                    className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all touch-target cursor-pointer ${
                                      isStoryDone
                                        ? 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]'
                                        : 'bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-2xs'
                                    }`}
                                  >
                                    <BookOpen className="w-3.5 h-3.5" />
                                    <span>{isStoryDone ? 'Read Again' : 'Read & Speak'}</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {unitCapstones.length > 0 && (
                          <div className="pt-3 border-t border-[var(--border-light)] space-y-2.5">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary-text)] flex items-center gap-1.5">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Full-Unit Stories (All 20 Words)</span>
                              </span>
                              <span
                                className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                                  unitProgress.allDone
                                    ? 'bg-[var(--primary-subtle)] text-[var(--primary-text)]'
                                    : 'bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] font-bengali'
                                }`}
                              >
                                {unitProgress.allDone
                                  ? 'All 4 Batches Done • Ready'
                                  : `${unitProgress.completedCount}/4 ব্যাচ সম্পন্ন`}
                              </span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {unitCapstones.map((cp, idx) => {
                                const cIdx = cp.capstone_index ?? idx;
                                const capKey = `${cp.unit_id}_c${cIdx}`;
                                const isCapDone = completedStories.includes(capKey);
                                const isCapUnlocked = unitProgress.allDone;
                                const previewWords = (cp.target_words || []).slice(0, 6);
                                const extraCount = Math.max(
                                  0,
                                  (cp.target_words || []).length - previewWords.length
                                );

                                return (
                                  <div
                                    key={capKey}
                                    data-testid={`capstone-card-${capKey}`}
                                    className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-3 ${
                                      isCapDone
                                        ? 'bg-[#EDF1F7]/60 dark:bg-[#1E2B3D]/50 sepia:bg-[#EFE0B9]/75 border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92]'
                                        : isCapUnlocked
                                        ? 'bg-[var(--surface-hover)] border-[var(--primary)]/30'
                                        : 'bg-[var(--surface)]/70 border-[var(--border)] opacity-90'
                                    }`}
                                  >
                                    <div className="space-y-2">
                                      <div className="flex items-center justify-between gap-2 flex-wrap">
                                        <div className="flex items-center gap-1.5">
                                          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary-text)]">
                                            Unit Story {cIdx + 1}
                                          </span>
                                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-muted)]">
                                            20 Words
                                          </span>
                                        </div>

                                        {!isCapUnlocked ? (
                                          <span className="inline-flex items-center gap-1 text-[10px] font-bold font-bengali px-2 py-0.5 rounded-full bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)]">
                                            <Lock className="w-3 h-3" />{' '}
                                            {unitProgress.completedCount}/4 ব্যাচ সম্পন্ন
                                          </span>
                                        ) : isCapDone ? (
                                          <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)]">
                                            <CheckCircle2 className="w-3 h-3" /> Completed
                                          </span>
                                        ) : (
                                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)]">
                                            +40 XP
                                          </span>
                                        )}
                                      </div>

                                      <div className="space-y-0.5">
                                        <h4 className="text-sm font-bold text-[var(--text)] leading-snug">
                                          {cp.episode_title_en}
                                        </h4>
                                        {cp.episode_title_bn && (
                                          <p className="text-xs font-bengali text-[var(--text-muted)]">
                                            {cp.episode_title_bn}
                                          </p>
                                        )}
                                      </div>

                                      <div className="flex flex-wrap gap-1 pt-0.5">
                                        {previewWords.map((w) => (
                                          <span
                                            key={w}
                                            className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--text)]"
                                          >
                                            {w}
                                          </span>
                                        ))}
                                        {extraCount > 0 && (
                                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[var(--primary-subtle)] text-[var(--primary-text)]">
                                            +{extraCount} more
                                          </span>
                                        )}
                                      </div>
                                    </div>

                                    {!isCapUnlocked ? (
                                      <div className="space-y-2 pt-1">
                                        <p className="text-[11px] font-bengali text-[var(--text-muted)]">
                                          সব ৪টি ব্যাচ শেষ করলে আনলক হবে
                                        </p>
                                        <button
                                          type="button"
                                          onClick={() => {
                                            sfxService.playTap();
                                            navigate(
                                              `/learn/${cp.unit_id}/${unitProgress.nextIncompleteBatchIndex}`,
                                              { state: { returnTo: currentStoriesFullPath } }
                                            );
                                          }}
                                          className="w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all touch-target cursor-pointer bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--primary-text)] hover:border-[var(--primary)]"
                                        >
                                          <Lock className="w-3.5 h-3.5" />
                                          <span>
                                            Learn Batch {unitProgress.nextIncompleteBatchIndex + 1}
                                          </span>
                                          <ArrowRight className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          sfxService.playTap();
                                          navigate(`/story/${cp.unit_id}/capstone/${cIdx}`, {
                                            state: { returnTo: currentStoriesFullPath },
                                          });
                                        }}
                                        className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all touch-target cursor-pointer ${
                                          isCapDone
                                            ? 'bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]'
                                            : 'bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white shadow-2xs'
                                        }`}
                                      >
                                        <BookOpen className="w-3.5 h-3.5" />
                                        <span>{isCapDone ? 'Read Again' : 'Read & Speak'}</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </Card>
                );
              })}
            </div>
          )}

          {/* ─── All CEFR Levels Live Banner ─── */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[var(--primary-subtle)] border border-[var(--border)] text-center space-y-1.5">
            <div className="inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-[var(--primary-text)]">
              <Sparkles className="w-4 h-4" />
              <span>All CEFR Levels Live (A0–C1)</span>
            </div>
            <p className="text-[11px] sm:text-xs text-[var(--text-muted)] font-bengali leading-relaxed">
              সকল {allUnits.length}টি ইউনিট, ৪,০০০টি শব্দ এবং{' '}
              {totalCurriculumStories.toLocaleString('en-US')}টি গল্প চালু রয়েছে — প্রতিটি
              ইউনিটে ৬টি করে গল্প ({allUnits.length * 4}টি ব্যাচ + {allUnits.length * 2}টি পূর্ণ
              ইউনিট)।
            </p>
          </div>
    </div>
  );
}
