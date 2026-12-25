import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, HelpCircle, Check, Sparkles, BookOpen } from 'lucide-react';
import { MILESTONES_26, getMilestoneProgress } from '../../constants/milestones';
import { MilestoneMedal } from '../common/MilestoneMedal';
import { ProgressBar } from '../common/ProgressBar';
import { sfxService } from '../../services/sfxService';

export function MilestonesModal({ isOpen, onClose, wordsCount = 0 }) {
  const [showHelp, setShowHelp] = useState(false);

  const progress = getMilestoneProgress(wordsCount);
  const current = progress.current;
  const next = progress.next;
  const termsCollected = progress.termsCollected;

  if (!isOpen) return null;

  const handleClose = () => {
    sfxService.playTap();
    onClose();
  };

  const toggleHelp = () => {
    sfxService.playTap();
    setShowHelp((prev) => !prev);
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="milestones-modal-title"
        className="fixed inset-0 z-50 bg-[var(--bg)] text-[var(--text)] overflow-y-auto select-none"
      >
        {/* ─── Top Action Bar (Sticky) ─── */}
        <header className="sticky top-0 z-30 bg-[var(--bg)]/95 backdrop-blur-md border-b border-[var(--border-light)] transition-colors">
          <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
            <button
              type="button"
              onClick={handleClose}
              className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface-hover)] flex items-center justify-center transition-all touch-target cursor-pointer shadow-2xs"
              title="Close"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 id="milestones-modal-title" className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Milestones
            </h2>

            <button
              type="button"
              onClick={toggleHelp}
              className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all touch-target cursor-pointer shadow-2xs ${
                showHelp
                  ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface-hover)]'
              }`}
              title="About Milestones"
              aria-label="About Milestones"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* ─── Help Popover Modal / Banner ─── */}
        {showHelp && (
          <div className="max-w-2xl mx-auto px-4 pt-3">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-4 lg:p-5 rounded-2xl bg-[var(--surface)] border border-[var(--primary)]/30 shadow-md space-y-2 relative"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--primary-text)]">
                <BookOpen className="w-4 h-4" />
                <span>How do Milestones work?</span>
              </div>
              <p className="text-xs text-[var(--text)] leading-relaxed">
                Your journey through VocabFlow's 4,000 spoken English words is divided into 26 progressive milestones. As you learn new terms in micro-batches and master them through spaced repetition (SRS), your numbered medallion evolves across 6 distinct tiers: Foundation (1–6), Explorer (7–12), Builder (13–17), Scholar (18–20), Fluent (21–25), and English Master (26).
              </p>
              <p className="text-[11px] text-[var(--text-muted)] font-bengali leading-relaxed pt-1 border-t border-[var(--border-light)]">
                ৪,০০০ শব্দের সামগ্রিক ইংরেজি শেখার যাত্রায় আপনার অগ্রগতি ২৬টি ধাপে ভাগ করা হয়েছে। নতুন শব্দ শেখার সাথে সাথে আপনার মেডেলটি ব্রোঞ্জ ও সিলভার থেকে শুরু করে রয়্যাল ব্লু ও মাস্টার ক্রাউন পর্যন্ত উন্নীত হবে।
              </p>
            </motion.div>
          </div>
        )}

        <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
          {/* ─── Centered Hero Section (Drops Style) ─── */}
          <div className="text-center space-y-2 pt-2 pb-2">
            <div className="flex justify-center my-2">
              <MilestoneMedal number={current.number} unlocked size="lg" />
            </div>

            <h1 className="text-2xl lg:text-3xl font-black text-[var(--text)] tracking-tight">
              English
            </h1>

            <p className="text-xs lg:text-sm font-bold text-[var(--text-muted)] uppercase tracking-wider font-mono">
              Milestone {current.number}
            </p>

            <div className="pt-2">
              <span className="block text-4xl lg:text-5xl font-black text-[var(--text)] font-mono tracking-tight">
                {termsCollected}
              </span>
              <span className="text-xs lg:text-sm font-semibold text-[var(--text-muted)]">
                Terms collected
              </span>
            </div>
          </div>

          {/* ─── Wide Next Milestone Card ─── */}
          <div className="p-4 lg:p-5 rounded-2xl bg-[var(--surface)] border border-[var(--border)] shadow-xs space-y-3">
            <div className="flex items-center justify-between text-xs lg:text-sm">
              <span className="font-bold text-[var(--text)]">
                Next milestone: {next ? next.title : 'Complete'}
              </span>
              <span className="font-bold text-[var(--primary-text)] font-mono">
                {progress.percentToNext}%
              </span>
            </div>

            <ProgressBar
              value={progress.percentToNext}
              max={100}
              color="primary"
              height="h-2.5"
            />

            <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
              {next ? (
                <>
                  <span>
                    Progress to M{next.number}: {termsCollected} / {next.target.toLocaleString()} {next.target === 1 ? 'word' : 'words'}
                  </span>
                  <span className="font-mono font-semibold text-[var(--primary-text)]">
                    {progress.wordsRemaining} {progress.wordsRemaining === 1 ? 'word' : 'words'} remaining
                  </span>
                </>
              ) : (
                <div className="flex items-center gap-1.5 font-bold text-[var(--primary-text)] mx-auto">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>All 4,000 words collected! Ultimate English Maestro!</span>
                </div>
              )}
            </div>
          </div>

          {/* ─── Clean 26-Stage List (Drops Hairline Dividers) ─── */}
          <div className="space-y-1 pt-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] block px-1 mb-2">
              All 26 Milestones
            </span>

            <div className="divide-y divide-[var(--border-light)] border-t border-b border-[var(--border-light)]">
              {MILESTONES_26.map((m) => {
                const isUnlocked = termsCollected >= m.target;
                const isCurrent = current.number === m.number;

                return (
                  <div
                    key={m.number}
                    className={`flex items-center justify-between py-3.5 px-2 transition-colors ${
                      isCurrent
                        ? 'bg-[var(--surface-hover)]/70'
                        : 'hover:bg-[var(--surface-hover)]/40'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <MilestoneMedal
                        number={m.number}
                        unlocked={isUnlocked}
                        size="md"
                      />

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4
                            className={`text-sm lg:text-base font-bold truncate ${
                              isUnlocked ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            Milestone {m.number} • {m.target.toLocaleString()} {m.target === 1 ? 'word' : 'words'}
                          </h4>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full bg-[var(--primary)] text-white text-[10px] font-black uppercase tracking-wider shrink-0">
                              Current
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-[var(--text-muted)] font-bengali">
                          {m.titleBn} • {m.target.toLocaleString()}টি শব্দ
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 pl-3">
                      {isUnlocked ? (
                        <div className="w-7 h-7 rounded-full bg-[#EDF1F7] dark:bg-[#1E2B3D] text-[#1B365D] dark:text-[#D6E4F5] flex items-center justify-center">
                          <Check className="w-4 h-4 stroke-[2.5]" />
                        </div>
                      ) : (
                        <span className="text-xs font-mono font-medium text-[var(--text-muted)]">
                          {m.target - termsCollected} left
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </AnimatePresence>
  );
}
