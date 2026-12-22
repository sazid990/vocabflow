import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';
import { CEFRBadge } from '../common/CEFRBadge';
import { SpeakButton } from '../common/SpeakButton';
import { isTrueMultiSyllableWord } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function WordPreviewCard({ word, index, total, onNext, onPrev }) {
  const prefs = storageService.getPreferencesSync();
  const showBengaliAssist = prefs.bengaliAssist !== false;
  const [speech, setSpeech] = useState(() => ({
    accent: ttsService.getSettings().accent || 'en-US',
    rate: ttsService.getSettings().rate || 0.85,
    voiceGender: ttsService.getSettings().voiceGender || 'female',
  }));

  useEffect(() => {
    let active = true;
    storageService.getSpeechSettings().then((saved) => {
      if (active && saved) {
        setSpeech((prev) => ({ ...prev, ...saved }));
      }
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleQuickSpeech = async (updates) => {
    sfxService.playTap();
    setSpeech((prev) => ({ ...prev, ...updates }));
    ttsService.setSettings(updates);
    await storageService.updateSpeechSettings(updates);
    if (word?.word) {
      ttsService.speak(word.word, {
        accent: updates.accent ?? speech.accent,
        rate: updates.rate ?? speech.rate,
        voiceGender: updates.voiceGender ?? speech.voiceGender,
        audioId: `preview_word_${word.id}`,
        userInitiated: true,
      });
    }
  };

  // Auto-speak pronunciation only when Auto-Play Audio is enabled
  useEffect(() => {
    if (word?.word && storageService.getPreferencesSync().autoPlayAudio !== false) {
      const timer = setTimeout(() => {
        ttsService.speak(word.word);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [word?.id, word?.word]);

  if (!word) return null;

  const syllablesText = isTrueMultiSyllableWord(word)
    ? word.syllables.join(' • ')
    : '';

  return (
    <motion.div
      key={word.id}
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.98 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-lg mx-auto flex flex-col justify-between min-h-[460px] p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md relative"
    >
      {/* Top Header: Step Counter & Level Badge */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC] flex items-center gap-1.5">
          <Sparkles className="w-4 h-4" />
          Preview {index + 1} of {total}
        </span>
        <CEFRBadge level={word.level} size="sm" />
      </div>

      {/* Center Hero: Word, Syllables, Meaning & Audio */}
      <div className="text-center my-auto py-4 space-y-4">
        <div className="space-y-1.5">
          <h2 className="text-3xl lg:text-4xl font-black text-[var(--text)] tracking-tight">
            {word.word}
          </h2>
          {syllablesText && (
            <p className="text-xs lg:text-sm font-mono text-[var(--text-muted)] tracking-wider">
              {syllablesText}
            </p>
          )}
        </div>

        {/* Large Prominent Audio Speaker */}
        <div className="py-1 space-y-2.5">
          <SpeakButton
            text={word.word}
            audioId={`preview_word_${word.id}`}
            accent={speech.accent}
            rate={speech.rate}
            size="lg"
            showErrorInline={true}
            className="shadow-sm hover:scale-105"
          />

          {/* Compact Inline Quick Voice & Speed Controls */}
          <div
            data-testid="flashcard-quick-tts"
            className="flex flex-wrap items-center justify-center gap-1.5"
          >
            <div className="inline-flex items-center p-0.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)]">
              {[
                { accent: 'en-US', label: 'US' },
                { accent: 'en-GB', label: 'UK' },
              ].map((item) => {
                const isActive = speech.accent === item.accent;
                return (
                  <button
                    key={item.accent}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleQuickSpeech({ accent: item.accent })}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--primary)] text-white shadow-2xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center p-0.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)]">
              {[
                { rate: 0.7, label: '0.7x' },
                { rate: 0.85, label: '0.85x' },
                { rate: 1.0, label: '1.0x' },
              ].map((item) => {
                const isActive = Math.abs((speech.rate || 0.85) - item.rate) < 0.02;
                return (
                  <button
                    key={item.rate}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleQuickSpeech({ rate: item.rate })}
                    className={`px-2 py-1 rounded-lg text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--primary)] text-white shadow-2xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bengali Meaning */}
        <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] max-w-sm mx-auto">
          <p className="text-lg lg:text-xl font-bold font-bengali text-[var(--text)]">
            {word.meaning_bn}
          </p>
        </div>

        {/* Real-Life Context Example */}
        {word.example_en && (
          <div className="space-y-1.5 text-left bg-[var(--bg)]/70 p-4 rounded-2xl border border-[var(--border-light)]">
            <div className="flex items-start gap-2">
              <p className="text-xs lg:text-sm font-medium text-[var(--text)] leading-relaxed flex-1">
                "{word.example_en}"
              </p>
              <SpeakButton
                text={word.example_en}
                audioId={`preview_ex_${word.id}`}
                size="sm"
                className="shrink-0"
              />
            </div>
            {showBengaliAssist && word.example_bn && (
              <p className="text-[11px] lg:text-xs font-bengali text-[var(--text-muted)] leading-relaxed">
                {word.example_bn}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom Navigation Controls */}
      <div className="flex items-center gap-3 pt-4 border-t border-[var(--border-light)]">
        {index > 0 ? (
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              onPrev();
            }}
            className="p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] touch-target transition-all cursor-pointer"
            title="Previous word"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        ) : null}

        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            onNext();
          }}
          className="flex-1 py-3 px-5 rounded-2xl bg-[var(--primary)] text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm hover:bg-[var(--primary-light)] active:scale-[0.99] transition-all touch-target cursor-pointer"
        >
          <span>{index + 1 === total ? 'Start Practice Exercises' : 'Next Word'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
