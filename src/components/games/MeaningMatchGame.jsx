import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ArrowRight } from 'lucide-react';
import { generateFourOptions } from '../../utils/gameUtils';
import { SpeakButton } from '../common/SpeakButton';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function MeaningMatchGame({ targetWord, batchWords = [], streak = 0, onComplete }) {
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  const [selectedId, setSelectedId] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const options = useMemo(() => {
    return generateFourOptions(targetWord, batchWords, 'meaning_bn');
  }, [targetWord, batchWords]);

  const handleSelect = (option) => {
    if (hasAnswered) return;
    setSelectedId(option.id);
    setHasAnswered(true);

    sfxService.playTap();
    // Play quick feedback audio
    if (option.isCorrect) {
      if (streak >= 1) {
        sfxService.playCombo(streak + 1);
      } else {
        sfxService.playCorrect();
      }
      if (storageService.getPreferencesSync().autoPlayAudio !== false) {
        ttsService.speak(targetWord.word);
      }
    } else {
      sfxService.playWrong();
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
          {showBengaliAssist ? 'Meaning Match • অর্থ নির্ণয়' : 'Meaning Match'}
        </span>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          Choose the correct Bengali meaning for this English word
        </p>

        {/* Target English Word */}
        <div className="mt-6 mb-4 p-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center flex items-center justify-center gap-3">
          <h2 className="text-2xl lg:text-3xl font-black text-[var(--text)] tracking-tight">
            {targetWord.word}
          </h2>
          <SpeakButton
            text={targetWord.word}
            audioId={`mm_${targetWord.id}`}
            size="sm"
          />
        </div>
      </div>

      {/* 4 Bengali Options */}
      <div className="grid grid-cols-1 gap-2.5 my-auto">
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
              className={`p-3.5 lg:p-4 rounded-2xl border text-left font-bengali font-bold text-sm lg:text-base flex items-center justify-between transition-all touch-target cursor-pointer ${stateStyle}`}
            >
              <span>{opt.text}</span>
              {hasAnswered && opt.isCorrect && (
                <Check className="w-5 h-5 text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] shrink-0" />
              )}
              {hasAnswered && opt.id === selectedId && !opt.isCorrect && (
                <X className="w-5 h-5 text-[#8C2D2D] dark:text-[#F0A8A8] shrink-0" />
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
            ভুল উত্তর — সঠিক উত্তর: <span className="font-black">{targetWord.meaning_bn}</span> ({targetWord.word})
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
            <span>{selectedId === targetWord.id ? 'Awesome! Continue' : 'Got it, Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <p className="text-center text-xs text-[var(--text-muted)] py-2">
            Tap the card that matches the word
          </p>
        )}
      </div>
    </motion.div>
  );
}
