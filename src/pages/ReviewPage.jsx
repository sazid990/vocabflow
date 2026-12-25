import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { RotateCcw, Clock, Brain, Sparkles, AlertTriangle, Bookmark, Play } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { SpeakButton } from '../components/common/SpeakButton';
import { WordDetailSheet } from '../components/explore/WordDetailSheet';
import { storageService } from '../services/storageService';
import { vocabService } from '../services/vocabService';
import { sfxService } from '../services/sfxService';

export function ReviewPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('tab') || searchParams.get('mode');
  const [localTab, setLocalTab] = useState('due');

  const activeTab = ['due', 'weak', 'bookmarks'].includes(queryParam) ? queryParam : localTab;

  const handleTabChange = (tab) => {
    sfxService.playTap();
    setLocalTab(tab);
    if (queryParam) {
      setSearchParams({ tab });
    }
  };

  const [dueItems, setDueItems] = useState([]);
  const [totalSRSCount, setTotalSRSCount] = useState(0);
  const [reviewsTodayCount, setReviewsTodayCount] = useState(0);
  const [weakWords, setWeakWords] = useState([]);
  const [bookmarkedWords, setBookmarkedWords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedWord, setSelectedWord] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [due, allItems, weakIds, bookmarkIds, userStats] = await Promise.all([
        storageService.getSRSDueItems(),
        storageService.getSRSItems(),
        storageService.getWeakWordIds(),
        storageService.getBookmarks(),
        storageService.getUserStats(),
      ]);
      setDueItems(due);
      setTotalSRSCount(Object.keys(allItems).length);
      setReviewsTodayCount(userStats?.reviewsTodayCount || 0);
      setWeakWords(vocabService.getWordsByIds(weakIds));
      setBookmarkedWords(vocabService.getWordsByIds(bookmarkIds));
    } catch (err) {
      console.warn('Error loading Review data:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getSRSDueItems(),
      storageService.getSRSItems(),
      storageService.getWeakWordIds(),
      storageService.getBookmarks(),
      storageService.getUserStats(),
    ])
      .then(([due, allItems, weakIds, bookmarkIds, userStats]) => {
        if (active) {
          setDueItems(due);
          setTotalSRSCount(Object.keys(allItems).length);
          setReviewsTodayCount(userStats?.reviewsTodayCount || 0);
          setWeakWords(vocabService.getWordsByIds(weakIds));
          setBookmarkedWords(vocabService.getWordsByIds(bookmarkIds));
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.warn('Error loading Review data:', err);
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleWordClick = (word) => {
    sfxService.playTap();
    setSelectedWord(word);
    setIsDetailOpen(true);
  };

  const handleDetailClose = () => {
    setIsDetailOpen(false);
    loadData(); // refresh bookmarks/weak words if changed
  };

  return (
    <div className="space-y-6">
      {/* ─── Top Stats Summary ─── */}
      <div className="text-center py-2 space-y-1">
        <div className="w-12 h-12 rounded-3xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto mb-1.5 shadow-xs">
          <RotateCcw className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-extrabold text-[var(--text)] tracking-tight">
          Review & Practice
        </h2>
        <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto">
          Spaced repetition, targeted weak word drills, and saved vocabulary.
        </p>
      </div>

      {/* ─── 3-Tab Segmented Switcher ─── */}
      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-2xs">
        <button
          type="button"
          onClick={() => handleTabChange('due')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 select-none touch-target ${
            activeTab === 'due'
              ? 'bg-[var(--primary)] text-white shadow-xs'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Due Today ({dueItems.length})</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('weak')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 select-none touch-target ${
            activeTab === 'weak'
              ? 'bg-[var(--primary)] text-white shadow-xs'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>Weak ({weakWords.length})</span>
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('bookmarks')}
          className={`py-2 px-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 select-none touch-target ${
            activeTab === 'bookmarks'
              ? 'bg-[var(--primary)] text-white shadow-xs'
              : 'text-[var(--text-muted)] hover:text-[var(--text)]'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>Saved ({bookmarkedWords.length})</span>
        </button>
      </div>

      {/* ─── TAB 1: Due Today (SRS) ─── */}
      {activeTab === 'due' && (
        <div className="space-y-4">
          <Card
            highlighted={dueItems.length > 0}
            className="text-center py-6 px-4 space-y-4 bg-gradient-to-b from-[var(--surface)] to-[var(--surface-hover)]"
          >
            <div>
              <span className="text-4xl font-black text-[var(--primary-text)]">
                {isLoading ? '...' : dueItems.length}
              </span>
              <p className="text-sm font-bold text-[var(--text)] mt-1">Words Due for Review</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                {dueItems.length === 0
                  ? 'Zero reviews pending! Great job keeping your memory fresh.'
                  : 'Words ready for active recall practice today.'}
              </p>
              <p
                data-testid="srs-schedule-note-bn"
                className="text-[11px] font-bengali font-semibold text-[var(--primary-text)] mt-2"
              >
                শেখা শব্দগুলো পরের দিন থেকে রিভিউয়ের জন্য তৈরি হয়।
              </p>
            </div>

            <Button
              fullWidth
              variant="primary"
              size="lg"
              disabled={dueItems.length === 0}
              onClick={() => {
                sfxService.playTap();
                navigate('/review/session?mode=due');
              }}
              icon={RotateCcw}
            >
              {dueItems.length === 0 ? 'No Reviews Due' : `Review ${dueItems.length} ${dueItems.length === 1 ? 'Word' : 'Words'}`}
            </Button>
          </Card>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 text-center">
              <Brain className="w-5 h-5 text-[var(--secondary)] mx-auto mb-1" />
              <span className="text-xl font-bold text-[var(--text)]">{totalSRSCount}</span>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Total Words in SRS</p>
            </Card>

            <Card className="p-4 text-center">
              <Clock className="w-5 h-5 text-amber-500 mx-auto mb-1" />
              <span className="text-xl font-bold text-[var(--text)]">{reviewsTodayCount}</span>
              <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Reviews Completed Today</p>
            </Card>
          </div>

          {/* How SRS Works Card */}
          <Card className="space-y-3 bg-[var(--surface-hover)]">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--primary-text)] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>How VocabFlow SRS Works</span>
            </div>
            <div className="space-y-2 text-xs text-[var(--text-muted)] leading-relaxed">
              <p>
                • <strong>Strict Zero-Due Fresh Start:</strong> Words enter your review queue only after
                you complete a micro-batch in the Roadmap.
              </p>
              <p>
                • <strong>Spaced Intervals:</strong> Reviews scale automatically across 1 day, 3 days, 7
                days, 14 days, and 30 days as your recall strengthens.
              </p>
              <p>
                • <strong>Immediate Mistake Loop:</strong> Any word you miss is repeated immediately at
                the end of the session until mastered.
              </p>
            </div>
          </Card>
        </div>
      )}

      {/* ─── TAB 2: Weak Words (দুর্বল শব্দ) ─── */}
      {activeTab === 'weak' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
                দুর্বল শব্দ ভাণ্ডার ({weakWords.length})
              </span>
              <p className="text-[11px] text-[var(--text-muted)]">Targeted Memory Boost</p>
            </div>
            {weakWords.length > 0 && (
              <Button
                variant="primary"
                size="sm"
                icon={Play}
                onClick={() => {
                  sfxService.playTap();
                  navigate('/review/session?mode=weak');
                }}
              >
                Practice Weak Words ({weakWords.length})
              </Button>
            )}
          </div>

          {weakWords.length === 0 ? (
            <Card className="text-center py-12 space-y-2">
              <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto opacity-70" />
              <h3 className="text-sm font-bold text-[var(--text)]">কোনো দুর্বল শব্দ নেই!</h3>
              <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto leading-relaxed">
                When you struggle or make recurring mistakes during practice quizzes, words automatically appear here for focused reinforcement.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {weakWords.map((w) => (
                <Card
                  key={w.id}
                  onClick={() => handleWordClick(w)}
                  hoverable
                  className="py-3 px-4 flex items-center justify-between gap-3 border-amber-200 dark:border-amber-900/40 bg-amber-50/20 dark:bg-amber-950/10"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base font-bold text-[var(--text)] truncate">{w.word}</h4>
                      <CEFRBadge level={w.level} size="xs" />
                    </div>
                    <p className="text-xs font-bengali text-[var(--text-muted)] truncate mt-0.5">
                      {w.meaning_bn}
                    </p>
                  </div>
                  <SpeakButton text={w.word} size="sm" />
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── TAB 3: Bookmarked (সেভ করা শব্দ) ─── */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1 flex-wrap gap-2">
            <div>
              <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
                সেভ করা শব্দসমূহ ({bookmarkedWords.length})
              </span>
              <p className="text-[11px] text-[var(--text-muted)]">Quick Reference & Recall</p>
            </div>
            {bookmarkedWords.length > 0 && (
              <Button
                variant="primary"
                size="sm"
                icon={Play}
                onClick={() => {
                  sfxService.playTap();
                  navigate('/review/session?mode=bookmarks');
                }}
              >
                Practice Saved Words ({bookmarkedWords.length})
              </Button>
            )}
          </div>

          {bookmarkedWords.length === 0 ? (
            <Card className="text-center py-12 space-y-2">
              <Bookmark className="w-10 h-10 text-[var(--text-muted)] mx-auto opacity-60" />
              <h3 className="text-sm font-bold text-[var(--text)]">কোনো সেভ করা শব্দ নেই</h3>
              <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto leading-relaxed">
                Browse any word in the Explore tab and tap the bookmark icon to save it for quick reference here.
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {bookmarkedWords.map((w) => (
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
                    <p className="text-xs font-bengali text-[var(--text-muted)] truncate mt-0.5">
                      {w.meaning_bn}
                    </p>
                  </div>
                  <SpeakButton text={w.word} size="sm" />
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── Word Detail Modal ─── */}
      <WordDetailSheet
        word={selectedWord}
        isOpen={isDetailOpen}
        onClose={handleDetailClose}
      />
    </div>
  );
}
