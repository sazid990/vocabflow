import React, { useState } from 'react';
import { Volume2, Lightbulb, Eye, EyeOff, BookOpen } from 'lucide-react';
import { highlightTargetWords } from '../../services/storyService';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';

/**
 * Shared inline target-word highlighter with punctuation-aware padding so adjacent
 * punctuation (e.g. "earth.", "cow,", "sea!") never shows a stray gap before the mark.
 */
export function InlineHighlightedSegments({
  sentence,
  targetWords,
  wordMap,
  onWordTap,
  stopPropagation = false,
}) {
  const segments = highlightTargetWords(sentence, targetWords);

  return segments.map((seg, idx) => {
    if (!seg.isHighlight) {
      return <span key={idx}>{seg.text}</span>;
    }

    const prevText = segments[idx - 1]?.text || '';
    const nextText = segments[idx + 1]?.text || '';
    const prevTight = /[('"‘“]$/.test(prevText);
    const nextTight = /^[.,!?;:)'"’”-]/.test(nextText);
    const paddingClass = `${prevTight ? 'pl-[1px]' : 'pl-1'} ${
      nextTight ? 'pr-[1px]' : 'pr-1'
    }`;
    const wordData = wordMap?.[seg.text.toLowerCase()];

    return (
      <button
        key={idx}
        type="button"
        onClick={(e) => {
          if (stopPropagation) e.stopPropagation();
          onWordTap?.(seg.text, wordData);
        }}
        className={`inline py-0.5 rounded-md font-semibold bg-[var(--highlight-bg)] text-[var(--highlight-text)] border-b-2 border-[var(--highlight-border)] hover:bg-[var(--highlight-bg-hover)] hover:text-white sepia:hover:text-[#3B2F22] active:scale-[0.98] transition-colors cursor-pointer ${paddingClass}`}
      >
        {seg.text}
      </button>
    );
  });
}

/**
 * Easy-tip callout reused in both Micro-Batch Grammar Note and Capstone Grammar Recap.
 */
function EasyTipCallout({ tip }) {
  if (!tip) return null;
  return (
    <div className="bg-[var(--primary-subtle)] border border-[var(--border)] rounded-xl p-3.5 md:p-4 space-y-1">
      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--primary-text)] font-bengali">
        <Lightbulb className="w-3.5 h-3.5 shrink-0" />
        <span>মনে রাখার সহজ টিপস</span>
      </div>
      <p className="text-sm md:text-[15.5px] text-[var(--text)] font-bengali leading-[1.85] [word-spacing:0.06em] selectable">
        {tip}
      </p>
    </div>
  );
}

/**
 * MicroGrammarCard — Shown beneath Batch 1–4 story lines.
 * Displays Class-2-clear Bengali explanation, bilingual audio examples (2 columns on desktop), and an easy tip.
 */
export function MicroGrammarCard({ grammarNote }) {
  if (!grammarNote) return null;

  const examples = Array.isArray(grammarNote.examples) ? grammarNote.examples : [];

  const handleSpeakExample = (text) => {
    sfxService.playTap();
    ttsService.speak(text);
  };

  return (
    <section
      aria-label="সহজ গ্রামার ও ব্যবহার"
      className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 sm:p-5 md:p-6 shadow-[var(--card-shadow)] space-y-3.5"
    >
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0 mt-0.5">
          <BookOpen className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary-text)] font-bengali">
            সহজ গ্রামার ও ব্যবহার
          </div>
          <h3 className="text-base md:text-lg font-bold text-[var(--text)] font-bengali leading-snug">
            {grammarNote.rule_title_bn}
          </h3>
        </div>
      </div>

      {grammarNote.explanation_bn && (
        <p className="text-sm md:text-[15.5px] text-[var(--text)] font-bengali leading-[1.9] [word-spacing:0.06em] selectable">
          {grammarNote.explanation_bn}
        </p>
      )}

      {examples.length > 0 && (
        <div
          data-testid="micro-grammar-examples-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-3.5"
        >
          {examples.map((ex, idx) => (
            <div
              key={idx}
              className="bg-[var(--bg)] border border-[var(--border-light)] rounded-xl p-3 flex items-start justify-between gap-2.5 min-w-0"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-sm md:text-[15px] font-semibold text-[var(--primary-text)] leading-snug selectable break-words">
                  {ex.en}
                </p>
                <p className="text-xs md:text-[13.5px] text-[var(--text-muted)] font-bengali leading-relaxed selectable">
                  {ex.bn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleSpeakExample(ex.en)}
                aria-label={`Listen to example: ${ex.en}`}
                className="w-8 h-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)] hover:bg-[var(--surface-hover)] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      <EasyTipCallout tip={grammarNote.easy_tip_bn} />
    </section>
  );
}

/**
 * UnitGrammarRecapCard — Grammar summary shown underneath Capstone continuous paragraphs.
 * Uses a 2x2 grid on desktop (md:grid-cols-2) and single column on mobile.
 */
export function UnitGrammarRecapCard({ recap }) {
  if (!recap) return null;

  const rules = Array.isArray(recap.rules_used) ? recap.rules_used : [];

  const handleSpeakRule = (text) => {
    sfxService.playTap();
    ttsService.speak(text);
  };

  return (
    <section
      aria-label="এই গল্পে যে গ্রামার ব্যবহার হয়েছে"
      className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 sm:p-5 md:p-6 shadow-[var(--card-shadow)] space-y-3.5"
    >
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0 mt-0.5">
          <BookOpen className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <h3 className="text-sm sm:text-base md:text-lg font-bold text-[var(--primary-text)] font-bengali leading-snug">
            এই গল্পে যে গ্রামার ব্যবহার হয়েছে
          </h3>
          {recap.summary_bn && (
            <p className="text-sm md:text-[15.5px] text-[var(--text)] font-bengali leading-[1.85] [word-spacing:0.06em] selectable">
              {recap.summary_bn}
            </p>
          )}
        </div>
      </div>

      {rules.length > 0 && (
        <ul
          data-testid="grammar-recap-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-3.5"
        >
          {rules.map((rule, idx) => (
            <li
              key={idx}
              className="bg-[var(--bg)] border border-[var(--border-light)] rounded-xl p-3.5 flex items-start justify-between gap-2.5 min-w-0"
            >
              <div className="min-w-0 space-y-1">
                <div className="text-xs md:text-[13px] font-bold text-[var(--text)] font-bengali">
                  • {rule.rule_bn}
                </div>
                <div className="text-sm md:text-[15px] font-semibold text-[var(--primary-text)] selectable break-words">
                  {rule.en}
                </div>
                <div className="text-xs md:text-[13.5px] text-[var(--text-muted)] font-bengali leading-relaxed selectable">
                  {rule.bn}
                </div>
              </div>
              {rule.en && (
                <button
                  type="button"
                  onClick={() => handleSpeakRule(rule.en)}
                  aria-label={`Listen to example: ${rule.en}`}
                  className="w-8 h-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)] hover:bg-[var(--surface-hover)] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <EasyTipCallout tip={recap.easy_tip_bn} />
    </section>
  );
}

/**
 * CapstoneParagraphReader — Unified continuous narrative paragraph reader for Full-Unit Capstones.
 * Stacks full-width English Story on top, continuous Bengali Translation underneath,
 * and Unit Grammar Recap below.
 */
export function CapstoneParagraphReader({
  story,
  wordMap,
  activeLineIndex,
  isNarrating,
  showBengaliAssist,
  onWordTap,
  audioControls = null,
}) {
  const [localBengaliOverride, setLocalBengaliOverride] = useState(null);
  const showBengali =
    localBengaliOverride !== null ? localBengaliOverride : Boolean(showBengaliAssist);

  const lines = Array.isArray(story?.story_lines) ? story.story_lines : [];
  const targetWords = Array.isArray(story?.target_words) ? story.target_words : [];

  const handleSpeakSentence = (sentence) => {
    if (!sentence) return;
    sfxService.playTap();
    ttsService.speak(sentence, { userInitiated: true });
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* 1. Unified Flowing English Story Paragraph */}
      <section
        aria-label="English Story"
        data-testid="capstone-english-card"
        className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 sm:p-5 md:p-7 shadow-[var(--card-shadow)] space-y-3.5"
      >
        <div className="flex items-center justify-between gap-2.5 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary-text)]">
              English Story
            </span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[var(--primary-subtle)] text-[var(--primary-text)]">
              {targetWords.length} {targetWords.length === 1 ? 'Word' : 'Words'}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {audioControls}
            <button
              type="button"
              data-testid="capstone-listen-btn"
              onClick={() => handleSpeakSentence(lines.map((l) => l.en).join(' '))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--primary-text)] hover:underline cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Listen</span>
            </button>
          </div>
        </div>

        <p
          data-testid="capstone-english-paragraph"
          className="text-[17px] md:text-[18px] leading-[2.15] [word-spacing:0.12em] text-[var(--text)] selectable"
        >
          {lines.map((line, i) => {
            const isActive = isNarrating && activeLineIndex === i;

            return (
              <React.Fragment key={i}>
                <span
                  role="button"
                  tabIndex={0}
                  onClick={() => handleSpeakSentence(line.en)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSpeakSentence(line.en);
                    }
                  }}
                  title="Tap sentence to hear pronunciation"
                  className={`inline cursor-pointer rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-[var(--primary-subtle)] px-1 py-0.5 ring-1 ring-[var(--border)]'
                      : 'hover:bg-[var(--surface-hover)]/70'
                  }`}
                >
                  <InlineHighlightedSegments
                    sentence={line.en}
                    targetWords={targetWords}
                    wordMap={wordMap}
                    onWordTap={onWordTap}
                    stopPropagation
                  />
                </span>
                {i < lines.length - 1 ? ' ' : ''}
              </React.Fragment>
            );
          })}
        </p>

        <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-light)]">
          Tip: Tap any highlighted word for Bengali meaning, or tap any part of the story to listen.
        </p>
      </section>

      {/* 2. Continuous Fluent Bengali Translation Paragraph */}
      <section
        aria-label="সম্পূর্ণ বাংলা অর্থ"
        data-testid="capstone-bengali-card"
        className="w-full bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 sm:p-5 md:p-7 shadow-[var(--card-shadow)] space-y-3"
      >
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h3 className="text-sm md:text-base font-bold text-[var(--primary-text)] font-bengali">
            সম্পূর্ণ বাংলা অর্থ
          </h3>
          <button
            type="button"
            aria-expanded={showBengali}
            onClick={() => {
              sfxService.playTap();
              setLocalBengaliOverride(!showBengali);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold font-bengali bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
          >
            {showBengali ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-[var(--primary-text)]" />
                <span>বাংলা অর্থ লুকান</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-[var(--primary-text)]" />
                <span>বাংলা অর্থ দেখুন</span>
              </>
            )}
          </button>
        </div>

        {showBengali && (
          <p
            data-testid="capstone-bengali-paragraph"
            className="text-[15.5px] md:text-[17px] text-[var(--text)] font-bengali leading-[2.0] [word-spacing:0.08em] selectable"
          >
            {lines.map((line, i) => {
              const isActive = isNarrating && activeLineIndex === i;
              return (
                <React.Fragment key={i}>
                  <span
                    className={
                      isActive
                        ? 'bg-[var(--primary-subtle)] rounded px-1 py-0.5 transition-colors'
                        : ''
                    }
                  >
                    {line.bn}
                  </span>
                  {i < lines.length - 1 ? ' ' : ''}
                </React.Fragment>
              );
            })}
          </p>
        )}
      </section>

      {/* 3. Unit Grammar Recap & Tips */}
      <UnitGrammarRecapCard recap={story?.unitGrammarRecap} />
    </div>
  );
}
