import React, { useState, useEffect } from 'react';
import { Bookmark, BookmarkCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { BottomSheet } from '../common/BottomSheet';
import { CEFRBadge } from '../common/CEFRBadge';
import { SpeakButton } from '../common/SpeakButton';
import { SpeechSpeedControl } from '../common/SpeechSpeedControl';
import { getDisplaySyllables } from '../../utils/gameUtils';
import { storageService } from '../../services/storageService';
import { sfxService } from '../../services/sfxService';
import { useSpeechSettings } from '../../hooks/useSpeechSettings';

export function WordDetailSheet({ word, isOpen, onClose, isWeak: isWeakProp, onWeakCleared, onBookmarkToggled }) {
  const { speech, setRate } = useSpeechSettings();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isWeakLocal, setIsWeakLocal] = useState(false);
  const [isClearingWeak, setIsClearingWeak] = useState(false);

  useEffect(() => {
    let active = true;
    if (word && isOpen) {
      storageService.isBookmarked(word.id).then((res) => {
        if (active) setIsBookmarked(res);
      });
      if (isWeakProp === undefined) {
        storageService.getWeakWordIds().then((ids) => {
          if (active) setIsWeakLocal(Array.isArray(ids) && ids.includes(word.id));
        });
      }
    }
    return () => {
      active = false;
    };
  }, [word, isOpen, isWeakProp]);

  const isWeak = isWeakProp !== undefined ? Boolean(isWeakProp) : isWeakLocal;

  if (!word) return null;

  const handleToggleBookmark = async () => {
    sfxService.playTap();
    const nextState = await storageService.toggleBookmark(word.id);
    setIsBookmarked(nextState);
    if (typeof onBookmarkToggled === 'function') {
      onBookmarkToggled(word.id, nextState);
    }
  };

  const handleMarkWeakDone = async () => {
    if (isClearingWeak) return;
    setIsClearingWeak(true);
    try {
      await storageService.removeWeakWord(word.id);
      setIsWeakLocal(false);
      sfxService.playCorrect();
      if (typeof onWeakCleared === 'function') {
        onWeakCleared(word.id);
      }
    } finally {
      setIsClearingWeak(false);
    }
  };

  const syllablesDisplay = getDisplaySyllables(word);

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Word Details">
      <div className="space-y-6">
        {/* Top Header: Word, Syllables, Badges, TTS */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-[var(--text)] tracking-tight">
              {word.word}
            </h2>
            <p className="text-sm font-mono font-semibold text-[var(--text)]/80 tracking-wider">
              {syllablesDisplay || word.word}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <CEFRBadge level={word.level} fullLabel />
              {word.category && (
                <span className="text-xs px-2.5 py-0.5 rounded-lg bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] font-medium">
                  {word.category}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`p-2.5 rounded-full border transition-all duration-200 touch-target ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-600 dark:text-amber-400'
                  : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark word'}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-5 h-5 fill-current" />
              ) : (
                <Bookmark className="w-5 h-5" />
              )}
            </button>
            <div data-testid="detail-word-speak">
              <SpeakButton text={word.word} audioId={`detail_word_${word.id}`} size="lg" showErrorInline={true} />
            </div>
          </div>
        </div>

        {/* Weak Word Manual Clear Action */}
        {isWeak && (
          <button
            type="button"
            disabled={isClearingWeak}
            data-testid="detail-mark-weak-done-btn"
            onClick={handleMarkWeakDone}
            className="w-full py-3 px-4 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white sepia:text-[#FFFDF7] text-xs sm:text-sm font-bold font-bengali flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.99] touch-target cursor-pointer disabled:opacity-60"
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{isClearingWeak ? 'আপডেট হচ্ছে...' : '✓ শেখা শেষ • দুর্বল থেকে সরান'}</span>
          </button>
        )}

        {/* Inline Speech Speed Control (shared globally across the app) */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)]">
          <div className="min-w-0">
            <span className="text-xs font-bold text-[var(--text)] block leading-tight">
              Audio Speed
            </span>
            <span className="text-[10px] font-bengali text-[var(--text-muted)] leading-tight">
              উচ্চারণের গতি
            </span>
          </div>
          <SpeechSpeedControl
            rate={speech.rate}
            onChange={setRate}
            testIdPrefix="detail-speed"
          />
        </div>

        {/* Bengali Meaning Banner */}
        <div className="p-4 rounded-2xl bg-[var(--primary-subtle)] border border-[var(--primary)]/10">
          <p className="text-xs font-semibold text-[var(--primary-text)] uppercase tracking-wider mb-1">
            বাংলা অর্থ (Bengali Meaning)
          </p>
          <p className="text-2xl font-bold font-bengali text-[var(--text)]">
            {word.meaning_bn}
          </p>
        </div>

        {/* Real-Life Context Sentences */}
        {(word.example_en || word.example_bn) && (
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--secondary)] uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>বাস্তব উদাহরণ (Real-Life Example)</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] space-y-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-base font-medium text-[var(--text)] selectable leading-relaxed">
                  "{word.example_en}"
                </p>
                <div data-testid="detail-example-speak" className="shrink-0">
                  <SpeakButton text={word.example_en} audioId={`detail_example_${word.id}`} size="sm" />
                </div>
              </div>

              {word.example_bn && (
                <p className="text-sm font-bengali text-[var(--text-muted)] border-t border-[var(--border-light)] pt-2 leading-relaxed">
                  {word.example_bn}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </BottomSheet>
  );
}
