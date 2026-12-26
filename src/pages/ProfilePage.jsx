import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Settings,
  Flame,
  Zap,
  BookOpen,
  Edit2,
  Check,
  X,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { ProgressBar } from '../components/common/ProgressBar';
import { CEFRBadge } from '../components/common/CEFRBadge';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';
import { getMilestoneProgress } from '../constants/milestones';
import { MilestoneMedal } from '../components/common/MilestoneMedal';
import { vocabService } from '../services/vocabService';
import { srsService } from '../services/srsService';
import { MilestonesModal } from '../components/modals/MilestonesModal';
import { StreakModal } from '../components/modals/StreakModal';
import { CloudAccountCard } from '../components/account/CloudAccountCard';
import { ProfileAvatar } from '../components/account/ProfileAvatar';
import { ThemeSwitcher } from '../components/common/ThemeSwitcher';
import { useAuth } from '../context/useAuth';
import { resolveLearnerDisplayName, isPlaceholderName } from '../utils/profileUtils';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, dataVersion } = useAuth();

  const [userProfile, setUserProfile] = useState({ displayName: '', customPhotoURL: null });
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState('');
  const [nameError, setNameError] = useState('');

  const [stats, setStats] = useState({
    dailyGoal: 10,
    xp: 0,
    streak: 0,
    longestStreak: 0,
    rescuesAvailable: 1,
    studyDates: [],
    rescuedDates: [],
    milestone: 'M0',
  });

  const [completedBatches, setCompletedBatches] = useState([]);
  const [srsSummary, setSrsSummary] = useState({ totalWords: 0, masteredCount: 0, dueCount: 0, weakCount: 0 });
  const [learnedWordsCount, setLearnedWordsCount] = useState(0);
  const [isMilestonesOpen, setIsMilestonesOpen] = useState(false);
  const [isStreakOpen, setIsStreakOpen] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadData() {
      try {
        const [prof, userStats, summary, batches, learnedCount] = await Promise.all([
          storageService.getUserProfile(),
          storageService.getUserStats(),
          srsService.getMasteryStats(),
          storageService.getCompletedBatches(),
          storageService.getLearnedWordsCount(),
        ]);
        if (active) {
          const safeProf = prof || { displayName: '', customPhotoURL: null };
          setUserProfile(safeProf);
          setEditedName(isPlaceholderName(safeProf.displayName) ? '' : safeProf.displayName);
          setStats(userStats || {});
          setSrsSummary({
            totalWords: summary?.totalLearned || 0,
            masteredCount: summary?.masteredCount || 0,
            dueCount: summary?.dueCount || 0,
            weakCount: summary?.weakCount || 0,
          });
          setCompletedBatches(Array.isArray(batches) ? batches : []);
          setLearnedWordsCount(Number(learnedCount) || 0);
        }
      } catch (err) {
        console.warn('Failed loading Profile data:', err);
      }
    }
    loadData();
    return () => {
      active = false;
    };
  }, [dataVersion]);

  const handleSaveName = async () => {
    sfxService.playTap();
    const trimmed = editedName.trim();
    if (!trimmed) {
      setNameError('অনুগ্রহ করে একটি নাম লিখুন');
      return;
    }
    setNameError('');
    const nextCustom = isPlaceholderName(trimmed) ? '' : trimmed;
    const updated = await storageService.updateUserProfile({ displayName: nextCustom });
    setUserProfile(updated);
    setEditedName(updated.displayName || '');
    setIsEditingName(false);
  };

  const handleCancelName = () => {
    sfxService.playTap();
    setNameError('');
    setEditedName(isPlaceholderName(userProfile?.displayName) ? '' : userProfile.displayName);
    setIsEditingName(false);
  };

  const levelStats = vocabService.getLevelStats(completedBatches);
  const totalLearnedWords = Math.max(
    learnedWordsCount,
    stats?.totalWordsStudied || 0,
    srsSummary?.totalWords || 0
  );
  const milestoneProgress = getMilestoneProgress(totalLearnedWords);

  const effectiveDisplayName = resolveLearnerDisplayName({
    customName: userProfile?.displayName,
    displayName: user?.displayName,
    email: user?.email,
  });

  return (
    <div className="space-y-6">
      {/* ─── Profile Header Hub ─── */}
      <Card className="p-6 lg:p-8 bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--surface-hover)] border-[var(--border)] relative">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {/* Editable Avatar (custom photo -> Google photo -> initials) */}
            <ProfileAvatar
              customPhotoURL={userProfile?.customPhotoURL}
              googlePhotoURL={user?.photoURL}
              displayName={effectiveDisplayName}
              size="lg"
              editable={true}
              showResetButton={true}
              onPhotoUpdated={(updated) => setUserProfile(updated)}
            />

            <div className="space-y-1">
              {/* Display Name with inline editor */}
              {isEditingName ? (
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editedName}
                      data-testid="profile-name-input"
                      onChange={(e) => {
                        setEditedName(e.target.value);
                        if (nameError) setNameError('');
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSaveName();
                        } else if (e.key === 'Escape') {
                          e.preventDefault();
                          handleCancelName();
                        }
                      }}
                      maxLength={24}
                      placeholder={user?.displayName || 'Learner'}
                      aria-invalid={Boolean(nameError)}
                      className={`px-3 py-1.5 rounded-xl bg-[var(--surface)] border text-sm lg:text-base font-bold text-[var(--text)] focus:outline-hidden ${
                        nameError
                          ? 'border-[#8C2D2D] dark:border-[#F0A8A8] sepia:border-[#84261E]'
                          : 'border-[var(--primary)]'
                      }`}
                      autoFocus
                    />
                    <button
                      type="button"
                      data-testid="profile-name-save-btn"
                      onClick={handleSaveName}
                      className="p-2 rounded-xl bg-[var(--primary)] text-white hover:bg-[var(--primary-light)] transition-all cursor-pointer"
                      title="Save name"
                      aria-label="Save name"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      data-testid="profile-name-cancel-btn"
                      onClick={handleCancelName}
                      className="p-2 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] transition-all cursor-pointer"
                      title="Cancel"
                      aria-label="Cancel"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  {nameError && (
                    <p
                      role="alert"
                      data-testid="profile-name-error"
                      className="text-[11px] font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E]"
                    >
                      {nameError}
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h1 className="text-xl lg:text-2xl font-black text-[var(--text)] tracking-tight">
                    {effectiveDisplayName}
                  </h1>
                  <button
                    type="button"
                    data-testid="profile-name-edit-btn"
                    onClick={() => {
                      sfxService.playTap();
                      setNameError('');
                      setIsEditingName(true);
                    }}
                    className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--surface-hover)] transition-all cursor-pointer"
                    title="Edit display name"
                    aria-label="Edit display name"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <p className="text-xs lg:text-sm text-[var(--text-muted)]">
                Spoken English Journey • <span className="whitespace-nowrap">CEFR A0–C1</span>
              </p>
              <div className="flex items-center gap-2 pt-0.5">
                <MilestoneMedal number={milestoneProgress.current.number} unlocked size="sm" />
                <span className="text-[11px] font-semibold text-[var(--primary-text)] font-mono">
                  {milestoneProgress.current.title} ({milestoneProgress.current.titleBn})
                </span>
              </div>
            </div>
          </div>

          {/* Settings Button */}
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate('/settings');
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs lg:text-sm font-bold text-[var(--text)] hover:border-[var(--primary)] hover:bg-[var(--surface)] transition-all touch-target cursor-pointer self-stretch sm:self-auto justify-center"
            title="Open Settings"
          >
            <Settings className="w-4 h-4 text-[var(--text-muted)]" />
            <span>Settings</span>
          </button>
        </div>
      </Card>

      {/* ─── Cloud Sync & Backup Card (Google Sign-In + Admin shortcut for admins) ─── */}
      <CloudAccountCard
        showNameEditor={true}
        onDisplayNameUpdated={(prof) => {
          setUserProfile(prof);
          setEditedName(isPlaceholderName(prof?.displayName) ? '' : prof.displayName);
        }}
      />

      {/* ─── 4 Stat Cards Grid ─── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {/* 1. XP Card */}
        <Card className="p-4 lg:p-5 bg-[var(--surface)] border-[var(--border)] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
              Total XP
            </span>
            <div className="w-7 h-7 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center">
              <Zap className="w-4 h-4 fill-current" />
            </div>
          </div>
          <span className="text-2xl lg:text-3xl font-black text-[var(--primary-text)] font-mono block">
            {stats.xp}
          </span>
          <p className="text-[11px] text-[var(--text-muted)]">Experience Points</p>
        </Card>

        {/* 2. Streak Card (Interactive -> StreakModal) */}
        <Card
          onClick={() => {
            sfxService.playTap();
            setIsStreakOpen(true);
          }}
          className="p-4 lg:p-5 bg-[var(--surface)] border-[var(--border)] space-y-1 hover:border-[#F0D4A8] dark:hover:border-[#6B4416] sepia:hover:border-[#D9C495] cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
              Streak
            </span>
            <div className="w-7 h-7 rounded-xl bg-[#FEF3E2] dark:bg-[#3D260D]/60 sepia:bg-[#EFE0B9] text-[#D97706] sepia:text-[#7A440E] flex items-center justify-center">
              <Flame className="w-4 h-4 fill-current" />
            </div>
          </div>
          <span className="text-2xl lg:text-3xl font-black text-[#D97706] sepia:text-[#8A4E10] font-mono block">
            {stats.streak} {stats.streak === 1 ? 'Day' : 'Days'}
          </span>
          <p className="text-[11px] text-[var(--text-muted)] group-hover:text-[var(--primary-text)] transition-colors">
            Tap for calendar & rescues →
          </p>
        </Card>

        {/* 3. Milestone Card (Interactive -> MilestonesModal) */}
        <Card
          onClick={() => {
            sfxService.playTap();
            setIsMilestonesOpen(true);
          }}
          className="p-4 lg:p-5 bg-[var(--surface)] border-[var(--border)] space-y-1 hover:border-[#C4D2E4] dark:hover:border-[#384F6E] sepia:hover:border-[#D4BE92] cursor-pointer transition-all group"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
              Milestone
            </span>
            <MilestoneMedal number={milestoneProgress.current.number} unlocked size="sm" />
          </div>
          <span className="text-2xl lg:text-3xl font-black text-[#1B365D] dark:text-[#D6E4F5] sepia:text-[#3B2F22] font-mono block">
            M{milestoneProgress.current.number}
          </span>
          <p className="text-[11px] text-[var(--text-muted)] truncate group-hover:text-[var(--primary-text)] transition-colors">
            {milestoneProgress.current.title} →
          </p>
        </Card>

        {/* 4. Learned Words Card */}
        <Card className="p-4 lg:p-5 bg-[var(--surface)] border-[var(--border)] space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">
              Learned
            </span>
            <div className="w-7 h-7 rounded-xl bg-[var(--secondary-subtle)] text-[var(--secondary)] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
          </div>
          <span className="text-2xl lg:text-3xl font-black text-[var(--text)] font-mono block">
            {totalLearnedWords}
          </span>
          <p className="text-[11px] text-[var(--text-muted)]">
            of 4,000 ({Math.round((totalLearnedWords / 4000) * 100)}%) •{' '}
            <span className="font-bengali">আয়ত্ত: {srsSummary.masteredCount}</span>
          </p>
        </Card>
      </div>

      {/* ─── Unobtrusive XP Breakdown Info Strip ─── */}
      <div
        data-testid="xp-breakdown-strip"
        className="rounded-2xl bg-[var(--surface)] border border-[var(--border)] px-4 py-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] sm:text-xs text-[var(--text-muted)] font-bengali"
      >
        <span className="inline-flex items-center gap-1 font-bold text-[var(--primary-text)] shrink-0">
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>কীভাবে XP অর্জন হয়:</span>
        </span>
        <span>নতুন ব্যাচ <strong className="font-mono text-[var(--text)]">+50 XP</strong> (+10 বোনাস/সঠিক)</span>
        <span aria-hidden="true" className="opacity-40">•</span>
        <span>ব্যাচ গল্প <strong className="font-mono text-[var(--text)]">+25 XP</strong></span>
        <span aria-hidden="true" className="opacity-40">•</span>
        <span>পূর্ণ ইউনিট গল্প <strong className="font-mono text-[var(--text)]">+40 XP</strong></span>
        <span aria-hidden="true" className="opacity-40">•</span>
        <span>রিভিউ <strong className="font-mono text-[var(--text)]">+10 XP/শব্দ</strong></span>
        <span aria-hidden="true" className="opacity-40">•</span>
        <span>ডেইলি চ্যালেঞ্জ <strong className="font-mono text-[var(--text)]">+30 XP</strong></span>
      </div>

      {/* ─── Appearance (3-Mode Reading Theme Switcher) ─── */}
      <Card className="p-5 lg:p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm lg:text-base font-bold text-[var(--text)]">
              Appearance
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              Choose your preferred reading paper mode
            </p>
          </div>
        </div>
        <ThemeSwitcher variant="cards" testIdPrefix="profile-theme" />
      </Card>

      {/* ─── Weak Words Review Hub Quick Card ─── */}
      <Card className="p-5 lg:p-6 bg-gradient-to-br from-[var(--surface)] to-[var(--surface-hover)] border-[var(--border)] space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm lg:text-base font-bold text-[var(--text)]">
                Weak Words Memory Hub
              </h3>
              <p className="text-xs text-[var(--text-muted)]">
                {srsSummary.weakCount > 0
                  ? `You have ${srsSummary.weakCount} ${srsSummary.weakCount === 1 ? 'word that needs' : 'words that need'} reinforcement to strengthen your recall.`
                  : 'Zero weak words recorded! Your memory retention across all batches is in top shape.'}
              </p>
            </div>
          </div>

          {srsSummary.weakCount > 0 && (
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                navigate('/review?tab=weak');
              }}
              className="py-2.5 px-4 rounded-xl bg-[#8C2D2D] hover:bg-[#722424] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all touch-target cursor-pointer shrink-0"
            >
              <span>Practice Weak Words</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </Card>

      {/* ─── CEFR Curriculum Progress Section (A0–C1) ─── */}
      <Card className="p-5 lg:p-7 space-y-5">
        <div className="flex items-center justify-between border-b border-[var(--border-light)] pb-3">
          <div>
            <h3 className="text-sm lg:text-base font-bold text-[var(--text)]">
              Curriculum Progress by CEFR Level
            </h3>
            <p className="text-xs text-[var(--text-muted)] font-bengali">
              A0 থেকে C1 পর্যন্ত শেখা শব্দের অগ্রগতি
            </p>
          </div>
          <span className="text-xs font-semibold text-[var(--text-muted)]">
            6 Levels • 200 Units
          </span>
        </div>

        <div className="space-y-4">
          {(Array.isArray(levelStats) ? levelStats : []).map((item) => {
            // Compute percentage
            const pct = item.totalWords > 0 ? Math.round((item.learnedWords / item.totalWords) * 100) : 0;

            return (
              <div
                key={item.level}
                className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <CEFRBadge level={item.level} size="sm" />
                    <div>
                      <h4 className="text-xs lg:text-sm font-bold text-[var(--text)]">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-[var(--text-muted)] font-bengali">
                        {item.nameBn} • {item.unitCount} {item.unitCount === 1 ? 'Unit' : 'Units'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs lg:text-sm font-bold text-[var(--text)] font-mono">
                      {item.learnedWords} / {item.totalWords}
                    </span>
                    <span className="text-[10px] text-[var(--text-muted)] block font-medium">
                      {pct}% Learned
                    </span>
                  </div>
                </div>

                <ProgressBar
                  value={item.learnedWords}
                  max={item.totalWords}
                  color={pct >= 100 ? 'success' : 'primary'}
                  height="h-2"
                />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Subtle About / Privacy / Terms Footer Link */}
      <div className="pt-1 pb-2 text-center">
        <Link
          to="/about"
          data-testid="profile-about-link"
          onClick={() => sfxService.playTap()}
          className="inline-flex items-center gap-1.5 text-xs font-bengali font-semibold text-[var(--text-muted)] hover:text-[var(--primary-text)] underline-offset-4 hover:underline transition-colors"
        >
          <span>আমাদের সম্পর্কে • প্রাইভেসি ও নীতিমালা</span>
        </Link>
      </div>

      {/* Global Modals */}
      <MilestonesModal
        isOpen={isMilestonesOpen}
        onClose={() => setIsMilestonesOpen(false)}
        wordsCount={totalLearnedWords}
      />
      <StreakModal
        isOpen={isStreakOpen}
        onClose={() => setIsStreakOpen(false)}
        userStats={stats}
      />
    </div>
  );
}
