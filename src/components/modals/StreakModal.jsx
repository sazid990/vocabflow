import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Flame, Zap, Calendar as CalendarIcon, ShieldCheck } from 'lucide-react';
import { getLocalDateString } from '../../services/storageService';
import { sfxService } from '../../services/sfxService';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTH_NAMES_BN = [
  'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
  'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
];
const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function getMonthCalendarData(studyDates, rescuedDates) {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const todayStr = getLocalDateString();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = (new Date(currentYear, currentMonth, 1).getDay() + 6) % 7;

  const days = [];
  for (let i = 0; i < firstDayOfWeek; i++) {
    days.push({ empty: true, key: `empty-${i}` });
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isPast = dateStr < todayStr;
    const isToday = dateStr === todayStr;
    const isActive = studyDates.has(dateStr);
    const isRescued = rescuedDates.has(dateStr);

    days.push({
      empty: false,
      dayNum: d,
      dateStr,
      isPast,
      isToday,
      isActive,
      isRescued,
      key: dateStr,
    });
  }

  return { currentYear, currentMonth, days };
}

export function StreakModal({ isOpen, onClose, userStats = {} }) {
  const studyDatesRaw = userStats?.studyDates;
  const rescuedDatesRaw = userStats?.rescuedDates;

  const studyDates = useMemo(
    () => new Set(Array.isArray(studyDatesRaw) ? studyDatesRaw : []),
    [studyDatesRaw]
  );
  const rescuedDates = useMemo(
    () => new Set(Array.isArray(rescuedDatesRaw) ? rescuedDatesRaw : []),
    [rescuedDatesRaw]
  );
  const calendarData = useMemo(() => getMonthCalendarData(studyDates, rescuedDates), [studyDates, rescuedDates]);

  const currentStreak = userStats?.streak ?? 0;
  const longestStreak = userStats?.longestStreak ?? currentStreak;
  const rescuesAvailable = userStats?.rescuesAvailable ?? 1;

  const handleClose = () => {
    sfxService.playTap();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="w-full max-w-lg rounded-3xl bg-[var(--surface)] border border-[var(--border)] shadow-2xl p-6 lg:p-7 space-y-6 max-h-[90vh] flex flex-col my-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#FEF3E2] dark:bg-[#3D260D]/60 border border-[#F0D4A8] dark:border-[#6B4416] text-[#D97706] flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5 fill-[#D97706]" />
              </div>
              <div>
                <h2 className="text-base lg:text-lg font-black text-[var(--text)] tracking-tight">
                  Learning Streak
                </h2>
                <p className="text-xs text-[var(--text-muted)] font-bengali">
                  ধারাবাহিকতা ও ফ্রি রেসকিউ ক্যালেন্ডার
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="p-2 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] transition-all touch-target cursor-pointer"
              title="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Streak Top Stats Card */}
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#FEF3E2] to-[var(--surface)] dark:from-[#3D260D]/40 dark:to-[var(--surface)] border border-[#F0D4A8] dark:border-[#6B4416] text-center space-y-0.5">
              <span className="text-2xl lg:text-3xl font-black text-[#D97706] font-mono flex items-center justify-center gap-1.5">
                <Flame className="w-6 h-6 fill-[#D97706]" />
                {currentStreak}
              </span>
              <span className="text-xs font-bold text-[var(--text)] block">Current Streak</span>
              <span className="text-[10px] text-[var(--text-muted)] font-bengali">দিনের ধারাবাহিকতা</span>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-center space-y-0.5">
              <span className="text-2xl lg:text-3xl font-black text-[var(--primary-text)] font-mono block">
                {longestStreak}
              </span>
              <span className="text-xs font-bold text-[var(--text)] block">Best Record</span>
              <span className="text-[10px] text-[var(--text-muted)] font-bengali">সর্বোচ্চ ধারাবাহিকতা</span>
            </div>
          </div>

          {/* Monthly Calendar View */}
          <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] space-y-3 shrink-0">
            <div className="flex items-center justify-between text-xs font-bold text-[var(--text)]">
              <div className="flex items-center gap-1.5">
                <CalendarIcon className="w-4 h-4 text-[var(--primary-text)]" />
                <span>
                  {MONTH_NAMES[calendarData.currentMonth]} {calendarData.currentYear}
                </span>
                <span className="font-bengali text-[var(--text-muted)] font-normal">
                  ({MONTH_NAMES_BN[calendarData.currentMonth]})
                </span>
              </div>
              <span className="text-[11px] font-semibold text-[var(--text-muted)] font-mono">
                {studyDates.size} active days
              </span>
            </div>

            {/* Weekday Labels */}
            <div className="grid grid-cols-7 gap-1 text-center">
              {WEEKDAYS.map((w, idx) => (
                <span key={idx} className="text-[11px] font-bold text-[var(--text-muted)]">
                  {w}
                </span>
              ))}
            </div>

            {/* Day Cells Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarData.days.map((cell) => {
                if (cell.empty) {
                  return <div key={cell.key} className="h-8 lg:h-9" />;
                }

                let cellStyle = 'bg-[var(--surface)] text-[var(--text-muted)] border border-transparent';

                if (cell.isActive) {
                  // Active completed day
                  cellStyle = 'bg-[#1B365D] dark:bg-[#255BB5] text-white font-bold shadow-2xs';
                } else if (cell.isRescued) {
                  // Rescued day
                  cellStyle = 'bg-amber-500 text-white font-bold shadow-2xs';
                } else if (cell.isPast) {
                  cellStyle = 'bg-[var(--surface)] border border-[var(--border-light)] text-[var(--text-muted)] opacity-50';
                }

                if (cell.isToday) {
                  cellStyle += ' ring-2 ring-[var(--primary)] font-black';
                }

                return (
                  <div
                    key={cell.key}
                    className={`h-8 lg:h-9 rounded-xl flex items-center justify-center text-xs transition-all relative ${cellStyle}`}
                    title={cell.dateStr}
                  >
                    {cell.isRescued ? (
                      <Zap className="w-3.5 h-3.5 fill-white" />
                    ) : (
                      cell.dayNum
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 100% Free Streak Rescues Card */}
          <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--border)] space-y-2.5 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <h4 className="text-xs lg:text-sm font-bold text-[var(--text)]">
                  Free Streak Rescues
                </h4>
              </div>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3].map((slot) => {
                  const isAvailable = rescuesAvailable >= slot;
                  return (
                    <div
                      key={slot}
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                        isAvailable
                          ? 'bg-amber-500 text-white shadow-2xs'
                          : 'border border-dashed border-[var(--border)] text-[var(--text-muted)]'
                      }`}
                      title={isAvailable ? 'Rescue Ready' : 'Empty Slot'}
                    >
                      <Zap className="w-3 h-3 fill-current" />
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-[11px] text-[var(--text-muted)] font-bengali leading-relaxed">
              সম্পূর্ণ বিনামূল্যে! কোনো দিন ব্যস্ততায় বাদ পড়লে আপনার সংরক্ষিত রেসকিউ স্বয়ংক্রিয়ভাবে ব্যবহৃত হয়ে স্ট্রিক ধরে রাখবে। প্রতি ৭ দিন অনুশীলনে নতুন ১টি রেসকিউ যুক্ত হয় (সর্বোচ্চ ৩টি)।
            </p>
          </div>

          {/* Footer Close Button */}
          <div className="pt-2 border-t border-[var(--border-light)] shrink-0">
            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 px-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)] hover:bg-[var(--surface)] transition-all touch-target cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
