import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, BookOpen, Bookmark, AlertTriangle } from 'lucide-react';
import { Card } from '../components/common/Card';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { SpeakButton } from '../components/common/SpeakButton';
import { WordDetailSheet } from '../components/explore/WordDetailSheet';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';

export function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [bookmarkIds, setBookmarkIds] = useState([]);
  const [weakIds, setWeakIds] = useState([]);

  const filterTabs = [
    { id: 'All', label: 'All (4,000)' },
    { id: 'Bookmarked', label: `Saved (${bookmarkIds.length})`, icon: Bookmark },
    { id: 'Weak Words', label: `Weak (${weakIds.length})`, icon: AlertTriangle },
    { id: 'A0', label: 'A0' },
    { id: 'A1', label: 'A1' },
    { id: 'A2', label: 'A2' },
    { id: 'B1', label: 'B1' },
    { id: 'B2', label: 'B2' },
    { id: 'C1', label: 'C1' },
  ];

  const refreshSpecialLists = async () => {
    try {
      const [bList, wList] = await Promise.all([
        storageService.getBookmarks(),
        storageService.getWeakWordIds(),
      ]);
      setBookmarkIds(bList);
      setWeakIds(wList);
    } catch {}
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getBookmarks(),
      storageService.getWeakWordIds(),
    ])
      .then(([bList, wList]) => {
        if (active) {
          setBookmarkIds(bList);
          setWeakIds(wList);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSearchChange = (val) => {
    setSearchQuery(val);
    setPage(1);
  };

  const handleFilterChange = (filterId) => {
    sfxService.playTap();
    setSelectedFilter(filterId);
    setPage(1);
  };

  // Execute fast search query
  const searchResult = useMemo(() => {
    let level = 'All';
    let filterIds = null;

    if (selectedFilter === 'Bookmarked') {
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
      page,
      pageSize: 30 * page, // dynamic page window
    });
  }, [searchQuery, selectedFilter, bookmarkIds, weakIds, page]);

  const handleWordClick = (word) => {
    sfxService.playTap();
    setSelectedWord(word);
    setIsDetailOpen(true);
  };

  const handleDetailClose = () => {
    setIsDetailOpen(false);
    refreshSpecialLists();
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

      {/* ─── Filter Pills (CEFR + Bookmarked + Weak Words) ─── */}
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

      {/* ─── Results Counter ─── */}
      <div className="flex items-center justify-between text-xs text-[var(--text-muted)] px-1">
        <span>
          Showing {searchResult.words.length} of {searchResult.total} words
        </span>
        {selectedFilter !== 'All' && <span>Filter: {selectedFilter}</span>}
      </div>

      {/* ─── Word Cards List (with Desktop Grid support) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
        {searchResult.words.length === 0 ? (
          <div className="col-span-full text-center py-12 space-y-2">
            <BookOpen className="w-10 h-10 text-[var(--text-muted)] mx-auto opacity-50" />
            <p className="text-sm font-semibold text-[var(--text)]">No words found</p>
            <p className="text-xs text-[var(--text-muted)]">
              {selectedFilter === 'Bookmarked'
                ? 'You have not saved any words yet. Tap the bookmark icon on any word to save it.'
                : selectedFilter === 'Weak Words'
                ? 'No weak words recorded! You are doing great.'
                : 'Try searching with another spelling or switch filter to "All".'}
            </p>
          </div>
        ) : (
          searchResult.words.map((w) => {
            const syllablesText =
              Array.isArray(w.syllables) && w.syllables.length > 0
                ? w.syllables.join(' • ')
                : '';

            return (
              <Card
                key={w.id}
                onClick={() => handleWordClick(w)}
                hoverable
                className="py-3 px-4 flex items-center justify-between gap-3"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-[var(--text)] truncate">{w.word}</h4>
                    <CEFRBadge level={w.level} size="xs" />
                  </div>
                  {syllablesText && (
                    <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                      {syllablesText}
                    </p>
                  )}
                  <p className="text-xs font-bengali text-[var(--text)] truncate mt-0.5">
                    {w.meaning_bn}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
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
      />
    </div>
  );
}
