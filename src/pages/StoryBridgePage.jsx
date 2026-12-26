/**
 * StoryBridgePage.jsx — Phase 3: Post-Session Real-Life Story & BN→EN Speaking Bridge
 *
 * Supports BOTH:
 *   • Micro-batch stories: /story/:unitId/:batchIndex (+25 XP)
 *   • Full-Unit 20-word Capstone stories: /story/:unitId/capstone/:capstoneIndex (+40 XP)
 *
 * Stage 1 — Interlinear Real-Life Story Reader
 * Stage 2 — BN→EN Active Conversion Bridge (Word Tiles, Typing, & optional Voice)
 *   • Immediately renders Correct Answer + Listen button on wrong attempts
 *   • Final prompt "Finish Speaking Bridge →" reliably saves completion & transitions to summary
 * Stage 3 — Completion & Idempotent Persistence (IndexedDB)
 */

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  ArrowLeft,
  ArrowRight,
  Home,
  BookOpen,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Play,
  Pause,
  Square,
  Mic,
  MicOff,
  Keyboard,
  LayoutGrid,
  Lightbulb,
  Trophy,
  Eye,
  Lock,
  AlertCircle,
} from 'lucide-react';
import { vocabService } from '../services/vocabService';
import { storageService } from '../services/storageService';
import { ttsService } from '../services/ttsService';
import { useTTS } from '../hooks/useTTS';
import { sfxService } from '../services/sfxService';
import {
  CapstoneParagraphReader,
  InlineHighlightedSegments,
  MicroGrammarCard,
} from '../components/story/StoryGrammarCards';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { ThemeSwitcher } from '../components/common/ThemeSwitcher';
import { StoryAudioControls } from '../components/story/StoryAudioControls';
import { getDisplaySyllables } from '../utils/gameUtils';
import {
  validateConversionAnswer,
  buildTileSet,
  getUnitCapstoneStory,
  getUnitBatchProgress,
  isBatchStoryUnlocked,
  isCapstoneStoryUnlocked,
  isStoryLevelAvailable,
} from '../services/storyService';

const STORY_BRIDGE_XP = 25;
const CAPSTONE_BRIDGE_XP = 40;

function formatUnitLabel(unit) {
  if (!unit) return 'Story Scene';
  const raw = unit.title || 'Story Scene';
  if (/^unit\s+\d+\s*:/i.test(raw)) return raw;
  return `Unit ${unit.unitNumber || unit.unit_num || 1}: ${raw}`;
}

/* ─── Word Info Sheet Modal ────────────────────────────────────── */

function WordTooltip({ word, wordData, onClose }) {
  if (!word) return null;

  const syllablesText = getDisplaySyllables(wordData);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/45 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.96 }}
        className="w-full max-w-sm rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-5 shadow-xl space-y-3 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-1">
          <p className="text-2xl font-black text-[var(--text)]">{wordData?.word || word}</p>
          {syllablesText && (
            <p className="text-xs sm:text-[13px] font-mono font-semibold text-[var(--text)]/80 tracking-wider">
              {syllablesText}
            </p>
          )}
        </div>

        {wordData?.meaning_bn && (
          <div className="p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]">
            <p className="text-base font-bold font-bengali text-[var(--primary-text)]">
              {wordData.meaning_bn}
            </p>
          </div>
        )}

        {wordData?.example_en && (
          <div className="p-3 rounded-2xl bg-[var(--bg)] border border-[var(--border-light)] text-left space-y-1">
            <p className="text-xs text-[var(--text)] italic leading-relaxed">
              &ldquo;{wordData.example_en}&rdquo;
            </p>
            {wordData.example_bn && (
              <p className="text-xs sm:text-[13px] font-bengali text-[var(--text)]/85 leading-relaxed">
                {wordData.example_bn}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              ttsService.toggleSpeak(wordData?.word || word, `tooltip_${word}`, { userInitiated: true });
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-bold touch-target transition-all cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            <span>Listen</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              onClose();
            }}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-sm font-bold text-[var(--text)] touch-target transition-all cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ─── Single Interlinear Story Line ────────────────────────────── */

function StoryLine({ line, targetWords, wordMap, lineIndex, activeLineIndex, isNarrating, showBengaliAssist, onWordTap }) {
  const isCurrentLine = isNarrating && activeLineIndex === lineIndex;
  const isDimmed = isNarrating && activeLineIndex !== null && activeLineIndex !== lineIndex;
  const { isPlaying, activeAudioId, toggleSpeak } = useTTS();
  const lineAudioId = `story_line_${lineIndex}`;
  const isThisLinePlaying = isCurrentLine || (isPlaying && activeAudioId === lineAudioId);

  return (
    <motion.div
      initial={false}
      animate={{ opacity: isDimmed ? 0.48 : 1, y: 0 }}
      transition={{ duration: 0.12 }}
      className={`p-3.5 md:p-4 lg:px-5 rounded-2xl border transition-all ${
        isCurrentLine
          ? 'bg-[var(--primary-subtle)]/65 border-[var(--primary)]/40 shadow-xs'
          : 'bg-[var(--bg)]/55 md:bg-[var(--surface)] border-[var(--border-light)] md:border-[var(--border)] md:shadow-[var(--card-shadow)]'
      }`}
    >
      <div className="flex items-start md:items-center gap-3 md:gap-4">
        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            toggleSpeak(line.en, lineAudioId, { userInitiated: true });
          }}
          aria-pressed={isThisLinePlaying}
          className={`shrink-0 w-10 h-10 touch-target rounded-xl border flex items-center justify-center transition-all cursor-pointer ${
            isThisLinePlaying
              ? 'bg-[var(--primary)] text-white border-[var(--primary)]'
              : 'bg-[var(--surface)] md:bg-[var(--bg)] border-[var(--border)] text-[var(--primary-text)] hover:bg-[var(--primary)] hover:text-white hover:border-[var(--primary)]'
          }`}
          title={isThisLinePlaying ? 'Stop line audio' : 'Play this line'}
          aria-label={isThisLinePlaying ? `Stop story line ${lineIndex + 1}` : `Listen to story line ${lineIndex + 1}`}
        >
          {isThisLinePlaying ? <Pause className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <div className="min-w-0 flex-1 space-y-1.5 pt-0.5 md:pt-0">
          <p className="text-[15px] sm:text-base md:text-[17px] font-semibold text-[var(--text)] leading-[1.95] [word-spacing:0.08em] break-words">
            <InlineHighlightedSegments
              sentence={line.en}
              targetWords={targetWords}
              wordMap={wordMap}
              onWordTap={onWordTap}
            />
          </p>

          {showBengaliAssist && line.bn && (
            <p className="text-[14px] sm:text-[15px] md:text-[16px] font-bengali text-[var(--text)]/85 leading-[1.85] [word-spacing:0.05em] break-words">
              {line.bn}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Stage 1: Story Reader ────────────────────────────────────── */

function StoryReaderStage({ story, unit, unitWords, isCapstone, capstoneIndex, showBengaliAssist, onContinue }) {
  const [tooltipWord, setTooltipWord] = useState(null);
  const [tooltipWordData, setTooltipWordData] = useState(null);
  const [playbackStatus, setPlaybackStatus] = useState('idle'); // 'idle' | 'playing' | 'paused'
  const [activeLineIndex, setActiveLineIndex] = useState(null);
  const [isReadAlongMode, setIsReadAlongMode] = useState(false);
  const narrationRunIdRef = useRef(0);
  const pausedRef = useRef(false);
  const readAlongModeRef = useRef(false);
  const pausedLineIndexRef = useRef(0);
  const isPlayingFull = playbackStatus === 'playing';
  const isNarratingActive = playbackStatus !== 'idle';

  const wordMap = useMemo(() => {
    const map = {};
    (unitWords || []).forEach((w) => {
      if (w?.word) map[w.word.toLowerCase()] = w;
    });
    if (story?.target_words) {
      const allWords = vocabService.getAllWords();
      story.target_words.forEach((tw) => {
        const key = tw.toLowerCase();
        if (!map[key]) {
          const found = allWords.find((w) => w.word.toLowerCase() === key);
          if (found) map[key] = found;
        }
      });
    }
    return map;
  }, [unitWords, story]);

  const handleWordTap = useCallback((word, wordData) => {
    sfxService.playTap();
    setTooltipWord(word);
    setTooltipWordData(wordData || null);
  }, []);

  const { audioError, errorAudioId, clearError } = useTTS();

  const stopStoryNarration = useCallback(() => {
    narrationRunIdRef.current += 1;
    pausedRef.current = false;
    readAlongModeRef.current = false;
    pausedLineIndexRef.current = 0;
    ttsService.cancel();
    setIsReadAlongMode(false);
    setPlaybackStatus('idle');
    setActiveLineIndex(null);
  }, []);

  const waitInterruptible = useCallback(async (durationMs, runId) => {
    let elapsed = 0;
    const step = 100;
    while (elapsed < durationMs) {
      if (narrationRunIdRef.current !== runId) return false;
      if (pausedRef.current) {
        await new Promise((r) => setTimeout(r, step));
        continue;
      }
      await new Promise((r) => setTimeout(r, step));
      elapsed += step;
    }
    return narrationRunIdRef.current === runId;
  }, []);

  const startReadAlongFrom = useCallback(async (startIndex = 0, existingRunId = null) => {
    const lines = story?.story_lines || [];
    if (lines.length === 0) return;

    const safeStart = Math.max(0, Math.min(startIndex, lines.length - 1));
    const runId = existingRunId ?? ++narrationRunIdRef.current;
    readAlongModeRef.current = true;
    setIsReadAlongMode(true);
    pausedRef.current = false;
    pausedLineIndexRef.current = safeStart;
    setPlaybackStatus('playing');

    for (let i = safeStart; i < lines.length; i += 1) {
      if (narrationRunIdRef.current !== runId) return;
      pausedLineIndexRef.current = i;
      setActiveLineIndex(i);
      const wordCount = String(lines[i]?.en || '').trim().split(/\s+/).filter(Boolean).length;
      const rate = ttsService.getSettings()?.rate || 0.78;
      const baseMs = Math.max(2400, Math.min(6000, wordCount * 360 + 1200));
      const lineMs = Math.round(baseMs / Math.max(0.55, Math.min(1.1, rate)));
      const ok = await waitInterruptible(lineMs, runId);
      if (!ok) return;
    }

    if (narrationRunIdRef.current === runId) {
      pausedRef.current = false;
      pausedLineIndexRef.current = 0;
      setPlaybackStatus('idle');
      setActiveLineIndex(null);
    }
  }, [story, waitInterruptible]);

  const startNarrationFrom = useCallback(async (startIndex = 0) => {
    const lines = story?.story_lines || [];
    if (lines.length === 0) return;

    const safeStart = Math.max(0, Math.min(startIndex, lines.length - 1));
    const runId = ++narrationRunIdRef.current;
    pausedRef.current = false;
    pausedLineIndexRef.current = safeStart;
    clearError();

    const synthAvailable =
      typeof window !== 'undefined' && Boolean(window.speechSynthesis);
    if (!synthAvailable) {
      await startReadAlongFrom(safeStart, runId);
      return;
    }

    readAlongModeRef.current = false;
    setIsReadAlongMode(false);
    setPlaybackStatus('playing');

    for (let i = safeStart; i < lines.length; i += 1) {
      if (narrationRunIdRef.current !== runId) return;
      pausedLineIndexRef.current = i;
      setActiveLineIndex(i);
      await ttsService.speakAsync(lines[i].en, { audioId: 'full_story', userInitiated: true });
      if (narrationRunIdRef.current !== runId) return;

      // Wait cleanly while paused so Resume continues from the exact sentence without restarting
      while (pausedRef.current && narrationRunIdRef.current === runId) {
        await new Promise((r) => setTimeout(r, 120));
      }
      if (narrationRunIdRef.current !== runId) return;
      if (ttsService.getState().audioError) {
        // Fallback seamlessly to timed Read-Along mode instead of leaving a dead error state
        clearError();
        await startReadAlongFrom(i, runId);
        return;
      }

      if (i < lines.length - 1) {
        const ok = await waitInterruptible(320, runId);
        if (!ok) return;
      }
    }

    if (narrationRunIdRef.current === runId) {
      pausedRef.current = false;
      pausedLineIndexRef.current = 0;
      setPlaybackStatus('idle');
      setActiveLineIndex(null);
    }
  }, [story, clearError, startReadAlongFrom, waitInterruptible]);

  const handlePlayStory = useCallback(() => {
    sfxService.playTap();
    startNarrationFrom(0);
  }, [startNarrationFrom]);

  const handlePauseStory = useCallback(() => {
    if (playbackStatus !== 'playing') return;
    sfxService.playTap();
    pausedRef.current = true;
    setPlaybackStatus('paused');
    if (!readAlongModeRef.current) {
      ttsService.pause();
    }
  }, [playbackStatus]);

  const handleResumeStory = useCallback(() => {
    if (playbackStatus !== 'paused') return;
    sfxService.playTap();
    pausedRef.current = false;
    setPlaybackStatus('playing');
    if (readAlongModeRef.current) {
      return;
    }
    // Use native resume when available; otherwise restart from paused sentence index
    const resumedNatively = ttsService.resume();
    const synthActive =
      typeof window !== 'undefined' &&
      Boolean(window.speechSynthesis && (window.speechSynthesis.speaking || window.speechSynthesis.pending));
    if (!resumedNatively && !synthActive) {
      startNarrationFrom(pausedLineIndexRef.current);
    }
  }, [playbackStatus, startNarrationFrom]);

  const handleStopStory = useCallback(() => {
    sfxService.playTap();
    stopStoryNarration();
  }, [stopStoryNarration]);

  const handleLiveSpeechChange = useCallback(() => {
    if (playbackStatus === 'playing') {
      const currentLine = pausedLineIndexRef.current || 0;
      if (readAlongModeRef.current) {
        startReadAlongFrom(currentLine);
      } else {
        startNarrationFrom(currentLine);
      }
    }
  }, [playbackStatus, startNarrationFrom, startReadAlongFrom]);

  useEffect(() => {
    return () => {
      narrationRunIdRef.current += 1;
      pausedRef.current = false;
      ttsService.cancel();
    };
  }, []);

  if (!story) {
    return (
      <div className="p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md flex flex-col items-center justify-center gap-4 py-14 text-center">
        <BookOpen className="w-12 h-12 text-[var(--text-muted)]" />
        <div className="space-y-1">
          <h2 className="text-lg font-black text-[var(--text)]">Story Coming Soon</h2>
          <p className="text-xs text-[var(--text-muted)] max-w-xs">
            Interactive stories for {unit?.level} are being curated. Return to practice more words.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            onContinue();
          }}
          className="px-5 py-3 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-bold touch-target cursor-pointer"
        >
          Finish Session
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md md:p-0 md:bg-transparent md:border-0 md:shadow-none md:rounded-none space-y-5 md:space-y-6">
      {/* Episode header + Target word chips */}
      <div className="space-y-4 md:bg-[var(--surface)] md:border md:border-[var(--border)] md:rounded-2xl md:p-6 md:shadow-[var(--card-shadow)]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--secondary)]">
              {unit?.level} • {formatUnitLabel(unit)}
            </span>
            {isCapstone && (
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--primary-subtle)] border border-[var(--border)] text-[var(--primary-text)]">
                Full-Unit Capstone {capstoneIndex + 1} • 20 Words
              </span>
            )}
          </div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-black text-[var(--text)] leading-snug">
            {story.episode_title_en}
          </h2>
          {showBengaliAssist && story.episode_title_bn && (
            <p className="text-xs sm:text-sm md:text-[15px] font-bengali text-[var(--text-muted)]">
              {story.episode_title_bn}
            </p>
          )}
        </div>

        {/* Target word pills */}
        <div className="space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-wider [word-spacing:0.12em] text-[var(--text-muted)] block">
            Tap any highlighted word to inspect ({(story.target_words || []).length}{' '}target words):
          </span>
          <div data-testid="target-words-chip-list" className="flex flex-wrap gap-2">
            {(story.target_words || []).map((tw) => (
              <button
                key={tw}
                type="button"
                onClick={() => handleWordTap(tw, wordMap[tw.toLowerCase()])}
                className="text-xs md:text-[13px] px-2.5 md:px-3 py-1 rounded-xl bg-[var(--primary-subtle)] border border-[var(--border)] font-bold text-[var(--primary-text)] cursor-pointer hover:bg-[var(--primary)] hover:text-white transition-all"
              >
                {tw}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Story content: Unified continuous paragraph for Capstone; 5-line cards + MicroGrammarCard for Micro-Batch */}
      {isCapstone ? (
        <CapstoneParagraphReader
          story={story}
          wordMap={wordMap}
          activeLineIndex={activeLineIndex}
          isNarrating={isNarratingActive}
          showBengaliAssist={showBengaliAssist}
          onWordTap={handleWordTap}
          audioControls={
            <StoryAudioControls
              testIdPrefix="story-audio"
              onSettingChange={handleLiveSpeechChange}
            />
          }
        />
      ) : (
        <div className="space-y-4 md:space-y-6">
          {/* Batch Story English Story Audio Bar (US | UK + Slow | Medium | Normal) */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)]">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary-text)]">
                English Story
              </span>
              <span className="text-xs font-bengali text-[var(--text-muted)]">
                ভয়েস ও গতি
              </span>
            </div>
            <StoryAudioControls
              testIdPrefix="story-audio"
              onSettingChange={handleLiveSpeechChange}
            />
          </div>

          <div className="space-y-3 md:space-y-3.5">
            {(story.story_lines || []).map((line, i) => (
              <StoryLine
                key={i}
                line={line}
                lineIndex={i}
                targetWords={story.target_words || []}
                wordMap={wordMap}
                activeLineIndex={activeLineIndex}
                isNarrating={isNarratingActive}
                showBengaliAssist={showBengaliAssist}
                onWordTap={handleWordTap}
              />
            ))}
          </div>
          <MicroGrammarCard grammarNote={story.grammarNote} />
        </div>
      )}

      {/* Narrator (Play / Pause / Resume / Stop) + Continue Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-4 pt-2 md:pt-1 border-t md:border-t-0 border-[var(--border-light)]">
        {playbackStatus === 'idle' ? (
          <button
            type="button"
            data-testid="story-play-btn"
            onClick={handlePlayStory}
            className="w-full py-3 px-5 rounded-2xl border flex items-center justify-center gap-2 text-sm font-bold transition-all touch-target cursor-pointer bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]/50"
          >
            <Play className="w-4 h-4 shrink-0" />
            <span>Play Full Story</span>
          </button>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {isPlayingFull ? (
              <button
                type="button"
                data-testid="story-pause-btn"
                onClick={handlePauseStory}
                className="w-full py-3 px-3 rounded-2xl border flex items-center justify-center gap-1.5 text-sm font-bold transition-all touch-target cursor-pointer bg-[var(--primary-subtle)] text-[var(--primary-text)] border-[var(--primary)]"
              >
                <Pause className="w-4 h-4 shrink-0" />
                <span>Pause <span className="font-bengali font-semibold text-xs">(বিরতি)</span></span>
              </button>
            ) : (
              <button
                type="button"
                data-testid="story-resume-btn"
                onClick={handleResumeStory}
                className="w-full py-3 px-3 rounded-2xl border flex items-center justify-center gap-1.5 text-sm font-bold transition-all touch-target cursor-pointer bg-[var(--primary-subtle)] text-[var(--primary-text)] border-[var(--primary)]"
              >
                <Play className="w-4 h-4 shrink-0" />
                <span>Resume <span className="font-bengali font-semibold text-xs">(চালু)</span></span>
              </button>
            )}

            <button
              type="button"
              data-testid="story-stop-btn"
              onClick={handleStopStory}
              className="w-full py-3 px-3 rounded-2xl border flex items-center justify-center gap-1.5 text-sm font-bold transition-all touch-target cursor-pointer bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text)] hover:border-[#8C2D2D] dark:hover:border-[#F0A8A8]"
            >
              <Square className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>Stop <span className="font-bengali font-semibold text-xs">(থামান)</span></span>
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            stopStoryNarration();
            sfxService.playTap();
            onContinue();
          }}
          className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-sm lg:text-base flex items-center justify-center gap-2 shadow-sm transition-all touch-target cursor-pointer"
        >
          <span>Practice Speaking (BN → EN)</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      {isReadAlongMode && (
        <p
          role="status"
          data-testid="story-read-along-notice"
          className="flex items-center justify-center gap-1.5 text-xs sm:text-[13px] font-bengali font-semibold text-[#6E3F0A] dark:text-[#F9DEC0] sepia:text-[#3B2F22] bg-[#FEF3E2] dark:bg-[#3D260D]/60 sepia:bg-[#EFE0B9] border border-[#F0D4A8] dark:border-[#6B4416] sepia:border-[#D4BE92] px-3.5 py-2.5 rounded-xl text-center"
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>এই ব্রাউজারে অডিও ভয়েস পাওয়া যায়নি — রিড-অ্যালাং মোডে বাক্য অনুসরণ করে পড়ুন</span>
        </p>
      )}
      {!isReadAlongMode && audioError && errorAudioId === 'full_story' && (
        <p
          role="alert"
          className="flex items-center justify-center gap-1.5 text-xs font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] px-3 py-2 rounded-xl"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{audioError}</span>
        </p>
      )}

      {/* Word tooltip modal */}
      <AnimatePresence>
        {tooltipWord && (
          <WordTooltip
            word={tooltipWord}
            wordData={tooltipWordData}
            onClose={() => {
              setTooltipWord(null);
              setTooltipWordData(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Stage 2: BN→EN Conversion Bridge ─────────────────────────── */

function Tile({ word, onClick, variant = 'bank', disabled = false }) {
  const base =
    'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border select-none transition-all touch-target cursor-pointer';
  const styles = {
    bank: `${base} bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)] hover:bg-[var(--surface-hover)] active:scale-95`,
    placed: `${base} bg-[var(--primary)] border-[var(--primary)] text-white active:scale-95`,
    disabled: `${base} bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] opacity-60 cursor-not-allowed`,
  };
  return (
    <button
      type="button"
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      className={styles[disabled ? 'disabled' : variant]}
    >
      {word}
    </button>
  );
}

function ConversionExercise({
  conversion,
  index,
  total,
  savedAttempt,
  isCompleted,
  completedIndices,
  onSaveAttempt,
  onClearRevealed,
  onPrev,
  onNext,
  isLast,
  isSubmitting,
}) {
  const [inputMode, setInputMode] = useState(() => savedAttempt?.inputMode || 'tiles'); // 'tiles' | 'type'
  const [tiles, setTiles] = useState(() => savedAttempt?.tiles || buildTileSet(conversion));
  const [assembled, setAssembled] = useState(() => savedAttempt?.assembled || []);
  const [typedText, setTypedText] = useState(() => savedAttempt?.typedText || '');
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micStatus, setMicStatus] = useState({ kind: 'idle', message: '' }); // kind: 'idle' | 'listening' | 'unsupported' | 'error'
  const [validation, setValidation] = useState(() => savedAttempt?.validation || null); // { passed, matchType, missingKeywords, tooShort, revealed }
  const [showHint, setShowHint] = useState(false);
  const recognitionRef = useRef(null);

  const stopActiveRecognition = useCallback(() => {
    const rec = recognitionRef.current;
    if (rec) {
      recognitionRef.current = null;
      try {
        if (typeof rec.abort === 'function') {
          rec.abort();
        } else if (typeof rec.stop === 'function') {
          rec.stop();
        }
      } catch {
        // ignore stop/abort failures
      }
    }
    setIsListeningMic(false);
  }, []);

  useEffect(() => {
    return () => {
      stopActiveRecognition();
    };
  }, [index, stopActiveRecognition]);

  const placeTile = (tileObj) => {
    if (validation) return;
    sfxService.playTap();
    setAssembled((prev) => [...prev, tileObj]);
    setTiles((prev) => prev.filter((t) => t.id !== tileObj.id));
  };

  const removeTile = (tileObj) => {
    if (validation) return;
    sfxService.playTap();
    setAssembled((prev) => prev.filter((t) => t.id !== tileObj.id));
    setTiles((prev) => [...prev, tileObj]);
  };

  const currentAnswer =
    inputMode === 'tiles' ? assembled.map((t) => t.word).join(' ') : typedText.trim();

  const handleSubmit = () => {
    if (!currentAnswer) return;
    const outcome = validateConversionAnswer(currentAnswer, conversion);

    if (outcome.passed) {
      sfxService.playCorrect();
      const nextVal = { ...outcome, revealed: false };
      setValidation(nextVal);
      onSaveAttempt(index, {
        validation: nextVal,
        inputMode,
        tiles,
        assembled,
        typedText,
        completed: true,
        passedAnswer: true,
      });
      ttsService.speak(conversion.expected_en);
    } else {
      sfxService.playWrong();
      setValidation({ ...outcome, revealed: false });
    }
  };

  const handleRetry = () => {
    sfxService.playTap();
    const freshTiles = buildTileSet(conversion);
    setAssembled([]);
    setTiles(freshTiles);
    setTypedText('');
    setValidation(null);
    setShowHint(false);
    if (validation?.revealed) {
      onClearRevealed(index);
    }
  };

  const handleShowAnswer = () => {
    sfxService.playTap();
    // Revealing the answer MUST keep Next Sentence locked until the learner hides it and submits a valid answer
    const revealedVal = { passed: false, matchType: 'revealed', missingKeywords: [], revealed: true };
    setValidation(revealedVal);
    onSaveAttempt(index, {
      validation: revealedVal,
      inputMode,
      tiles,
      assembled,
      typedText,
      completed: false,
      passedAnswer: false,
    });
    ttsService.speak(conversion.expected_en, { audioId: `bridge_reveal_${index}` });
  };

  const handleVoiceMic = () => {
    if (validation) return;
    sfxService.playTap();

    const SpeechRec =
      typeof window !== 'undefined'
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : null;

    if (!SpeechRec) {
      setIsListeningMic(false);
      setMicStatus({
        kind: 'unsupported',
        message: 'এই ব্রাউজারে মাইক্রোফোন সাপোর্ট নেই — নিজে উচ্চস্বরে বলে বা লিখে অনুশীলন করুন',
      });
      return;
    }

    if (isListeningMic && recognitionRef.current) {
      stopActiveRecognition();
      setMicStatus({ kind: 'idle', message: '' });
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      recognitionRef.current = rec;
      setIsListeningMic(true);
      setMicStatus({
        kind: 'listening',
        message: 'শুনছি... এখন ইংরেজিতে বলুন',
      });

      rec.onresult = (event) => {
        const transcript = event?.results?.[0]?.[0]?.transcript || '';
        if (transcript) {
          setTypedText(transcript);
        }
        recognitionRef.current = null;
        setIsListeningMic(false);
        setMicStatus({ kind: 'idle', message: '' });
      };
      rec.onerror = (event) => {
        const errCode = String(event?.error || '').toLowerCase();
        recognitionRef.current = null;
        setIsListeningMic(false);
        if (errCode === 'aborted') {
          setMicStatus({ kind: 'idle', message: '' });
          return;
        }
        if (errCode === 'not-allowed' || errCode === 'service-not-allowed') {
          setMicStatus({
            kind: 'error',
            message: 'মাইক্রোফোনের অনুমতি দেওয়া হয়নি — ব্রাউজার সেটিংস থেকে মাইক অনুমতি চালু করুন',
          });
        } else if (errCode === 'no-speech') {
          setMicStatus({
            kind: 'error',
            message: 'কোনো শব্দ শোনা যায়নি — আবার চেষ্টা করুন',
          });
        } else {
          setMicStatus({
            kind: 'error',
            message: 'মাইক্রোফোন বা নেটওয়ার্কে সমস্যা হয়েছে — আবার চেষ্টা করুন',
          });
        }
      };
      rec.onend = () => {
        if (recognitionRef.current === rec) {
          recognitionRef.current = null;
        }
        setIsListeningMic(false);
        setMicStatus((prev) => (prev.kind === 'listening' ? { kind: 'idle', message: '' } : prev));
      };
      rec.start();
    } catch {
      recognitionRef.current = null;
      setIsListeningMic(false);
      setMicStatus({
        kind: 'error',
        message: 'মাইক্রোফোন বা নেটওয়ার্কে সমস্যা হয়েছে — আবার চেষ্টা করুন',
      });
    }
  };

  const canGoPrev = index > 0 && !isSubmitting;
  const canGoNext = (isCompleted || (Boolean(validation?.passed) && !validation?.revealed)) && !isSubmitting;

  return (
    <div className="space-y-4">
      {/* Progress & Input Mode Switcher */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider [word-spacing:0.12em] text-[var(--secondary)]">
              Sentence {index + 1} of {total}
            </span>
            <span
              data-testid="bridge-completed-count"
              className="text-[10px] font-bold font-mono px-2 py-0.5 rounded-full bg-[var(--primary-subtle)] text-[var(--primary-text)]"
            >
              {completedIndices ? completedIndices.size : 0}/{total}
            </span>
          </div>

          <StoryAudioControls testIdPrefix="bridge-audio" />

          {!validation && (
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)]">
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                setInputMode('tiles');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                inputMode === 'tiles'
                  ? 'bg-[var(--primary)] text-white shadow-2xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <LayoutGrid className="w-3 h-3" />
              <span>Tiles</span>
            </button>
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                setInputMode('type');
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                inputMode === 'type'
                  ? 'bg-[var(--primary)] text-white shadow-2xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <Keyboard className="w-3 h-3" />
              <span>Type / Voice</span>
            </button>
          </div>
        )}
        </div>

        {/* Segmented Speaking Bridge Sentence Progress Bar */}
        <div
          data-testid="bridge-progress-segments"
          className="flex items-center gap-1.5"
          aria-label={`Speaking bridge progress: ${completedIndices ? completedIndices.size : 0} of ${total} completed`}
        >
          {Array.from({ length: total }).map((_, segIdx) => {
            const isFilled = Boolean(completedIndices?.has(segIdx));
            const isCurrent = segIdx === index;
            return (
              <div
                key={segIdx}
                data-segment-index={segIdx}
                data-filled={isFilled ? 'true' : 'false'}
                className={`h-2 flex-1 rounded-full ${
                  isFilled
                    ? 'bg-[var(--primary)]'
                    : isCurrent
                    ? 'bg-[var(--primary)]/35'
                    : 'bg-[var(--border)]'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Bengali Prompt Card */}
      <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] space-y-1.5">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] block font-bengali">
          বাংলা থেকে ইংরেজিতে অনুবাদ করুন
        </span>
        <p className="text-base sm:text-lg font-black font-bengali text-[var(--text)] leading-relaxed break-words">
          {conversion.prompt_bn}
        </p>
        {!validation && (
          <p
            data-testid="speaking-cue-prompt"
            className="text-xs font-bengali font-semibold text-[var(--primary-text)] pt-1 flex items-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span>বাক্যটি সাজাও ও জোরে উচ্চারণ করো</span>
          </p>
        )}
      </div>

      {/* Input Mode A: Offline Word Tiles */}
      {inputMode === 'tiles' && (
        <>
          <div className="space-y-1.5">
            <div className="min-h-[60px] p-3 rounded-2xl bg-[var(--bg)] border-2 border-dashed border-[var(--border)] flex flex-wrap gap-1.5 items-center content-start">
              {assembled.length === 0 ? (
                <span className="text-xs text-[var(--text-muted)] w-full text-center">
                  Tap tiles below in order to build the English sentence
                </span>
              ) : (
                assembled.map((tileObj) => (
                  <Tile
                    key={tileObj.id}
                    word={tileObj.word}
                    variant="placed"
                    disabled={!!validation}
                    onClick={() => removeTile(tileObj)}
                  />
                ))
              )}
            </div>
            {!validation && assembled.length > 0 && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--text-muted)] hover:text-[var(--text)] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset Tiles</span>
                </button>
              </div>
            )}
          </div>

          {!validation && (
            <div className="flex flex-wrap gap-2">
              {tiles.map((tileObj) => (
                <Tile
                  key={tileObj.id}
                  word={tileObj.word}
                  variant="bank"
                  onClick={() => placeTile(tileObj)}
                />
              ))}
            </div>
          )}
        </>
      )}

      {/* Input Mode B: Typing + Optional Browser Speech Recognition */}
      {inputMode === 'type' && !validation && (
        <div className="space-y-2">
          <div className="flex items-stretch gap-2">
            <input
              type="text"
              value={typedText}
              onChange={(e) => setTypedText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && currentAnswer) handleSubmit();
              }}
              placeholder="Type your English sentence..."
              className="selectable flex-1 min-w-0 px-4 py-3 rounded-2xl bg-[var(--bg)] border border-[var(--border)] text-sm font-medium text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--primary)]"
            />
            <button
              type="button"
              data-testid="bridge-mic-btn"
              onClick={handleVoiceMic}
              aria-pressed={isListeningMic}
              aria-label={isListeningMic ? 'Stop recording' : 'Speak English answer'}
              className={`px-3.5 rounded-2xl border flex items-center justify-center transition-all touch-target cursor-pointer ${
                isListeningMic
                  ? 'bg-[var(--primary)] border-[var(--primary)] text-white animate-pulse'
                  : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--primary-text)] hover:border-[var(--primary)]'
              }`}
              title={isListeningMic ? 'Stop recording' : 'Speak English answer'}
            >
              {isListeningMic ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          </div>
          {micStatus.message && (
            <p
              role={micStatus.kind === 'error' ? 'alert' : 'status'}
              data-testid="bridge-mic-status"
              data-mic-kind={micStatus.kind}
              className={`flex items-start gap-1.5 text-xs font-bengali font-semibold px-3 py-2 rounded-xl border ${
                micStatus.kind === 'error'
                  ? 'text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C]'
                  : micStatus.kind === 'unsupported'
                  ? 'text-[#6E3F0A] dark:text-[#F9DEC0] sepia:text-[#3B2F22] bg-[#FEF3E2] dark:bg-[#3D260D]/60 sepia:bg-[#EFE0B9] border-[#F0D4A8] dark:border-[#6B4416] sepia:border-[#D4BE92]'
                  : 'text-[var(--primary-text)] bg-[var(--primary-subtle)] border-[var(--border)] animate-pulse'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{micStatus.message}</span>
            </p>
          )}
        </div>
      )}

      {/* Hint Banner (supports explicit hint_bn/hint, required_keywords, or safe first-word fallback) */}
      {!validation && showHint && (() => {
        const explicitHint = conversion.hint_bn || conversion.hint || '';
        const keywords = (conversion.required_keywords || []).filter(Boolean);
        const firstWord = String(conversion.expected_en || '').trim().split(/\s+/)[0] || '';
        return (
          <div
            data-testid="bridge-hint-banner"
            className="p-3 rounded-2xl bg-[var(--primary-subtle)] border border-[var(--border)] text-xs text-[var(--text)] flex items-start gap-2"
          >
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <span className="font-bengali">
              {explicitHint ? (
                explicitHint
              ) : keywords.length > 0 ? (
                <>
                  গুরুত্বপূর্ণ শব্দ (Key words):{' '}
                  <span className="font-bold font-sans text-[var(--primary-text)]">
                    {keywords.join(', ')}
                  </span>
                </>
              ) : (
                <>
                  শুরু করো এই শব্দ দিয়ে:{' '}
                  <span className="font-bold font-sans text-[var(--primary-text)]">
                    {firstWord}…
                  </span>
                </>
              )}
            </span>
          </div>
        );
      })()}

      {/* Result Feedback Panel */}
      <AnimatePresence mode="wait">
        {validation && (
          <motion.div
            key={validation.revealed ? 'revealed' : validation.passed ? 'passed' : 'failed'}
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 rounded-2xl border space-y-3 ${
              validation.revealed
                ? 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text)]'
                : validation.passed
                ? 'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22]'
                : 'bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {validation.revealed ? (
                <Eye className="w-5 h-5 shrink-0 mt-0.5 text-[var(--primary-text)]" />
              ) : validation.passed ? (
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1.5 flex-1 min-w-0 text-left">
                {validation.passed || validation.revealed ? (
                  <>
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <p className="text-sm font-black">
                        {validation.revealed
                          ? 'Answer Shown • উত্তর দেখানো হয়েছে'
                          : validation.matchType === 'fuzzy'
                          ? 'Natural! Close enough ✓'
                          : 'Excellent! ✓'}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          sfxService.playTap();
                          ttsService.toggleSpeak(conversion.expected_en, `bridge_model_${index}`, { userInitiated: true });
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/75 dark:bg-black/25 sepia:bg-[#FBF6E9]/85 hover:opacity-85 text-xs font-bold cursor-pointer"
                        title="Listen to model answer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[var(--text)] break-words">
                      {conversion.expected_en}
                    </p>
                    {validation.passed && !validation.revealed && (
                      <p
                        data-testid="speaking-cue-passed"
                        className="text-xs font-bengali font-semibold text-[var(--primary-text)] pt-0.5"
                      >
                        চমৎকার! এবার বাক্যটি জোরে একবার বলো এবং অডিও মিলিয়ে নাও
                      </p>
                    )}
                    {(() => {
                      const validVariants = (conversion.accepted_variants || []).filter(
                        (v) => typeof v === 'string' && v.trim().length > 0
                      );
                      return validVariants.length > 0 ? (
                        <p className="text-[11px] text-[var(--text-muted)] break-words">
                          Also natural: {validVariants.join(' • ')}
                        </p>
                      ) : null;
                    })()}
                  </>
                ) : (
                  <>
                    <p className="text-sm font-black">
                      {validation.missingKeywords?.length > 0
                        ? `Missing key word(s): ${validation.missingKeywords.join(', ')}`
                        : validation.tooShort
                        ? 'Build the full sentence, not just key words'
                        : 'Sentence order needs another try'}
                    </p>

                    {/* Immediate Correct Answer Box inside Wrong Feedback */}
                    <div className="p-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] space-y-1.5 text-[var(--text)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary-text)]">
                          Correct Answer
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            sfxService.playTap();
                            ttsService.speak(conversion.expected_en);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--primary-subtle)] text-[var(--primary-text)] text-xs font-bold hover:opacity-85 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Listen</span>
                        </button>
                      </div>
                      <p className="text-xs sm:text-sm font-bold text-[var(--text)] break-words">
                        {conversion.expected_en}
                      </p>
                      {(() => {
                        const validVariants = (conversion.accepted_variants || []).filter(
                          (v) => typeof v === 'string' && v.trim().length > 0
                        );
                        return validVariants.length > 0 ? (
                          <p className="text-[11px] text-[var(--text-muted)] break-words">
                            Also natural: {validVariants.join(' • ')}
                          </p>
                        ) : null;
                      })()}
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-1">
        {!validation ? (
          <>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!currentAnswer}
              className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-40 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm touch-target cursor-pointer disabled:cursor-not-allowed transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Check Answer</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  setShowHint((prev) => !prev);
                }}
                className="py-2.5 px-3 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-bold flex items-center justify-center gap-1.5 touch-target cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
              </button>

              <button
                type="button"
                onClick={handleShowAnswer}
                className="py-2.5 px-3 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] text-xs font-bold flex items-center justify-center gap-1.5 touch-target cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Show Answer</span>
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-2">
            {validation.revealed ? (
              <div className="space-y-1.5">
                <button
                  type="button"
                  onClick={handleRetry}
                  disabled={isSubmitting}
                  className="w-full py-3 px-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--text)] font-bold text-sm flex items-center justify-center gap-2 touch-target cursor-pointer transition-all"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Hide Answer &amp; Try Again</span>
                </button>
                <p className="text-xs font-bengali text-[var(--text-muted)] text-center">
                  উত্তর দেখেছেন — পরের বাক্যে যেতে আগে উত্তর লুকিয়ে নিজে সমাধান করুন।
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleRetry}
                disabled={isSubmitting}
                className="w-full py-3 px-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--text)] font-bold text-sm flex items-center justify-center gap-2 touch-target cursor-pointer transition-all"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{validation.passed ? 'Practice Again' : 'Try Again'}</span>
              </button>
            )}
          </div>
        )}

        {/* Back / Forward Sentence Navigation */}
        <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-[var(--border-light)]">
          <button
            type="button"
            disabled={!canGoPrev}
            onClick={() => {
              if (!canGoPrev) return;
              sfxService.playTap();
              onPrev();
            }}
            className="py-3 px-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)] disabled:opacity-40 text-[var(--text)] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 touch-target cursor-pointer disabled:cursor-not-allowed transition-all"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!canGoNext}
            onClick={() => {
              if (!canGoNext) return;
              sfxService.playTap();
              onNext();
            }}
            title={!canGoNext ? 'Complete this sentence to continue' : undefined}
            className="py-3 px-4 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] disabled:opacity-45 disabled:bg-[var(--surface-hover)] disabled:text-[var(--text-muted)] disabled:border disabled:border-[var(--border)] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm disabled:shadow-none touch-target cursor-pointer disabled:cursor-not-allowed transition-all"
          >
            {!canGoNext && !isSubmitting && <Lock className="w-3.5 h-3.5 shrink-0" />}
            <span>
              {isSubmitting
                ? 'Saving...'
                : isLast
                ? 'Finish Speaking Bridge'
                : 'Next Sentence'}
            </span>
            {canGoNext && !isSubmitting && <ArrowRight className="w-4 h-4 shrink-0" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function ConversionBridgeStage({ story, onFinish, isSubmitting, onAllPassedChange }) {
  const [conversionIndex, setConversionIndex] = useState(0);
  const [completedIndices, setCompletedIndices] = useState(() => new Set());
  const [passedIndices, setPassedIndices] = useState(() => new Set());
  const [attemptsByIndex, setAttemptsByIndex] = useState({});
  const conversions = story?.conversions || [];

  if (conversions.length === 0) {
    return (
      <div className="p-6 lg:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md flex flex-col items-center justify-center gap-4 py-14 text-center">
        <Mic className="w-12 h-12 text-[var(--text-muted)]" />
        <p className="text-sm text-[var(--text-muted)]">No speaking sentences found for this story.</p>
        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            onFinish();
          }}
          className="px-5 py-3 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-bold touch-target cursor-pointer"
        >
          Finish Speaking Bridge
        </button>
      </div>
    );
  }

  const isLast = conversionIndex >= conversions.length - 1;

  const handleSaveAttempt = (idx, payload) => {
    setAttemptsByIndex((prev) => ({ ...prev, [idx]: payload }));
    if (payload.passedAnswer) {
      const nextPassed = new Set(passedIndices);
      nextPassed.add(idx);
      setPassedIndices(nextPassed);
      setCompletedIndices((prev) => {
        const next = new Set(prev);
        next.add(idx);
        return next;
      });
      if (onAllPassedChange) {
        onAllPassedChange(conversions.length > 0 && nextPassed.size >= conversions.length);
      }
    } else if (payload.validation?.revealed && !passedIndices.has(idx)) {
      // Ensure revealing an answer never marks the sentence completed/unlocked
      setCompletedIndices((prev) => {
        const next = new Set(prev);
        next.delete(idx);
        return next;
      });
      if (onAllPassedChange) onAllPassedChange(false);
    }
  };

  const handleClearRevealed = (idx) => {
    setAttemptsByIndex((prev) => {
      const next = { ...prev };
      delete next[idx];
      return next;
    });
    if (!passedIndices.has(idx)) {
      setCompletedIndices((prev) => {
        const next = new Set(prev);
        next.delete(idx);
        return next;
      });
    }
  };

  const handlePrev = () => {
    if (conversionIndex > 0) {
      setConversionIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (!completedIndices.has(conversionIndex)) return;
    if (!isLast) {
      setConversionIndex((prev) => prev + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="p-5 sm:p-6 md:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md space-y-5 md:space-y-6">
      <div className="space-y-1">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--secondary)] block">
          BN → EN Speaking Bridge
        </span>
        {story?.episode_title_en && (
          <p className="text-xs font-semibold text-[var(--primary-text)] leading-snug">
            {story.episode_title_en}
          </p>
        )}
        <h2 className="text-lg sm:text-xl font-black text-[var(--text)]">
          Speak &amp; Build Natural English
        </h2>
        <p className="text-xs text-[var(--text-muted)]">
          Assemble the Bengali sentence into everyday spoken English using learned words.
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={conversionIndex}
          initial={false}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.12 }}
        >
          <ConversionExercise
            conversion={conversions[conversionIndex]}
            index={conversionIndex}
            total={conversions.length}
            savedAttempt={attemptsByIndex[conversionIndex]}
            isCompleted={completedIndices.has(conversionIndex)}
            completedIndices={completedIndices}
            onSaveAttempt={handleSaveAttempt}
            onClearRevealed={handleClearRevealed}
            onPrev={handlePrev}
            onNext={handleNext}
            isLast={isLast}
            isSubmitting={isSubmitting}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ─── Completion Screen ────────────────────────────────────────── */

function CompletionScreen({
  unitId,
  story,
  isCapstone,
  capstoneIndex,
  earnedXP,
  isReplay,
  showBengaliAssist,
  showCheers,
  nextTarget,
  returnTo,
  onGoHome,
  onNextBatch,
}) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, scale: 1 }}
      className="p-6 md:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md text-center space-y-6"
    >
      <div className="w-20 h-20 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto shadow-sm">
        <Trophy className="w-10 h-10" />
      </div>

      <div className="space-y-1.5">
        {isReplay ? (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-semibold text-[var(--text-muted)]">
            <span>Practice Replay • Already Completed (+0 XP)</span>
          </div>
        ) : (
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--secondary)] block">
            {isCapstone
              ? 'Full-Unit Capstone Complete'
              : 'Story & Speaking Bridge Complete'}
          </span>
        )}
        <h2 className="text-2xl font-black text-[var(--text)]">
          {isReplay
            ? 'Great Story Review!'
            : showCheers
            ? 'Bridge Completed! 🎉'
            : 'Bridge Complete'}
        </h2>
        {showBengaliAssist && (
          <p className="text-xs sm:text-sm text-[var(--text-muted)] font-bengali">
            {isReplay
              ? 'আপনি পুনরায় গল্প এবং বাক্য অনুশীলন সম্পন্ন করেছেন।'
              : isCapstone
              ? 'অভিনন্দন! আপনি ইউনিটের ২০টি শব্দের পূর্ণাঙ্গ গল্প অনুশীলন সম্পন্ন করেছেন।'
              : 'আপনি বাস্তব গল্পের মাধ্যমে ৫টি নতুন শব্দের ব্যবহার অনুশীলন সম্পন্ন করেছেন।'}
          </p>
        )}
        {story?.episode_title_en && (
          <p className="text-xs font-bold text-[var(--primary-text)]">{story.episode_title_en}</p>
        )}
      </div>

      {/* XP Card */}
      <div className="max-w-xs mx-auto p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] text-center">
        <span className="block text-2xl font-black text-[var(--primary-text)] font-mono">
          +{earnedXP}
        </span>
        <span className="text-[11px] font-semibold text-[var(--text-muted)]">
          {isReplay
            ? 'XP (Story Replay)'
            : isCapstone
            ? 'Capstone Bonus XP Earned'
            : 'Story Bonus XP Earned'}
        </span>
      </div>

      <div className="space-y-2.5 pt-1 max-w-xl mx-auto">
        {isCapstone && capstoneIndex === 0 && (
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate(`/story/${unitId}/capstone/1`, {
                state: returnTo ? { returnTo } : undefined,
              });
            }}
            className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm touch-target cursor-pointer transition-all"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Full-Unit Story 2 (+40 XP)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        {(!isCapstone || capstoneIndex === 1) && nextTarget && (
          <button
            type="button"
            onClick={onNextBatch}
            className="w-full py-3.5 px-5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm touch-target cursor-pointer transition-all"
          >
            <span>{isCapstone ? 'Continue to Next Unit' : 'Continue to Next Batch'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            navigate('/stories');
          }}
          className="w-full py-3 px-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:bg-[var(--surface)] text-[var(--text)] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 touch-target cursor-pointer transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Browse All Stories</span>
        </button>

        <button
          type="button"
          onClick={onGoHome}
          className="w-full py-3 px-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:bg-[var(--surface)] text-[var(--text)] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 touch-target cursor-pointer transition-all"
        >
          <Home className="w-4 h-4" />
          <span>Return to Learning Roadmap</span>
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Direct URL Locked Story Guard ────────────────────────────── */

function LockedStoryGuard({
  unit,
  isCapstone,
  capstoneIndex,
  batchIndex,
  unitProgress,
  onStartVocabulary,
  onBackToStories,
}) {
  const unitNum = unit.unitNumber || unit.unit_num || 1;
  const requiredBatchIdx = isCapstone ? unitProgress.nextIncompleteBatchIndex : batchIndex;

  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      data-testid="locked-story-guard"
      className="w-full max-w-2xl mx-auto p-6 sm:p-8 lg:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-md text-center space-y-5"
    >
      <div className="w-16 h-16 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto">
        <Lock className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--secondary)]">
            {isCapstone ? `Unit Story ${capstoneIndex + 1} Locked` : `Batch ${batchIndex + 1} Story Locked`}
          </span>
          <div className="flex items-center gap-2 shrink-0">
          <ThemeSwitcher variant="reader" testIdPrefix="reader-theme" />
          <CEFRBadge level={unit.level} size="xs" />
        </div>
        </div>
        <h2 className="text-xl sm:text-2xl font-black font-bengali text-[var(--text)]">
          এই গল্পটি এখনো লক করা আছে
        </h2>
        <p className="text-xs sm:text-sm font-bengali text-[var(--text-muted)] leading-relaxed max-w-md mx-auto">
          {isCapstone
            ? `${unitProgress.completedCount}/4 ব্যাচ সম্পন্ন — সব ৪টি ব্যাচ শেষ করুন।`
            : `আগে Unit ${unitNum} • Batch ${batchIndex + 1} ভোকাবুলারি শেষ করুন।`}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto pt-1">
        <button
          type="button"
          onClick={() => onStartVocabulary(requiredBatchIdx)}
          className="w-full py-3 px-4 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm touch-target cursor-pointer transition-all"
        >
          <span>Start Vocabulary Batch</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onBackToStories}
          className="w-full py-3 px-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--text)] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 touch-target cursor-pointer transition-all"
        >
          <BookOpen className="w-4 h-4 text-[var(--primary-text)]" />
          <span>Back to Stories</span>
        </button>
      </div>
    </motion.div>
  );
}

/* ─── Inner Session Container (Keyed per unitId + batch/capstone) ─── */

function StoryBridgeContent({ unitId, batchIndex, isCapstone, capstoneIndex }) {
  const navigate = useNavigate();
  const location = useLocation();
  const rawReturnTo = location.state?.returnTo;
  const returnTo =
    typeof rawReturnTo === 'string' && rawReturnTo.startsWith('/') && !rawReturnTo.startsWith('//')
      ? rawReturnTo
      : null;
  const unit = vocabService.getUnitById(unitId);
  const unitWords = useMemo(
    () => (isCapstone ? vocabService.getWordsForUnit(unitId) : vocabService.getWordsForBatch(unitId, batchIndex)),
    [unitId, batchIndex, isCapstone]
  );

  const [story, setStory] = useState(null);
  const [completedBatches, setCompletedBatches] = useState([]);
  const [loading, setLoading] = useState(() => Boolean(unit));
  const [pageStage, setPageStage] = useState('story'); // 'story' | 'bridge' | 'done'
  const [earnedXP, setEarnedXP] = useState(0);
  const [isReplay, setIsReplay] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [allBridgePassed, setAllBridgePassed] = useState(false);
  const finalizingRef = useRef(false);

  useEffect(() => {
    if (!unit) return;
    let active = true;
    const loader = isCapstone
      ? getUnitCapstoneStory(unitId, capstoneIndex, unit.level)
      : vocabService.getStoryForBatch(unit.level, unitId, batchIndex);

    Promise.all([loader, storageService.getCompletedBatches()])
      .then(([loadedStory, doneBatches]) => {
        if (active) {
          setStory(loadedStory);
          setCompletedBatches(Array.isArray(doneBatches) ? doneBatches : []);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [unit, unitId, batchIndex, isCapstone, capstoneIndex]);

  const nextTarget = useMemo(() => {
    if (!unit) return null;
    if (!isCapstone && batchIndex + 1 < 4) {
      return { unitId: unit.id, batchIndex: batchIndex + 1 };
    }
    const allUnits = vocabService.getAllUnits();
    const idx = allUnits.findIndex((u) => u.id === unit.id);
    if (idx >= 0 && idx + 1 < allUnits.length) {
      return { unitId: allUnits[idx + 1].id, batchIndex: 0 };
    }
    return null;
  }, [unit, batchIndex, isCapstone]);

  const finalizeStory = useCallback(async () => {
    if (finalizingRef.current) return;
    finalizingRef.current = true;
    setIsSubmitting(true);

    const rewardXP = isCapstone ? CAPSTONE_BRIDGE_XP : STORY_BRIDGE_XP;

    try {
      const alreadyDone = isCapstone
        ? await storageService.isCapstoneCompleted(unitId, capstoneIndex)
        : await storageService.isStoryCompleted(unitId, batchIndex);

      if (alreadyDone) {
        setIsReplay(true);
        setEarnedXP(0);
        await storageService.recordStudiedWordCount(0);
      } else {
        setIsReplay(false);
        setEarnedXP(rewardXP);
        if (isCapstone) {
          await storageService.markCapstoneCompleted(unitId, capstoneIndex);
        } else {
          await storageService.markStoryCompleted(unitId, batchIndex);
        }
        await storageService.recordStudiedWordCount(0);
        await storageService.addXP(rewardXP);
      }
    } catch (err) {
      console.warn('Story completion save error:', err);
    } finally {
      finalizingRef.current = false;
      setIsSubmitting(false);
      sfxService.playComplete();
      setPageStage('done');
    }
  }, [isCapstone, unitId, batchIndex, capstoneIndex]);

  const goBackToOrigin = () => {
    sfxService.playTap();
    ttsService.cancel();
    if (returnTo) {
      navigate(returnTo);
    } else if (window.history.length > 1 && window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate('/stories');
    }
  };

  const goHome = goBackToOrigin;

  const goNextBatch = () => {
    if (!nextTarget) {
      goBackToOrigin();
      return;
    }
    sfxService.playTap();
    navigate(`/learn/${nextTarget.unitId}/${nextTarget.batchIndex}`, {
      state: returnTo ? { returnTo } : undefined,
    });
  };

  if (!unit) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <p className="text-sm font-bold text-[var(--text)]">Unit not found.</p>
          <button
            type="button"
            onClick={goHome}
            className="px-4 py-2 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold touch-target cursor-pointer"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-[var(--bg)]">
        <div className="w-8 h-8 border-2 border-[var(--primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const stageNames = ['story', 'bridge', 'done'];
  const currentIdx = stageNames.indexOf(pageStage);
  const prefs = storageService.getPreferencesSync();
  const showBengaliAssist = prefs.bengaliAssist !== false;
  const showCheers = prefs.motivationalCheers !== false;

  const isGatedUnit = isStoryLevelAvailable(unit.level);
  const unitProgress = getUnitBatchProgress(unit.id, completedBatches);
  const isStoryUnlocked = !isGatedUnit
    ? true
    : isCapstone
    ? isCapstoneStoryUnlocked(unit.id, completedBatches)
    : isBatchStoryUnlocked(unit.id, batchIndex, completedBatches);
  const isLocked = isGatedUnit && !isStoryUnlocked;

  return (
    <div className="min-h-[100dvh] bg-[var(--bg)] text-[var(--text)] flex flex-col p-4 md:px-6 lg:px-8 md:py-6 pb-12 overflow-x-hidden overflow-y-auto">
      {/* Top Bar */}
      <div
        data-testid="story-top-bar"
        className="w-full max-w-5xl mx-auto md:px-6 flex items-center justify-between gap-3 md:gap-6 mb-5 md:mb-7"
      >
        <button
          type="button"
          data-testid="story-back-btn"
          onClick={goBackToOrigin}
          className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
          title="ফিরে যান"
          aria-label="ফিরে যান"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Stage progress bars */}
        <div
          data-testid="story-stage-bars"
          className="flex-1 flex items-center gap-1.5 md:gap-2.5"
        >
          {stageNames.map((s, i) => {
            const isStageFilled =
              !isLocked && (i <= currentIdx || (pageStage === 'bridge' && allBridgePassed));
            return (
              <div
                key={s}
                data-filled={isStageFilled ? 'true' : 'false'}
                className={`h-2 flex-1 rounded-full ${
                  isStageFilled ? 'bg-[var(--primary)]' : 'bg-[var(--border)]'
                }`}
              />
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeSwitcher variant="reader" testIdPrefix="reader-theme" />
          <CEFRBadge level={unit.level} size="xs" />
        </div>
      </div>

      {/* Main Content */}
      <div
        data-testid="story-main-container"
        className="flex-1 w-full max-w-4xl mx-auto flex flex-col justify-start md:justify-center"
      >
        {isLocked ? (
          <LockedStoryGuard
            unit={unit}
            isCapstone={isCapstone}
            capstoneIndex={capstoneIndex}
            batchIndex={batchIndex}
            unitProgress={unitProgress}
            onStartVocabulary={(targetBatchIdx) => {
              sfxService.playTap();
              navigate(`/learn/${unit.id}/${targetBatchIdx}`, {
                state: returnTo ? { returnTo } : undefined,
              });
            }}
            onBackToStories={goBackToOrigin}
          />
        ) : (
          <AnimatePresence mode="wait">
          {pageStage === 'story' && (
            <motion.div
              key="story"
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.1 }}
            >
              <StoryReaderStage
                story={story}
                unit={unit}
                unitWords={unitWords}
                isCapstone={isCapstone}
                capstoneIndex={capstoneIndex}
                showBengaliAssist={showBengaliAssist}
                onContinue={() => {
                  if (story?.conversions?.length) {
                    setPageStage('bridge');
                  } else {
                    finalizeStory();
                  }
                }}
              />
            </motion.div>
          )}

          {pageStage === 'bridge' && (
            <motion.div
              key="bridge"
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.1 }}
            >
              <ConversionBridgeStage
                story={story}
                onFinish={finalizeStory}
                isSubmitting={isSubmitting}
                onAllPassedChange={setAllBridgePassed}
              />
            </motion.div>
          )}

          {pageStage === 'done' && (
            <motion.div
              key="done"
              initial={false}
              animate={{ opacity: 1 }}
            >
              <CompletionScreen
                unitId={unitId}
                story={story}
                isCapstone={isCapstone}
                capstoneIndex={capstoneIndex}
                earnedXP={earnedXP}
                isReplay={isReplay}
                showBengaliAssist={showBengaliAssist}
                showCheers={showCheers}
                nextTarget={nextTarget}
                returnTo={returnTo}
                onGoHome={goHome}
                onNextBatch={goNextBatch}
              />
            </motion.div>
          )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

/* ─── Main Page Wrapper ────────────────────────────────────────── */

export function StoryBridgePage() {
  const { unitId, batchIndex: rawBatchIndex, capstoneIndex: rawCapstoneIndex } = useParams();
  const isCapstone = rawCapstoneIndex !== undefined;
  const batchIndex = parseInt(rawBatchIndex || '0', 10);
  const capstoneIndex = parseInt(rawCapstoneIndex || '0', 10);

  return (
    <StoryBridgeContent
      key={`${unitId}_${isCapstone ? `c${capstoneIndex}` : `b${batchIndex}`}`}
      unitId={unitId}
      batchIndex={batchIndex}
      isCapstone={isCapstone}
      capstoneIndex={capstoneIndex}
    />
  );
}
