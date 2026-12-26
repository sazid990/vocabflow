import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Search, X, BookOpen, Bookmark, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { SpeakButton } from '../components/common/SpeakButton';
import { SpeechSpeedControl } from '../components/common/SpeechSpeedControl';
import { WordDetailSheet } from '../components/explore/WordDetailSheet';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';
import { getDisplaySyllables } from '../utils/gameUtils';
import { useAuth } from '../context/useAuth';
import { useSpeechSettings } from '../hooks/useSpeechSettings';

function buildLearnedIds(srsItems, completedBatches) {
  const learned = new Set(srsItems && typeof srsItems === 'object' ? Object.keys(srsItems) : []);
  if (Array.isArray(completedBatches)) {
    completedBatches.forEach((key) => {
      const [unitId, batchPart] = String(key || '').split('_b');
      const bIdx = Number.parseInt(batchPart, 10);
      if (unitId && Number.isInteger(bIdx) && bIdx >= 0) {
        vocabService.getWordsForBatch(unitId, bIdx).forEach((w) => learned.add(w.id));
      }
    });
  }
  return Array.from(learned);
}

function buildMasteredIds(srsItems) {
  if (!srsItems || typeof srsItems !== 'object') return [];
  return Object.entries(srsItems)
    .filter(([, entry]) => entry && Number(entry.r ?? entry.reps ?? 0) >= 3)
    .map(([wid]) => wid);
}

export function ExplorePage() {
  const { dataVersion } = useAuth();
  const { speech, setRate } = useSpeechSettings();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [bookmarkIds, setBookmarkIds] = useState([]);
  const [weakIds, setWeakIds] = useState([]);
  const [learnedIds, setLearnedIds] = useState([]);
  const [masteredIds, setMasteredIds] = useState([]);

  const weakIdsSet = useMemo(() => new Set(weakIds), [weakIds]);
  const learnedIdsSet = useMemo(() => new Set(learnedIds), [learnedIds]);
  const masteredIdsSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const filterTabs = [
    { id: 'All', label: 'All (4,000)' },
    { id: 'Learned', label: `Learned (${learnedIds.length})`, icon: CheckCircle2 },
    { id: 'Bookmarked', label: `Saved (${bookmarkIds.length})`, icon: Bookmark },
    { id: 'Weak Words', label: `Weak (${weakIds.length})`, icon: AlertTriangle },
    { id: 'A0', label: 'A0' },
    { id: 'A1', label: 'A1' },
    { id: 'A2', label: 'A2' },
    { id: 'B1', label: 'B1' },
    { id: 'B2', label: 'B2' },
    { id: 'C1', label: 'C1' },
  ];

  const loadProgressLists = useCallback(async () => {
    const [bList, wList, srsItems, batches] = await Promise.all([
      storageService.getBookmarks(),
      storageService.getWeakWordIds(),
      storageService.getSRSItems(),
      storageService.getCompletedBatches(),
    ]);
    return {
      bookmarks: Array.isArray(bList) ? bList : [],
      weak: Array.isArray(wList) ? wList : [],
      learned: buildLearnedIds(srsItems, batches),
      mastered: buildMasteredIds(srsItems),
    };
  }, []);

  const refreshSpecialLists = async () => {
    try {
      const next = await loadProgressLists();
      setBookmarkIds(next.bookmarks);
      setWeakIds(next.weak);
      setLearnedIds(next.learned);
      setMasteredIds(next.mastered);
    } catch {}
  };

  useEffect(() => {
    let active = true;
    loadProgressLists()
      .then((next) => {
        if (active) {
          setBookmarkIds(next.bookmarks);
          setWeakIds(next.weak);
          setLearnedIds(next.learned);
          setMasteredIds(next.mastered);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [dataVersion, loadProgressLists]);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setPage(1);
  };

  const handleFilterChange = (filterId) => {
    sfxService.playTap();
    setSelectedFilter(filterId);
    setPage(1);
  };

  // Execute fast search query (with Bangla synonym/variant expansion & exact-match ranking)
  const searchResult = useMemo(() => {
    let level = 'All';
    let filterIds = null;

    if (selectedFilter === 'Learned') {
      filterIds = learnedIds;
    } else if (selectedFilter === 'Bookmarked') {
      filterIds = bookmarkIds;
    } else if (selectedFilter === 'Weak Words') {
      filterIds = weakIds;
    } else {
      level = selectedFilter;
    }

    return vocabService.searchWords({
      query: searchQuery,
      level,
      filterIds,
      page: 1,
      pageSize: 30 * page,
    });
  }, [searchQuery, selectedFilter, learnedIds, bookmarkIds, weakIds, page]);

  const handleWordClick = (word) => {
    sfxService.playTap();
    setSelectedWord(word);
    setIsDetailOpen(true);
  };

  const handleDetailClose = () => {
    setIsDetailOpen(false);
    refreshSpecialLists();
  };

  const handleClearWeakWord = async (wordId, { closeSheet = false } = {}) => {
    if (!wordId) return;
    sfxService.playCorrect();
    setWeakIds((prev) => prev.filter((id) => id !== wordId));
    await storageService.removeWeakWord(wordId);
    if (closeSheet) {
      setIsDetailOpen(false);
    }
  };

  const handleLoadMore = () => {
    sfxService.playTap();
    setPage((prev) => prev + 1);
  };

  return (
    <div className="space-y-4">
      {/* ─── Search Bar ─── */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[var(--text-muted)]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search 4,000 words in English or বাংলা..."
          className="w-full pl-10 pr-10 py-3 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)] transition-all shadow-xs"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              handleSearchChange('');
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ─── Filter Pills (CEFR + Learned + Bookmarked + Weak Words) ─── */}
      <div className="flex flex-wrap items-center gap-2 pb-1">
        {filterTabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = selectedFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleFilterChange(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 touch-target select-none cursor-pointer flex items-center gap-1.5 border ${
                isSelected
                  ? 'bg-[var(--primary)] border-[var(--primary)] text-white shadow-xs'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ─── Results Counter & Speech Speed Toolbar ─── */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] px-1">
        <div className="flex items-center gap-2 min-w-0">
          <span>
            Showing {searchResult.words.length} of {searchResult.total} {searchResult.total === 1 ? 'word' : 'words'}
          </span>
          {selectedFilter !== 'All' && (
            <span className="hidden sm:inline">• Filter: {selectedFilter}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-[11px] font-semibold text-[var(--text-muted)]">Speed</span>
          <SpeechSpeedControl
            rate={speech.rate}
            onChange={setRate}
            testIdPrefix="explore-toolbar-speed"
          />
        </div>
      </div>

      {/* ─── Word Cards List (with Desktop Grid support) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {searchResult.words.length === 0 ? (
          <div
            data-testid="explore-empty-state"
            className="col-span-full text-center py-12 space-y-2.5 px-4"
          >
            <BookOpen className="w-10 h-10 text-[var(--text-muted)] mx-auto opacity-50" />
            {selectedFilter === 'Bookmarked' ? (
              searchQuery.trim().length > 0 ? (
                <>
                  <p className="text-sm font-bold font-bengali text-[var(--text)]">
                    এই সার্চে কোনো সেভ করা শব্দ পাওয়া যায়নি
                  </p>
                  <p className="text-xs font-bengali text-[var(--text-muted)]">
                    অন্য বানান দিয়ে খুঁজুন অথবা সার্চ মুছে সব সেভ করা শব্দ দেখুন।
                  </p>
                  <button
                    type="button"
                    data-testid="clear-saved-search-btn"
                    onClick={() => {
                      sfxService.playTap();
                      handleSearchChange('');
                    }}
                    className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--primary-subtle)] border border-[var(--border)] text-xs font-bold font-bengali text-[var(--primary-text)] hover:border-[var(--primary)] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>সার্চ মুছুন</span>
                  </button>
                </>
              ) : bookmarkIds.length === 0 ? (
                <>
                  <p className="text-sm font-bold font-bengali text-[var(--text)]">
                    এখনো কোনো শব্দ সেভ করোনি
                  </p>
                  <p className="text-xs font-bengali text-[var(--text-muted)]">
                    যেকোনো শব্দের বুকমার্ক আইকনে ট্যাপ করে সেভ করুন।
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold font-bengali text-[var(--text)]">
                    এই সার্চে কোনো সেভ করা শব্দ পাওয়া যায়নি
                  </p>
                  <p className="text-xs font-bengali text-[var(--text-muted)]">
                    অন্য বানান দিয়ে খুঁজুন অথবা অন্য ফিল্টার বেছে নিন।
                  </p>
                </>
              )
            ) : (
              <>
                <p className="text-sm font-semibold text-[var(--text)]">No words found</p>
                <p className="text-xs text-[var(--text-muted)]">
                  {selectedFilter === 'Learned'
                    ? learnedIds.length === 0
                      ? 'Complete a micro-batch to see your learned words here.'
                      : 'No learned words matched your search. Try another spelling.'
                    : selectedFilter === 'Weak Words'
                    ? weakIds.length === 0
                      ? 'No weak words recorded! You are doing great.'
                      : 'No weak words matched your search. Try another spelling.'
                    : 'Try searching with another spelling or switch filter to "All".'}
                </p>
              </>
            )}
          </div>
        ) : (
          searchResult.words.map((w) => {
            const syllablesText = getDisplaySyllables(w);
            const isWeak = weakIdsSet.has(w.id);
            const isMastered = masteredIdsSet.has(w.id);
            const isLearned = learnedIdsSet.has(w.id);

            return (
              <Card
                key={w.id}
                data-testid={`explore-card-${w.id}`}
                onClick={() => handleWordClick(w)}
                hoverable
                className="py-3 px-4 flex items-center justify-between gap-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h4 className="text-base font-bold text-[var(--text)] truncate">{w.word}</h4>
                    <CEFRBadge level={w.level} size="xs" />
                    {isWeak ? (
                      <span
                        data-testid={`badge-weak-${w.id}`}
                        className="text-xs font-bengali font-bold px-2 py-0.5 rounded-full bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E]"
                      >
                        দুর্বল
                      </span>
                    ) : isMastered ? (
                      <span
                        data-testid={`badge-mastered-${w.id}`}
                        className="text-xs font-bengali font-bold px-2 py-0.5 rounded-full bg-[var(--primary)]/15 border border-[var(--primary)]/35 text-[var(--primary-text)]"
                      >
                        আয়ত্ত
                      </span>
                    ) : isLearned ? (
                      <span
                        data-testid={`badge-learned-${w.id}`}
                        className="text-xs font-bengali font-bold px-2 py-0.5 rounded-full bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22]"
                      >
                        শেখা
                      </span>
                    ) : null}
                  </div>
                  {syllablesText && (
                    <p className="text-xs font-mono font-medium text-[var(--text)]/75 truncate">
                      {syllablesText}
                    </p>
                  )}
                  <p className="text-[13px] sm:text-sm font-bengali text-[var(--text)] truncate mt-0.5">
                    {w.meaning_bn}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {selectedFilter === 'Weak Words' && isWeak && (
                    <button
                      type="button"
                      data-testid={`weak-card-done-${w.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleClearWeakWord(w.id);
                      }}
                      title="Mark as done and remove from Weak Words"
                      aria-label={`Mark ${w.word} as done`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--primary-subtle)] border border-[var(--primary)]/30 hover:bg-[var(--primary)] hover:text-white text-xs font-bold font-bengali text-[var(--primary-text)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>✓ ডান</span>
                    </button>
                  )}
                  <SpeakButton text={w.word} size="sm" />
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* ─── Load More Button ─── */}
      {searchResult.hasMore && (
        <div className="text-center pt-2 pb-4">
          <button
            type="button"
            onClick={handleLoadMore}
            className="px-5 py-2.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold text-[var(--primary-text)] hover:bg-[var(--surface-hover)] transition-all shadow-xs"
          >
            Load More Words ({searchResult.total - searchResult.words.length} remaining)
          </button>
        </div>
      )}

      {/* ─── Word Detail BottomSheet ─── */}
      <WordDetailSheet
        word={selectedWord}
        isOpen={isDetailOpen}
        onClose={handleDetailClose}
        isWeak={selectedWord ? weakIdsSet.has(selectedWord.id) : false}
        onBookmarkToggled={(wordId, nextState) => {
          setBookmarkIds((prev) =>
            nextState
              ? prev.includes(wordId)
                ? prev
                : [...prev, wordId]
              : prev.filter((id) => id !== wordId)
          );
        }}
        onWeakCleared={(wordId) => {
          setWeakIds((prev) => prev.filter((id) => id !== wordId));
          setIsDetailOpen(false);
        }}
      />
    </div>
  );
}
