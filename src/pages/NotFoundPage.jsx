import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';
import { sfxService } from '../services/sfxService';

export function NotFoundPage() {
  return (
    <div
      data-testid="not-found-page"
      className="flex-1 flex items-center justify-center w-full max-w-lg mx-auto py-12 px-4"
    >
      <div className="w-full rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-[var(--card-shadow)] p-7 sm:p-9 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="inline-block text-xs font-mono font-bold uppercase tracking-widest text-[var(--primary-text)] bg-[var(--primary-subtle)] px-3 py-1 rounded-full">
            404 • Not Found
          </span>
          <h1 className="text-xl sm:text-2xl font-black font-bengali text-[var(--text)] tracking-tight leading-snug">
            ৪০৪ • পেজটি পাওয়া যায়নি
          </h1>
          <p className="text-xs sm:text-sm font-bengali text-[var(--text-muted)] leading-relaxed max-w-sm mx-auto">
            আপনি যে ঠিকানাটি খুলেছেন সেটি এখন এখানে নেই বা লিংকটি সঠিক নয়। আবার শেখা শুরু করতে নিচের বাটনে ট্যাপ করুন।
          </p>
        </div>

        <div className="pt-1">
          <Link
            to="/home"
            data-testid="not-found-home-btn"
            onClick={() => sfxService.playTap()}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white sepia:text-[#FFFDF7] text-sm font-bold font-bengali shadow-sm transition-all active:scale-[0.98] touch-target"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>হোমে ফিরে যান</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
