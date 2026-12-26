import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Volume2, Square, Check, X, ArrowRight, RotateCcw, AlertCircle, Eye, EyeOff, SkipForward } from 'lucide-react';
import { generateFourOptions } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { useTTS } from '../../hooks/useTTS';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function ListeningChoiceGame(props) {
  return <ListeningChoiceContent key={props.targetWord?.id || 'word'} {...props} />;
}

function ListeningChoiceContent({ targetWord, batchWords = [], streak = 0, onComplete }) {
  const [selectedId, setSelectedId] = useState(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showFallbackHint, setShowFallbackHint] = useState(false);
  const [usedTextFallback, setUsedTextFallback] = useState(false);
  const [latchedAudioError, setLatchedAudioError] = useState(() =>
    typeof window !== 'undefined' && !window.speechSynthesis
  );
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  const { isPlaying, activeAudioId, audioError, errorAudioId, toggleSpeak } = useTTS();
  const audioId = `listening_${targetWord?.id || 'word'}`;
  const isThisPlaying = isPlaying && activeAudioId === audioId;
  const hasThisError = Boolean(audioError) && errorAudioId === audioId;
  const hadAudioError = latchedAudioError || hasThisError;

  // Subscribe to external TTS state changes so fallback & Skip remain accessible after toast auto-clears
  useEffect(() => {
    const unsubscribe = ttsService.subscribe((snap) => {
      if (snap?.audioError && snap?.errorAudioId === audioId) {
        setLatchedAudioError(true);
      }
    });
    return () => {
      unsubscribe();
      ttsService.stop();
    };
  }, [audioId]);

  // 4 Options: English words (Bangla meaning hidden until after answering or fallback revealed)
  const options = useMemo(() => {
    return generateFourOptions(targetWord, batchWords, 'word');
  }, [targetWord, batchWords]);

  // Auto-play audio on presentation (respects autoPlayAudio)
  useEffect(() => {
    if (targetWord?.word && storageService.getPreferencesSync().autoPlayAudio !== false) {
      const timer = setTimeout(() => {
        ttsService.speak(targetWord.word, { audioId });
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [targetWord?.id, targetWord?.word, audioId]);

  const handleReplay = () => {
    toggleSpeak(targetWord.word, audioId, { userInitiated: true });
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

  const handleSkipQuestion = () => {
    sfxService.playTap();
    ttsService.stop();
    onComplete(false, { skipped: true });
  };

  // Fair fallback prompt: options are English words, so reveal Bengali meaning without giving away the answer word
  const fallbackTextLabel = targetWord?.meaning_bn
    ? `বাংলা অর্থ: ${targetWord.meaning_bn}`
    : targetWord?.example_bn
    ? `ইঙ্গিত: ${targetWord.example_bn}`
    : `ইঙ্গিত: ${String(targetWord?.word || '').slice(0, 2)}…`;

  return (
    <motion.div
      initial={false}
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
            aria-label={isThisPlaying ? 'Stop audio' : 'Replay audio'}
            aria-pressed={isThisPlaying}
            data-playing={isThisPlaying ? 'true' : 'false'}
            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-md hover:scale-105 active:scale-95 transition-all touch-target cursor-pointer ${
              isThisPlaying
                ? 'bg-[var(--secondary)] text-white ring-4 ring-[var(--secondary-subtle)]'
                : 'bg-[var(--primary)] text-white dark:ring-4 dark:ring-[#255BB5]/25'
            }`}
            title={isThisPlaying ? 'Tap to stop audio' : 'Tap to replay audio'}
          >
            {isThisPlaying ? (
              <Square className="w-7 h-7 fill-current text-white" />
            ) : (
              <Volume2 className="w-8 h-8 text-white" />
            )}
          </button>
          <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--primary-text)]">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isThisPlaying ? 'Playing… Tap to stop' : 'Tap to replay audio'}</span>
          </div>
          {hasThisError && (
            <p
              role="alert"
              data-testid="listening-audio-error"
              className="inline-flex items-center gap-1.5 text-[11px] font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] px-3 py-1.5 rounded-xl"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{audioError}</span>
            </p>
          )}

          {/* Audio Fallback Helper (Unblocks users when audio fails or cannot be heard) */}
          {!hasAnswered && (
            <div className="pt-1 space-y-2">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  data-testid="listening-show-fallback-btn"
                  onClick={() => {
                    sfxService.playTap();
                    setUsedTextFallback(true);
                    setShowFallbackHint((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)]/50 text-[11px] font-bengali font-semibold text-[var(--primary-text)] transition-colors cursor-pointer"
                >
                  {showFallbackHint ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5 shrink-0" />
                      <span>ইঙ্গিত লুকান</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {hadAudioError ? 'অডিও কাজ করছে না? অর্থ দেখুন' : 'অডিও শুনতে সমস্যা? অর্থ দেখুন'}
                      </span>
                    </>
                  )}
                </button>

                {(hadAudioError || showFallbackHint) && (
                  <button
                    type="button"
                    data-testid="listening-skip-btn"
                    onClick={handleSkipQuestion}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)]/50 text-[11px] font-bengali font-semibold text-[var(--text-muted)] hover:text-[var(--text)] transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5 shrink-0" />
                    <span>স্কিপ করুন</span>
                  </button>
                )}
              </div>

              {showFallbackHint && (
                <div
                  role="status"
                  data-testid="listening-fallback-hint"
                  className="max-w-xs mx-auto px-3.5 py-2 rounded-xl bg-[var(--primary-subtle)] border border-[var(--border)] text-xs font-bengali font-bold text-[var(--primary-text)]"
                >
                  {fallbackTextLabel}
                </div>
              )}
            </div>
          )}

          {hasAnswered && (
            <motion.div
              initial={false}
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
              className={`p-3.5 lg:p-4 rounded-2xl border text-center flex flex-col items-center justify-center gap-1 transition-all touch-target cursor-pointer min-h-[76px] ${stateStyle}`}
            >
              <span className="font-bold text-sm lg:text-base">{opt.word.word}</span>
              {hasAnswered && showBengaliAssist && (
                <span className="text-xs font-bengali text-[var(--text-muted)] truncate max-w-full">
                  {opt.word.meaning_bn}
                </span>
              )}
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
            <span>
              {selectedId === targetWord.id
                ? usedTextFallback || hadAudioError
                  ? 'সঠিক উত্তর! • Continue'
                  : 'Great Ear! Continue'
                : 'Continue'}
            </span>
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
