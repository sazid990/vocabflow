import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight, Volume2 } from 'lucide-react';
import { generateFourOptions } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function ReverseRecallGame({ targetWord, batchWords = [], streak = 0, onComplete }) {
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  const [selectedId, setSelectedId] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const options = useMemo(() => {
    return generateFourOptions(targetWord, batchWords, 'word');
  }, [targetWord, batchWords]);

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

    // Speak the tapped English word when Auto-Play Audio is enabled
    if (storageService.getPreferencesSync().autoPlayAudio !== false) {
      ttsService.speak(opt.word.word);
    }
  };

  const handleContinue = () => {
    sfxService.playTap();
    const isCorrect = selectedId === targetWord.id;
    onComplete(isCorrect);
  };

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full max-w-lg mx-auto flex flex-col justify-between min-h-[460px] p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md"
    >
      {/* Header & Prompt */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC]">
          {showBengaliAssist ? 'Reverse Recall • বাংলা দেখে ইংরেজি' : 'Reverse Recall'}
        </span>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          What is the spoken English word for this Bengali meaning?
        </p>

        {/* Bengali Meaning Hero */}
        <div className="mt-6 mb-4 p-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center space-y-1.5">
          <h2 className="text-2xl lg:text-3xl font-black font-bengali text-[var(--text)]">
            {targetWord.meaning_bn}
          </h2>
          {showBengaliAssist && targetWord.example_bn && (
            <p className="text-xs font-bengali text-[var(--text-muted)] max-w-sm mx-auto">
              উদাহরণ: "{targetWord.example_bn}"
            </p>
          )}
        </div>
      </div>

      {/* 4 English Options */}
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
              className={`p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all touch-target cursor-pointer min-h-[72px] ${stateStyle}`}
            >
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base lg:text-lg">{opt.text}</span>
                <Volume2 className="w-3.5 h-3.5 text-[var(--text-muted)] opacity-60" />
              </div>
              {hasAnswered && opt.isCorrect && (
                <Check className="w-4 h-4 text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] mt-0.5" />
              )}
              {hasAnswered && opt.id === selectedId && !opt.isCorrect && (
                <X className="w-4 h-4 text-[#8C2D2D] dark:text-[#F0A8A8] mt-0.5" />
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
            <span>{selectedId === targetWord.id ? 'Spot On! Continue' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <p className="text-center text-xs text-[var(--text-muted)] py-2">
            Tap the English word above
          </p>
        )}
      </div>
    </motion.div>
  );
}
