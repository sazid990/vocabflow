import React, { useState, useEffect } from 'react';
import { Bookmark, BookmarkCheck, Sparkles } from 'lucide-react';
import { BottomSheet } from '../common/BottomSheet';
import { CEFRBadge } from '../common/CEFRBadge';
import { SpeakButton } from '../common/SpeakButton';
import { isTrueMultiSyllableWord } from '../../utils/gameUtils';
import { storageService } from '../../services/storageService';
import { sfxService } from '../../services/sfxService';

export function WordDetailSheet({ word, isOpen, onClose }) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    if (word && isOpen) {
      storageService.isBookmarked(word.id).then(setIsBookmarked);
    }
  }, [word, isOpen]);

  if (!word) return null;

  const handleToggleBookmark = async () => {
    sfxService.playTap();
    const nextState = await storageService.toggleBookmark(word.id);
    setIsBookmarked(nextState);
  };

  const syllablesDisplay = isTrueMultiSyllableWord(word)
    ? word.syllables.join(' • ')
    : '';

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Word Details">
      <div className="space-y-6">
        {/* Top Header: Word, Syllables, Badges, TTS */}
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-3xl font-extrabold text-[var(--text)] tracking-tight">
              {word.word}
            </h2>
            <p className="text-sm font-mono text-[var(--text-muted)] tracking-wider">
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
            <SpeakButton text={word.word} audioId={`detail_word_${word.id}`} size="lg" showErrorInline={true} />
          </div>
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
                <SpeakButton text={word.example_en} size="sm" />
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
