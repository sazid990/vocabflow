import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { shuffleArray } from '../../utils/gameUtils';
import { ttsService } from '../../services/ttsService';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';

export function QuickPairMatchGame({ batchWords = [], onComplete }) {
  const showBengaliAssist = storageService.getPreferencesSync().bengaliAssist !== false;
  // Generate English tiles and Bengali tiles
  const { enTiles, bnTiles } = useMemo(() => {
    const en = batchWords.map((w) => ({
      id: `en_${w.id}`,
      wordId: w.id,
      text: w.word,
      type: 'en',
    }));
    const bn = batchWords.map((w) => ({
      id: `bn_${w.id}`,
      wordId: w.id,
      text: w.meaning_bn,
      type: 'bn',
    }));
    return {
      enTiles: shuffleArray(en),
      bnTiles: shuffleArray(bn),
    };
  }, [batchWords]);

  const [selectedTile, setSelectedTile] = useState(null);
  const [matchedWordIds, setMatchedWordIds] = useState([]);
  const [wrongPair, setWrongPair] = useState(null); // [id1, id2]
  const [wrongPairMsg, setWrongPairMsg] = useState('');
  const [pairStreak, setPairStreak] = useState(0);

  const totalPairs = batchWords.length;
  const isAllMatched = matchedWordIds.length >= totalPairs && totalPairs > 0;

  const handleTileClick = (tile) => {
    if (matchedWordIds.includes(tile.wordId)) return;
    if (wrongPair) return; // ignore during error flash

    sfxService.playTap();

    // If tapping the already selected tile, deselect
    if (selectedTile?.id === tile.id) {
      setSelectedTile(null);
      return;
    }

    // If first tile selected
    if (!selectedTile) {
      setSelectedTile(tile);
      if (tile.type === 'en' && storageService.getPreferencesSync().autoPlayAudio !== false) {
        ttsService.speak(tile.text);
      }
      return;
    }

    // Can only match opposite types (en with bn)
    if (selectedTile.type === tile.type) {
      setSelectedTile(tile);
      if (tile.type === 'en' && storageService.getPreferencesSync().autoPlayAudio !== false) {
        ttsService.speak(tile.text);
      }
      return;
    }

    // Check if match
    if (selectedTile.wordId === tile.wordId) {
      // Match found!
      const nextMatchedCount = matchedWordIds.length + 1;
      const nextStreak = pairStreak + 1;
      setPairStreak(nextStreak);
      sfxService.playMatch();
      if (nextMatchedCount >= totalPairs) {
        setTimeout(() => {
          sfxService.playCombo(Math.min(5, nextStreak));
        }, 120);
      }

      const matchingWord = batchWords.find((w) => w.id === tile.wordId);
      if (matchingWord && storageService.getPreferencesSync().autoPlayAudio !== false) {
        ttsService.speak(matchingWord.word);
      }
      setMatchedWordIds((prev) => [...prev, tile.wordId]);
      setSelectedTile(null);
    } else {
      // Wrong match
      setPairStreak(0);
      sfxService.playWrong();
      setWrongPair([selectedTile.id, tile.id]);
      const enTile = selectedTile.type === 'en' ? selectedTile : tile;
      const bnTile = selectedTile.type === 'bn' ? selectedTile : tile;
      setWrongPairMsg(`ভুল জোড়া — "${enTile.text}" এর অর্থ "${bnTile.text}" নয়। আবার চেষ্টা করো।`);
      setTimeout(() => {
        setWrongPair(null);
        setSelectedTile(null);
        setWrongPairMsg('');
      }, 900);
    }
  };

  const handleContinue = () => {
    sfxService.playTap();
    onComplete(true);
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
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#4B617A] dark:text-[#9CB3CC] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" />
            {showBengaliAssist ? 'Quick Pair Match • দ্রুত শব্দ জোড়া' : 'Quick Pair Match'}
          </span>
          <span className="text-xs font-bold text-[var(--primary-text)] font-mono">
            {matchedWordIds.length} / {totalPairs} {totalPairs === 1 ? 'Pair' : 'Pairs'}
          </span>
        </div>
        <p className="text-xs text-[var(--text-muted)] mt-0.5">
          Tap an English word and connect it to its Bengali meaning
        </p>
      </div>

      {/* 2-Column Matching Board */}
      <div className="grid grid-cols-2 gap-3 my-auto py-3">
        {/* Left Column: English Words */}
        <div className="space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] text-center">
            English
          </span>
          {enTiles.map((tile) => {
            const isMatched = matchedWordIds.includes(tile.wordId);
            const isSelected = selectedTile?.id === tile.id;
            const isWrong = wrongPair?.includes(tile.id);

            let style = 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]';

            if (isMatched) {
              style = 'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] opacity-75';
            } else if (isWrong) {
              style = 'bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] ring-2 ring-[#8C2D2D]/20 sepia:ring-[#B23F35]/25';
            } else if (isSelected) {
              style = 'bg-[var(--primary-subtle)] border-[var(--primary)] text-[var(--primary-text)] ring-2 ring-[var(--primary)]/40 font-extrabold';
            }

            return (
              <button
                key={tile.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleTileClick(tile)}
                className={`w-full p-3 rounded-2xl border text-sm font-bold transition-all touch-target flex items-center justify-between cursor-pointer ${style}`}
              >
                <span className="truncate">{tile.text}</span>
                {isMatched && <Check className="w-4 h-4 text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Right Column: Bengali Meanings */}
        <div className="space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] text-center">
            বাংলা অর্থ
          </span>
          {bnTiles.map((tile) => {
            const isMatched = matchedWordIds.includes(tile.wordId);
            const isSelected = selectedTile?.id === tile.id;
            const isWrong = wrongPair?.includes(tile.id);

            let style = 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]';

            if (isMatched) {
              style = 'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] opacity-75';
            } else if (isWrong) {
              style = 'bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] ring-2 ring-[#8C2D2D]/20 sepia:ring-[#B23F35]/25';
            } else if (isSelected) {
              style = 'bg-[var(--primary-subtle)] border-[var(--primary)] text-[var(--primary-text)] ring-2 ring-[var(--primary)]/40 font-extrabold';
            }

            return (
              <button
                key={tile.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleTileClick(tile)}
                className={`w-full p-3 rounded-2xl border text-xs lg:text-sm font-bengali font-bold transition-all touch-target flex items-center justify-between cursor-pointer ${style}`}
              >
                <span className="truncate">{tile.text}</span>
                {isMatched && <Check className="w-4 h-4 text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27] shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Continue Action */}
      <div className="pt-4 border-t border-[var(--border-light)] space-y-2">
        {wrongPairMsg && (
          <div
            role="alert"
            className="p-2.5 rounded-xl bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-xs font-bengali font-bold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] text-center"
          >
            {wrongPairMsg}
          </div>
        )}
        {isAllMatched ? (
          <button
            type="button"
            onClick={handleContinue}
            className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-light)] text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer"
          >
            <span>All Matched! Continue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <p className="text-center text-xs text-[var(--text-muted)] py-2">
            Match all 5 pairs to complete this practice round
          </p>
        )}
      </div>
    </motion.div>
  );
}
