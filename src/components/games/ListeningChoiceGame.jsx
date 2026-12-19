import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Check, X, ArrowRight, RotateCcw } from 'lucide-react';
import { generateFourOptions } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function ListeningChoiceGame({ targetWord, batchWords = [], streak = 0, onComplete }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;

  // 4 Options: English words + Bengali meanings
  const options = useMemo(() => {
    return generateFourOptions(targetWord, batchWords, 'word');
  }, [targetWord, batchWords]);

  // Auto-play audio on presentation (respects autoPlayAudio)
  useEffect(() => {
    if (targetWord?.word && storageService.getPreferencesSync().autoPlayAudio !== false) {
      const timer = setTimeout(() => {
        ttsService.speak(targetWord.word);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [targetWord?.id, targetWord?.word]);

  const handleReplay = () => {
    ttsService.speak(targetWord.word);
  };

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
  };

  const handleContinue = () => {
    sfxService.playTap();
    const isCorrect = selectedId === targetWord.id;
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
          {showBengaliAssist ? 'Listening Choice • অডিও অনুধাবন' : 'Listening Choice'}
        </span>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          Listen to the native pronunciation and pick the matching word
        </p>

        {/* Audio Replay Hero */}
        <div className="my-6 p-6 rounded-3xl bg-gradient-to-b from-[var(--surface-hover)] to-[var(--bg)] border border-[var(--border-light)] text-center space-y-3">
          <button
            type="button"
            onClick={handleReplay}
            className="w-16 h-16 rounded-full bg-[var(--primary)] text-white flex items-center justify-center mx-auto shadow-md hover:scale-105 active:scale-95 transition-all touch-target cursor-pointer dark:ring-4 dark:ring-[#255BB5]/25"
            title="Tap to listen again"
          >
            <Volume2 className="w-8 h-8 text-white animate-pulse" />
          </button>
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--primary-text)]">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Tap to replay audio</span>
          </div>

          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="pt-2 text-center"
            >
              <h3 className="text-xl font-black text-[var(--text)]">{targetWord.word}</h3>
              {showBengaliAssist && (
                <p className="text-xs font-bengali text-[var(--text-muted)] mt-0.5">
                  {targetWord.meaning_bn}
                </p>
              )}
            </motion.div>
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
              className={`p-3.5 lg:p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all touch-target cursor-pointer min-h-[76px] ${stateStyle}`}
            >
              <span className="font-bold text-sm lg:text-base">{opt.word.word}</span>
              {showBengaliAssist && (
                <span className="text-xs font-bengali text-[var(--text-muted)] truncate max-w-full">
                  {opt.word.meaning_bn}
                </span>
              )}
              {hasAnswered && opt.isCorrect && (
                <Check className="w-4 h-4 text-[#1B365D] dark:text-[#9CB3CC] mt-0.5" />
              )}
              {hasAnswered && opt.id === selectedId && !opt.isCorrect && (
                <X className="w-4 h-4 text-[#8C2D2D] dark:text-[#F0A8A8] mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Continue Action */}
      <div className="pt-4 border-t border-[var(--border-light)]">
        {hasAnswered ? (
          <button
            type="button"
            onClick={handleContinue}
            className={`w-full py-3.5 px-5 rounded-2xl text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer ${
              selectedId === targetWord.id ? 'bg-[var(--primary)] hover:bg-[var(--primary-light)]' : 'bg-[#8C2D2D] hover:bg-[#732424]'
            }`}
          >
            <span>{selectedId === targetWord.id ? 'Great Ear! Continue' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <p className="text-center text-xs text-[var(--text-muted)] py-2">
            Select the word spoken above
          </p>
        )}
      </div>
    </motion.div>
  );
}
