import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Check, X, ArrowRight, Lightbulb } from 'lucide-react';
import { getSyllableTiles, buildMaskedWordHint } from '../../utils/gameUtils';
import { SpeakButton } from '../common/SpeakButton';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function SyllableBuilderGame({ targetWord, streak = 0, onComplete, onResultChecked }) {
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  const { mode, chunks, scrambled } = useMemo(() => {
    return getSyllableTiles(targetWord);
  }, [targetWord]);
  const isSpellingMode = mode === 'spelling';

  // Selected tiles array
  const [selectedTiles, setSelectedTiles] = useState([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Available tiles in pool (those not yet selected)
  const selectedIds = new Set(selectedTiles.map((t) => t.id));
  const availableTiles = scrambled.filter((t) => !selectedIds.has(t.id));

  const handleTileClick = (tile) => {
    if (hasChecked && isCorrect) return;
    sfxService.playMatch();
    setHasChecked(false);
    setSelectedTiles((prev) => [...prev, tile]);
  };

  const handleRemoveTile = (tile) => {
    if (hasChecked && isCorrect) return;
    sfxService.playTap();
    setHasChecked(false);
    setSelectedTiles((prev) => prev.filter((t) => t.id !== tile.id));
  };

  const handleReset = () => {
    sfxService.playTap();
    setSelectedTiles([]);
    setHasChecked(false);
    setIsCorrect(false);
  };

  const currentAssembled = selectedTiles.map((t) => t.text).join('').toLowerCase();
  const isFull = availableTiles.length === 0;

  const handleCheck = () => {
    const targetClean = (targetWord?.word || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const assembledClean = currentAssembled.replace(/[^a-z0-9]/g, '');
    const correct = assembledClean === targetClean && targetClean.length > 0;

    setIsCorrect(correct);
    setHasChecked(true);
    if (typeof onResultChecked === 'function') {
      onResultChecked(correct);
    }

    sfxService.playTap();
    if (correct) {
      if (streak >= 1) {
        sfxService.playCombo(streak + 1);
      } else {
        sfxService.playCorrect();
      }
      if (targetWord?.word && storageService.getPreferencesSync().autoPlayAudio !== false) {
        ttsService.speak(targetWord.word);
      }
    } else {
      sfxService.playWrong();
    }
  };

  const handleContinue = () => {
    sfxService.playTap();
    onComplete(isCorrect);
  };

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full max-w-lg mx-auto flex flex-col justify-between min-h-[460px] p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md"
    >
      {/* Header & Clue */}
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC]">
            {isSpellingMode
              ? 'Spelling Builder • অক্ষর সাজিয়ে বানান তৈরি করো'
              : showBengaliAssist
              ? 'Syllable Builder • সিলেবল জোড়া'
              : 'Syllable Builder'}
          </span>
          <SpeakButton
            text={targetWord.word}
            audioId={`syl_${targetWord.id}`}
            size="sm"
            showErrorInline={false}
          />
        </div>

        <p className="text-xs text-[var(--text-muted)] mt-0.5 font-bengali">
          {isSpellingMode
            ? 'অক্ষরগুলো সঠিক ক্রমে সাজিয়ে শব্দটির বানান তৈরি করো'
            : 'Tap the syllable chunks in correct phonetic order'}
        </p>

        {/* Bengali Meaning Clue */}
        <div className="mt-4 mb-2 p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center">
          <p className="text-lg font-bold font-bengali text-[var(--text)]">
            {targetWord.meaning_bn}
          </p>
        </div>
      </div>

      {/* Assembly Construction Slot */}
      <div className="my-auto space-y-4">
        <div
          className={`min-h-[64px] p-3 rounded-2xl border-2 border-dashed flex flex-wrap items-center justify-center gap-2 transition-all ${
            hasChecked
              ? isCorrect
                ? 'border-[#C4D2E4] bg-[#EDF1F7]/60 dark:border-[#384F6E] dark:bg-[#1E2B3D]/50 sepia:border-[#D4BE92] sepia:bg-[#EFE0B9]/75'
                : 'border-[#E3BCBC] bg-[#FAF0F0]/60 dark:border-[#5C3131] dark:bg-[#2E1B1B]/40 sepia:border-[#D5A79C] sepia:bg-[#F3DDD6]/75'
              : selectedTiles.length > 0
              ? 'border-[var(--primary)] bg-[var(--primary-subtle)]/30'
              : 'border-[var(--border)] bg-[var(--surface-hover)]'
          }`}
        >
          {selectedTiles.length === 0 ? (
            <span className="text-xs text-[var(--text-muted)] select-none">
              Tap tiles below to assemble word
            </span>
          ) : (
            selectedTiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => handleRemoveTile(tile)}
                className="px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm font-bold text-[var(--text)] font-mono shadow-xs hover:border-rose-400 hover:text-rose-600 transition-all cursor-pointer"
                title="Tap to remove"
              >
                {tile.text}
              </button>
            ))
          )}
        </div>

        {/* Action Controls for Assembly */}
        <div className="flex items-center justify-between px-1 gap-2">
          <button
            type="button"
            onClick={handleReset}
            disabled={selectedTiles.length === 0}
            className="flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text)] disabled:opacity-30 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>

          {!hasChecked && (
            <button
              type="button"
              data-testid="syllable-hint-btn"
              onClick={() => {
                sfxService.playTap();
                setShowHint((prev) => !prev);
              }}
              className="flex items-center gap-1 text-xs font-bengali font-semibold text-[var(--primary-text)] hover:underline cursor-pointer"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? 'ইঙ্গিত লুকাও' : 'ইঙ্গিত (Hint)'}</span>
            </button>
          )}

          {hasChecked && (
            <div className="flex items-center gap-1.5 text-xs font-bold">
              {isCorrect ? (
                <span className="text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] flex items-center gap-1">
                  <Check className="w-4 h-4" /> Perfect: {targetWord.word}
                </span>
              ) : (
                <span className="text-[#8C2D2D] dark:text-[#F0A8A8] flex items-center gap-1">
                  <X className="w-4 h-4" /> Not quite: {targetWord.word}
                </span>
              )}
            </div>
          )}
        </div>

        {!hasChecked && showHint && (
          <div
            role="status"
            data-testid="syllable-hint-clue"
            className="px-3 py-2 rounded-xl bg-[var(--primary-subtle)] border border-[var(--border)] text-xs text-center font-bengali text-[var(--text)]"
          >
            {isSpellingMode ? (
              <span className="font-mono font-bold text-[var(--primary-text)]">
                {buildMaskedWordHint(targetWord?.word)}
              </span>
            ) : (
              <span>
                প্রথম অংশ:{' '}
                <strong className="font-mono text-[var(--primary-text)]">{chunks[0]}…</strong> • মোট{' '}
                {chunks.length}টি অংশ
              </span>
            )}
          </div>
        )}

        {/* Scrambled Tile Pool */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          {availableTiles.map((tile) => (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTileClick(tile)}
              className="px-4 py-3 rounded-2xl bg-[var(--surface)] border-2 border-[var(--border)] hover:border-[var(--primary)] text-base font-bold text-[var(--text)] font-mono shadow-xs active:scale-95 transition-all touch-target cursor-pointer"
            >
              {tile.text}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Button Action */}
      <div className="pt-4 border-t border-[var(--border-light)] space-y-2.5">
        {hasChecked && !isCorrect && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-xs font-bengali font-bold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] text-center"
          >
            ভুল উত্তর — সঠিক উত্তর: <span className="font-mono font-black">{targetWord.word}</span> ({targetWord.meaning_bn})
          </div>
        )}
        {hasChecked ? (
          <button
            type="button"
            onClick={handleContinue}
            className={`w-full py-3.5 px-5 rounded-2xl text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer ${
              isCorrect ? 'bg-[var(--primary)] hover:bg-[var(--primary-light)]' : 'bg-[#8C2D2D] hover:bg-[#732424]'
            }`}
          >
            <span>{isCorrect ? 'Splendid! Continue' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            disabled={!isFull}
            onClick={handleCheck}
            className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] text-white font-bold text-sm lg:text-base disabled:opacity-40 disabled:cursor-not-allowed shadow-sm hover:bg-[var(--primary-light)] transition-all touch-target cursor-pointer"
          >
            Check Word
          </button>
        )}
      </div>
    </motion.div>
  );
}
