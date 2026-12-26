import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight, Lightbulb } from 'lucide-react';
import { generateFourOptions, buildMaskedWordHint } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

const PROPER_NOUN_WORDS = new Set([
  'i', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday',
  'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august',
  'september', 'october', 'november', 'december', 'eid', 'ramadan', 'bangladesh',
  'dhaka', 'english', 'bengali', 'bangla', 'ok', 'tv', 'ai', 'gps', 'wi-fi', 'wifi',
]);

function formatClozeWordCase(rawWord = '', isSentenceStart = false) {
  const clean = String(rawWord || '').trim();
  if (!clean) return '';
  if (isSentenceStart) {
    return clean.charAt(0).toUpperCase() + clean.slice(1);
  }
  const lower = clean.toLowerCase();
  if (PROPER_NOUN_WORDS.has(lower)) {
    return clean;
  }
  // Keep acronyms (e.g. "AI", "TV", "GPS") uppercase mid-sentence
  if (/^[A-Z]{2,}$/.test(clean)) {
    return clean;
  }
  return lower.charAt(0) + clean.slice(1);
}

export function ContextClozeGame(props) {
  return <ContextClozeContent key={props.targetWord?.id || 'word'} {...props} />;
}

function ContextClozeContent({ targetWord, batchWords = [], streak = 0, onComplete }) {
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  const [selectedId, setSelectedId] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Cloze mode explicitly picks distractors from DIFFERENT units/categories/semantic groups
  // so multiple choices cannot plausibly fill the exact same blank.
  const options = useMemo(() => {
    return generateFourOptions(targetWord, batchWords, 'word', { mode: 'cloze' });
  }, [targetWord, batchWords]);

  // Replace target word in example_en with a cleanly spaced, properly capitalized blank
  const clozeParts = useMemo(() => {
    try {
      const rawWord = targetWord?.word || '';
      const cleanWord = rawWord.replace(/\s*\(.*?\)/g, '').trim();
      const sentence = targetWord?.example_en || `The ${cleanWord.toLowerCase() || 'word'} was observed carefully.`;

      if (cleanWord) {
        const escaped = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        let regex = new RegExp(`\\b${escaped}\\b`, 'i');
        let match = sentence.match(regex);

        if (!match) {
          regex = new RegExp(escaped, 'i');
          match = sentence.match(regex);
        }

        if (match && match.index !== undefined) {
          const matchedText = match[0];
          const rawPrefix = sentence.slice(0, match.index);
          const rawSuffix = sentence.slice(match.index + matchedText.length);
          const isSentenceStart = rawPrefix.trim().length === 0 || /[.!?]\s*$/.test(rawPrefix);
          const prefixTrimmed = rawPrefix.replace(/\s+$/, '');
          const hasLeadingSpaceBeforeBlank = prefixTrimmed.length > 0;
          // Strip extra spaces before punctuation (".", "?", "!", ",", ";", ":")
          const suffixClean = rawSuffix.replace(/^\s+([.,!?;:])/, '$1');
          const startsWithPunct = /^[.,!?;:]/.test(suffixClean);

          return {
            prefix: prefixTrimmed,
            suffix: suffixClean,
            matchedText,
            displayWord: formatClozeWordCase(matchedText, isSentenceStart),
            hasLeadingSpaceBeforeBlank,
            startsWithPunct,
            found: true,
          };
        }
      }

      return {
        prefix: 'I know this word:',
        suffix: '.',
        matchedText: cleanWord,
        displayWord: formatClozeWordCase(cleanWord, false),
        hasLeadingSpaceBeforeBlank: true,
        startsWithPunct: true,
        found: false,
      };
    } catch {
      return {
        prefix: 'I know this word:',
        suffix: '.',
        matchedText: targetWord?.word || '',
        displayWord: formatClozeWordCase(targetWord?.word || '', false),
        hasLeadingSpaceBeforeBlank: true,
        startsWithPunct: true,
        found: false,
      };
    }
  }, [targetWord]);

  const handleSelect = (opt) => {
    if (hasAnswered) return;
    setSelectedId(opt.id);
    setHasAnswered(true);

    sfxService.playTap();
    if (opt.isCorrect) {
      if (streak >= 1) {
        sfxService.playCombo(streak + 1);
      } else {
        sfxService.playCorrect();
      }
    } else {
      sfxService.playWrong();
    }

    if (storageService.getPreferencesSync().autoPlayAudio !== false) {
      if (targetWord?.example_en) {
        ttsService.speak(targetWord.example_en);
      } else if (targetWord?.word) {
        ttsService.speak(targetWord.word);
      }
    }
  };

  const handleContinue = () => {
    sfxService.playTap();
    const isCorrect = selectedId === targetWord?.id;
    onComplete(isCorrect);
  };

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full max-w-lg mx-auto flex flex-col justify-between min-h-[460px] p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md"
    >
      {/* Header */}
      <div>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC]">
            {showBengaliAssist ? 'Context Cloze • শূন্যস্থান পূরণ' : 'Context Cloze'}
          </span>
          {targetWord?.category && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)]">
              Topic: {targetWord.category}
            </span>
          )}
        </div>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          Select the correct word to complete the real-life sentence
        </p>

        {/* Cloze Sentence Box */}
        <div className="mt-5 mb-4 p-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] space-y-3">
          <p
            data-testid="cloze-sentence"
            className="text-sm lg:text-base font-medium text-[var(--text)] leading-relaxed"
          >
            <span>{clozeParts.prefix}</span>
            {clozeParts.hasLeadingSpaceBeforeBlank ? ' ' : ''}
            <span
              data-testid="cloze-blank-slot"
              className={`inline-block px-2 py-0.5 rounded-lg font-bold border align-baseline ${
                hasAnswered
                  ? selectedId === targetWord.id
                    ? 'bg-[#E8EEF6] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#B8C9DF] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22]'
                    : 'bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E]'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--primary-text)] min-w-[68px] text-center font-mono'
              }`}
            >
              {hasAnswered ? clozeParts.displayWord : '______'}
            </span>
            <span>{clozeParts.suffix}</span>
          </p>

          <div className="border-t border-[var(--border-light)] pt-2.5">
            {hasAnswered && showBengaliAssist && targetWord.example_bn ? (
              <p
                data-testid="cloze-bn-translation"
                className="text-xs font-bengali text-[var(--text-muted)]"
              >
                অনুবাদ: {targetWord.example_bn}
              </p>
            ) : !hasAnswered ? (
              <div className="space-y-1.5">
                <button
                  type="button"
                  data-testid="cloze-hint-btn"
                  onClick={() => {
                    sfxService.playTap();
                    setShowHint((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bengali font-semibold text-[var(--primary-text)] hover:underline cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                  <span>{showHint ? 'ইঙ্গিত লুকাও' : 'ইঙ্গিত দেখো (Hint)'}</span>
                </button>
                {showHint && (
                  <div
                    role="status"
                    data-testid="cloze-hint-clue"
                    className="px-3 py-2 rounded-xl bg-[var(--primary-subtle)] border border-[var(--border)] text-xs text-[var(--text)] space-y-0.5"
                  >
                    <p className="font-mono font-bold text-[var(--primary-text)] tracking-wide">
                      {buildMaskedWordHint(targetWord?.word)}
                    </p>
                    {targetWord?.category && (
                      <p className="text-[11px] font-bengali text-[var(--text-muted)]">
                        বিভাগ: {targetWord.category}
                      </p>
                    )}
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* 4 Options Grid */}
      <div className="grid grid-cols-2 gap-2.5 my-auto">
        {options.map((opt) => {
          let stateStyle = 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]';

          if (hasAnswered) {
            if (opt.isCorrect) {
              stateStyle = 'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] ring-2 ring-[#1B365D]/20 sepia:ring-[#B23F35]/20';
            } else if (opt.id === selectedId) {
              stateStyle = 'bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] ring-2 ring-[#8C2D2D]/20 sepia:ring-[#B23F35]/25';
            } else {
              stateStyle = 'text-[#8A857C] dark:text-[#8899A6] sepia:text-[#6E5D4B] bg-[#FAF8F5] dark:bg-[#151D28] sepia:bg-[#EAE0C8] border-[#EAE5DC] dark:border-[#243042] sepia:border-[#DDD1B5] opacity-75';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={hasAnswered}
              onClick={() => handleSelect(opt)}
              className={`p-3.5 lg:p-4 rounded-2xl border text-center flex items-center justify-center gap-1.5 transition-all touch-target cursor-pointer min-h-[64px] ${stateStyle}`}
            >
              <span className="font-bold text-sm lg:text-base">{opt.text}</span>
              {hasAnswered && opt.isCorrect && (
                <Check className="w-4 h-4 text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] shrink-0" />
              )}
              {hasAnswered && opt.id === selectedId && !opt.isCorrect && (
                <X className="w-4 h-4 text-[#8C2D2D] dark:text-[#F0A8A8] shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Continue Action */}
      <div className="pt-4 border-t border-[var(--border-light)] space-y-2.5">
        {hasAnswered && selectedId !== targetWord.id && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-xs font-bengali font-bold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] text-center"
          >
            ভুল উত্তর — সঠিক উত্তর: <span className="font-black">{targetWord.word}</span> ({targetWord.meaning_bn})
          </div>
        )}
        {hasAnswered ? (
          <button
            type="button"
            onClick={handleContinue}
            className={`w-full py-3.5 px-5 rounded-2xl text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer ${
              selectedId === targetWord.id ? 'bg-[var(--primary)] hover:bg-[var(--primary-light)]' : 'bg-[#8C2D2D] hover:bg-[#732424]'
            }`}
          >
            <span>{selectedId === targetWord.id ? 'Excellent! Continue' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <p className="text-center text-xs text-[var(--text-muted)] py-2">
            Select the word that fits in the blank
          </p>
        )}
      </div>
    </motion.div>
  );
}
