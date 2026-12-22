import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { generateFourOptions } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function ContextClozeGame({ targetWord, batchWords = [], streak = 0, onComplete }) {
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  const [selectedId, setSelectedId] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const options = useMemo(() => {
    return generateFourOptions(targetWord, batchWords, 'word');
  }, [targetWord, batchWords]);

  // Replace target word in example_en with a clean blank line
  const clozeParts = useMemo(() => {
    try {
      const rawWord = targetWord?.word || '';
      const cleanWord = rawWord.replace(/\s*\(.*?\)/g, '').trim();
      const sentence = targetWord?.example_en || `The ${cleanWord || 'word'} was observed carefully.`;

      if (cleanWord) {
        const escaped = cleanWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // First try whole word boundary match
        let regex = new RegExp(`\\b${escaped}\\b`, 'i');
        let match = sentence.match(regex);

        // If not matched (e.g. inflected forms or punctuated terms), try substring match
        if (!match) {
          regex = new RegExp(escaped, 'i');
          match = sentence.match(regex);
        }

        if (match) {
          const parts = sentence.split(regex);
          return {
            prefix: parts[0],
            suffix: parts.slice(1).join(''),
            found: true,
          };
        }
      }

      return {
        prefix: 'I know this word: ',
        suffix: '.',
        found: false,
      };
    } catch {
      return {
        prefix: 'I know this word: ',
        suffix: '.',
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
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full max-w-lg mx-auto flex flex-col justify-between min-h-[460px] p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md"
    >
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC]">
          {showBengaliAssist ? 'Context Cloze • শূন্যস্থান পূরণ' : 'Context Cloze'}
        </span>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          Select the correct word to complete the real-life sentence
        </p>

        {/* Cloze Sentence Box */}
        <div className="mt-5 mb-4 p-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] space-y-3">
          <p className="text-sm lg:text-base font-medium text-[var(--text)] leading-relaxed">
            <span>{clozeParts.prefix}</span>
            <span
              className={`inline-block px-2.5 py-0.5 mx-1 rounded-lg font-bold border ${
                hasAnswered
                  ? selectedId === targetWord.id
                    ? 'bg-[#E8EEF6] dark:bg-[#1E2B3D] border-[#B8C9DF] dark:border-[#384F6E] text-[#1B365D] dark:text-[#D6E4F5]'
                    : 'bg-[#FAF0F0] dark:bg-[#2E1B1B] border-[#E3BCBC] dark:border-[#5C3131] text-[#8C2D2D] dark:text-[#F0A8A8]'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--primary-text)] min-w-[70px] text-center font-mono'
              }`}
            >
              {hasAnswered ? targetWord.word : '______'}
            </span>
            <span>{clozeParts.suffix}</span>
          </p>

          {showBengaliAssist && targetWord.example_bn && (
            <div className="border-t border-[var(--border-light)] pt-2.5">
              {hasAnswered ? (
                <p
                  data-testid="cloze-bn-translation"
                  className="text-xs font-bengali text-[var(--text-muted)]"
                >
                  অনুবাদ: {targetWord.example_bn}
                </p>
              ) : (
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      sfxService.playTap();
                      setShowHint((prev) => !prev);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bengali font-semibold text-[var(--primary-text)] hover:underline cursor-pointer"
                  >
                    {showHint ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>বাংলা ইঙ্গিত লুকাও</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>বাংলা ইঙ্গিত দেখো</span>
                      </>
                    )}
                  </button>
                  {showHint && (
                    <p
                      data-testid="cloze-bn-translation"
                      className="text-xs font-bengali text-[var(--text-muted)]"
                    >
                      অনুবাদ: {targetWord.example_bn}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4 Options Grid */}
      <div className="grid grid-cols-2 gap-2.5 my-auto">
        {options.map((opt) => {
          let stateStyle = 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]';

          if (hasAnswered) {
            if (opt.isCorrect) {
              stateStyle = 'bg-[#EDF1F7] dark:bg-[#1E2B3D] border-[#C4D2E4] dark:border-[#384F6E] text-[#1B365D] dark:text-[#D6E4F5] ring-2 ring-[#1B365D]/20';
            } else if (opt.id === selectedId) {
              stateStyle = 'bg-[#FAF0F0] dark:bg-[#2E1B1B] border-[#E3BCBC] dark:border-[#5C3131] text-[#8C2D2D] dark:text-[#F0A8A8] ring-2 ring-[#8C2D2D]/20';
            } else {
              stateStyle = 'text-[#8A857C] dark:text-[#8899A6] bg-[#FAF8F5] dark:bg-[#151D28] border-[#EAE5DC] dark:border-[#243042] opacity-75';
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
                <Check className="w-4 h-4 text-[#1B365D] dark:text-[#9CB3CC] shrink-0" />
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
            className="p-3 rounded-xl bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] text-xs font-bengali font-bold text-[#8C2D2D] dark:text-[#F0A8A8] text-center"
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
