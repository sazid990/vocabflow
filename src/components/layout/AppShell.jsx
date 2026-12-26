import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Compass,
  ArrowLeftRight,
  Gamepad2,
  User,
  Sun,
  Moon,
  Flame,
  Zap,
  RefreshCw,
} from 'lucide-react';
import { useTheme } from '../../context/useTheme';
import { useAuth } from '../../context/useAuth';
import { storageService } from '../../services/storageService';
import { sfxService } from '../../services/sfxService';
import { getMilestoneProgress } from '../../constants/milestones';
import { triggerAppRefresh } from '../../utils/appRefresh';
import { goalReminderService } from '../../services/goalReminderService';
import { MilestoneMedal } from '../common/MilestoneMedal';
import { ThemeSwitcher } from '../common/ThemeSwitcher';
import { MilestonesModal } from '../modals/MilestonesModal';
import { StreakModal } from '../modals/StreakModal';
import { PullToRefresh } from './PullToRefresh';

export function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const { user, dataVersion, syncNow } = useAuth();
  const location = useLocation();
  const mainRef = useRef(null);
  const [isMilestonesOpen, setIsMilestonesOpen] = useState(false);
  const [isStreakOpen, setIsStreakOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [customPhotoURL, setCustomPhotoURL] = useState(() =>
    storageService.getCustomPhotoURL()
  );

  const handleBrandClick = useCallback(
    (event) => {
      sfxService.playTap();
      const isHome = location.pathname === '/home' || location.pathname === '/';
      if (isHome) {
        event.preventDefault();
        window.dispatchEvent(new CustomEvent('vocabflow:home-reset'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (document.documentElement) {
          document.documentElement.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (document.body) {
          document.body.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (mainRef.current) {
          mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [location.pathname]
  );

  const handleAppRefresh = useCallback(() => {
    if (isRefreshing) return;
    sfxService.playTap();
    setIsRefreshing(true);
    triggerAppRefresh({ syncFn: syncNow });
  }, [isRefreshing, syncNow]);
  const [stats, setStats] = useState({
    streak: 0,
    xp: 0,
    milestoneNumber: 1,
    wordsCount: 0,
    longestStreak: 0,
    rescuesAvailable: 1,
    studyDates: [],
    rescuedDates: [],
  });

  const refreshStats = () => {
    Promise.all([
      storageService.getUserStats(),
      storageService.getLearnedWordsCount(),
    ]).then(([userStats, learnedCount]) => {
      const wordsCount = Math.max(learnedCount, userStats?.totalWordsStudied || 0);
      const prog = getMilestoneProgress(wordsCount);
      setStats({
        streak: userStats?.streak || 0,
        xp: userStats?.xp || 0,
        milestoneNumber: prog.current.number,
        wordsCount,
        longestStreak: userStats?.longestStreak || userStats?.streak || 0,
        rescuesAvailable: userStats?.rescuesAvailable ?? 1,
        studyDates: userStats?.studyDates || [],
        rescuedDates: userStats?.rescuedDates || [],
      });
    }).catch(() => {});
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getUserStats(),
      storageService.getLearnedWordsCount(),
      storageService.getUserProfile(),
    ]).then(([userStats, learnedCount, userProfile]) => {
      if (!active) return;
      setCustomPhotoURL(userProfile?.customPhotoURL || storageService.getCustomPhotoURL() || null);
      if (userStats) {
        const wordsCount = Math.max(learnedCount, userStats?.totalWordsStudied || 0);
        const prog = getMilestoneProgress(wordsCount);
        setStats({
          streak: userStats?.streak || 0,
          xp: userStats?.xp || 0,
          milestoneNumber: prog.current.number,
          wordsCount,
          longestStreak: userStats?.longestStreak || userStats?.streak || 0,
          rescuesAvailable: userStats?.rescuesAvailable ?? 1,
          studyDates: userStats?.studyDates || [],
          rescuedDates: userStats?.rescuedDates || [],
        });
      }
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, [location.pathname, dataVersion]);

  useEffect(() => {
    const handleStatsUpdated = (event) => {
      const detail = event?.detail;
      if (detail && typeof detail === 'object') {
        setStats((prev) => ({
          ...prev,
          xp: typeof detail.xp === 'number' ? detail.xp : prev.xp,
          streak: typeof detail.streak === 'number' ? detail.streak : prev.streak,
          longestStreak:
            typeof detail.longestStreak === 'number' ? detail.longestStreak : prev.longestStreak,
          rescuesAvailable:
            typeof detail.rescuesAvailable === 'number'
              ? detail.rescuesAvailable
              : prev.rescuesAvailable,
          studyDates: Array.isArray(detail.studyDates) ? detail.studyDates : prev.studyDates,
          rescuedDates: Array.isArray(detail.rescuedDates) ? detail.rescuedDates : prev.rescuedDates,
        }));
        goalReminderService.syncTodayGoalSnapshot(detail).catch(() => {});
      }
      refreshStats();
    };
    const handleStorage = (event) => {
      if (!event?.key || event.key === 'vocabflow_user_stats') {
        refreshStats();
      }
    };
    window.addEventListener('vocabflow:stats-updated', handleStatsUpdated);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('vocabflow:stats-updated', handleStatsUpdated);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const navItems = [
    { to: '/home', label: 'Home', icon: Home },
    { to: '/stories', label: 'Stories', icon: BookOpen },
    { to: '/explore', label: 'Explore', icon: Compass },
    { to: '/review', label: 'Review', icon: ArrowLeftRight },
    { to: '/challenges', label: 'Challenges', icon: Gamepad2 },
    { to: '/profile', label: 'Profile', icon: User },
  ];

  // Simplified 4-tab mobile bottom bar (< md)
  const mobileNavItems = navItems.slice(0, 4);

  const profileAvatarSrc = customPhotoURL || user?.photoURL || null;

  const isNavItemActive = (to) => {
    const p = location.pathname;
    if (to === '/profile') {
      return p === '/profile' || p.startsWith('/profile/') || p === '/settings' || p.startsWith('/settings/');
    }
    return p === to || p.startsWith(`${to}/`);
  };

  const isProfileActive = isNavItemActive('/profile');

  return (
    <div className="min-h-screen bg-[var(--bg)] flex transition-colors">
      {/* ─── Desktop / Tablet Left Sidebar (Visible on md: screens >= 768px) ─── */}
      <aside className="hidden md:flex flex-col md:w-60 lg:w-64 shrink-0 bg-[var(--surface)] border-r border-[var(--border)] sticky top-0 h-screen md:p-4 lg:p-5 justify-between select-none z-30 transition-colors">
        <div className="space-y-6">
          {/* Logo & Tagline (clickable → Home) + Compact Refresh Button */}
          <div className="flex items-center justify-between gap-1.5 min-w-0">
            <Link
              to="/home"
              onClick={handleBrandClick}
              aria-label="Go to Home"
              data-testid="desktop-brand-link"
              className="group flex items-center gap-2.5 min-w-0 flex-1 rounded-xl -m-1 p-1 cursor-pointer hover:opacity-85 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
            >
              <div className="w-9 h-9 shrink-0 aspect-square rounded-full overflow-hidden bg-[#F8F7F4] sepia:bg-[#FBF6E9] border border-black/10 dark:border-white/15 sepia:border-[#DDD1B5] shadow-sm select-none group-hover:scale-105 transition-transform">
                <img
                  src="/logo-mark.png"
                  alt="VocabFlow"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="text-base font-black text-[var(--text)] tracking-tight leading-none truncate">
                  VocabFlow
                </h1>
                <p className="text-[11px] text-[var(--text-muted)] font-medium mt-0.5 truncate">
                  Spoken English A0–C1
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={handleAppRefresh}
              disabled={isRefreshing}
              aria-label="Refresh app"
              title="অ্যাপ রিফ্রেশ করুন"
              data-testid="desktop-refresh-btn"
              className="shrink-0 w-8 h-8 rounded-xl text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-70 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
            >
              <RefreshCw
                className={`w-4 h-4 shrink-0 ${
                  isRefreshing ? 'animate-spin text-[var(--primary-text)]' : ''
                }`}
              />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = isNavItemActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => sfxService.playTap()}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-bold ${
                    isActive
                      ? 'bg-[var(--primary)] text-white shadow-xs'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)]'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer: Streak, XP & Quick Theme Switcher */}
        <div className="pt-4 border-t border-[var(--border-light)] space-y-3">
          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                setIsStreakOpen(true);
              }}
              className="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-[#FEF3E2] dark:bg-[#3D260D]/60 sepia:bg-[#EFE0B9] border border-[#F0D4A8] dark:border-[#6B4416] sepia:border-[#D9C495] text-[#9A5B13] dark:text-[#F3BA6A] sepia:text-[#7A440E] text-xs font-bold justify-center hover:scale-105 transition-all cursor-pointer"
              title="View Streak Calendar"
            >
              <Flame className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
              <span>{stats.streak}d</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                setIsMilestonesOpen(true);
              }}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EAE0C8] border border-[#C4D2E4] dark:border-[#384F6E] sepia:border-[#D4BE92] text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] text-xs font-bold justify-center hover:scale-105 transition-all cursor-pointer"
              title="View Milestones"
            >
              <MilestoneMedal number={stats.milestoneNumber} unlocked size="sm" />
              <span>M{stats.milestoneNumber}</span>
            </button>

            <div
              data-testid="sidebar-xp-pill"
              className="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-[var(--primary-subtle)] border border-[var(--primary)]/20 text-[var(--primary-text)] text-xs font-bold justify-center"
              title="Total XP"
            >
              <Zap className="w-3.5 h-3.5 fill-[var(--primary-text)]" />
              <span>{stats.xp}</span>
            </div>
          </div>

          <ThemeSwitcher variant="sidebar" testIdPrefix="sidebar-theme" />
        </div>
      </aside>

      {/* ─── Main Content Workspace ─── */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">
        {/* Ultra-Minimal Mobile Sticky Top Header (< md) — Seamless with page canvas */}
        <header
          data-testid="mobile-top-header"
          className="md:hidden sticky top-0 z-40 bg-[var(--bg)]/95 backdrop-blur-md pt-[max(0.625rem,env(safe-area-inset-top,0px))] pb-2.5 px-4 flex items-center justify-between gap-2 transition-colors"
        >
          <Link
            to="/home"
            onClick={handleBrandClick}
            aria-label="Go to Home"
            data-testid="mobile-brand-link"
            className="group flex items-center gap-2.5 min-w-0 rounded-xl -m-1 p-1 cursor-pointer hover:opacity-85 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
          >
            <div className="w-9 h-9 shrink-0 aspect-square rounded-full overflow-hidden bg-[#F8F7F4] sepia:bg-[#FBF6E9] border border-black/10 dark:border-white/15 sepia:border-[#DDD1B5] shadow-xs select-none group-hover:scale-105 transition-transform">
              <img
                src="/logo-mark.png"
                alt="VocabFlow"
                className="w-full h-full object-contain"
              />
            </div>
            <h1 className="text-base font-black text-[var(--text)] tracking-tight leading-none truncate">
              VocabFlow
            </h1>
          </Link>

          <div className="flex items-center gap-1 shrink-0">
            {/* 1-Tap Theme Cycle Button (Light → Sepia → Dark) */}
            {(() => {
              const nextThemeLabel =
                theme === 'light'
                  ? 'Book Paper (Sepia)'
                  : theme === 'sepia'
                  ? 'Crisp Dark'
                  : 'Warm Paper (Light)';
              const currentThemeLabel =
                theme === 'light'
                  ? 'Warm Paper'
                  : theme === 'sepia'
                  ? 'Book Paper'
                  : 'Crisp Dark';
              return (
                <button
                  type="button"
                  onClick={() => {
                    sfxService.playTap();
                    toggleTheme();
                  }}
                  aria-label={`Theme: ${currentThemeLabel}. Switch to ${nextThemeLabel}`}
                  title={`${currentThemeLabel} → ${nextThemeLabel}`}
                  data-testid="mobile-theme-cycle-btn"
                  className="shrink-0 w-9 h-9 rounded-full text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
                >
                  {theme === 'light' ? (
                    <Sun className="w-[18px] h-[18px] shrink-0 text-amber-500" />
                  ) : theme === 'dark' ? (
                    <Moon className="w-[18px] h-[18px] shrink-0 text-blue-400" />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="font-serif font-bold text-[15px] leading-none text-[#8F2F27] w-5 h-5 rounded-md bg-[#EFE0B9] border border-[#D4BE92] flex items-center justify-center"
                    >
                      S
                    </span>
                  )}
                </button>
              );
            })()}

            {/* Refresh App Button */}
            <button
              type="button"
              onClick={handleAppRefresh}
              disabled={isRefreshing}
              aria-label="Refresh app"
              title="অ্যাপ রিফ্রেশ করুন"
              data-testid="mobile-refresh-btn"
              className="shrink-0 w-9 h-9 rounded-full text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] active:scale-95 transition-all flex items-center justify-center cursor-pointer disabled:opacity-70 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40"
            >
              <RefreshCw
                className={`w-[18px] h-[18px] shrink-0 ${
                  isRefreshing ? 'animate-spin text-[var(--primary-text)]' : ''
                }`}
              />
            </button>

            {/* Profile Avatar / Icon Button */}
            <Link
              to="/profile"
              onClick={() => sfxService.playTap()}
              aria-label="Go to Profile"
              title="Profile, Streak, XP & Settings"
              data-testid="mobile-profile-link"
              className={`shrink-0 w-9 h-9 rounded-full overflow-hidden flex items-center justify-center border transition-all active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
                isProfileActive
                  ? 'border-[var(--primary)] bg-[var(--primary-subtle)] text-[var(--primary-text)] ring-2 ring-[var(--primary)]/20'
                  : 'border-[var(--border)] bg-[var(--surface-hover)] text-[var(--text)] hover:border-[var(--primary)]/50'
              }`}
            >
              {profileAvatarSrc ? (
                <img
                  src={profileAvatarSrc}
                  alt="Profile"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none"
                />
              ) : (
                <User className="w-[18px] h-[18px] shrink-0" />
              )}
            </Link>
          </div>
        </header>

        {/* Tab Page Content */}
        <main
          ref={mainRef}
          className="flex-1 flex flex-col px-4 py-2.5 sm:py-4 md:py-8 md:px-6 lg:px-8 xl:px-10 max-w-md md:max-w-[1520px] w-full mx-auto pb-20 sm:pb-24 md:pb-8 overflow-y-auto"
        >
          <PullToRefresh
            onRefresh={handleAppRefresh}
            isRefreshingExternal={isRefreshing}
            scrollContainerRef={mainRef}
          >
            <Outlet context={{ refreshStats }} />
          </PullToRefresh>
        </main>

        {/* Mobile Fixed 4-Tab Bottom Navigation Bar (< md) */}
        <nav
          aria-label="Primary mobile navigation"
          data-testid="mobile-bottom-nav"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[var(--surface)]/95 backdrop-blur-md border-t border-[var(--border)] transition-colors"
        >
          <div className="max-w-md mx-auto flex items-center justify-around px-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0.75rem))]">
            {mobileNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = isNavItemActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => sfxService.playTap()}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex-1 min-w-0 flex flex-col items-center justify-center pt-2.5 pb-1 px-1 touch-target relative select-none transition-colors ${
                    isActive
                      ? 'text-[var(--primary-text)] font-bold'
                      : 'text-[var(--text-muted)] font-medium hover:text-[var(--text)]'
                  }`}
                >
                  {isActive && (
                    <span
                      aria-hidden="true"
                      data-testid={`mobile-nav-active-bar-${item.label.toLowerCase()}`}
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-[var(--primary)]"
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" />
                  <span className="text-[11px] tracking-tight mt-1 truncate max-w-full">
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {/* ─── Global Modals ─── */}
      <MilestonesModal
        isOpen={isMilestonesOpen}
        onClose={() => setIsMilestonesOpen(false)}
        wordsCount={stats.wordsCount}
      />
      <StreakModal
        isOpen={isStreakOpen}
        onClose={() => setIsStreakOpen(false)}
        userStats={stats}
      />
    </div>
  );
}
