import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  ShieldAlert,
  Users,
  Activity,
  Zap,
  BookOpen,
  Search,
  RefreshCw,
  Home,
  Megaphone,
  Loader2,
  ArrowUpDown,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { useAuth } from '../context/useAuth';
import { cloudSyncService } from '../services/cloudSyncService';
import { sfxService } from '../services/sfxService';
import { resolveLearnerDisplayName, getInitials } from '../utils/profileUtils';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

function formatDateTime(ts) {
  if (!ts) return '—';
  try {
    return new Date(ts).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

export function AdminPage() {
  const navigate = useNavigate();
  const {
    user,
    isAdmin,
    authLoading,
    authError,
    signInWithGoogle,
    announcement,
    refreshAnnouncement,
    firebaseEnabled,
  } = useAuth();

  const [usersList, setUsersList] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('lastActiveAt');
  const [nowTs, setNowTs] = useState(() => Date.now());

  // Global announcement editor (draft overrides server announcement until saved)
  const [bannerDraft, setBannerDraft] = useState(null);
  const [savingBanner, setSavingBanner] = useState(false);
  const [bannerToast, setBannerToast] = useState('');

  const bannerActive = bannerDraft
    ? bannerDraft.announcementActive
    : Boolean(announcement?.announcementActive);
  const bannerText = bannerDraft
    ? bannerDraft.announcementText
    : announcement?.announcementText || '';

  const loadLearners = useCallback(async () => {
    if (!isAdmin || !firebaseEnabled) return;
    setLoadingUsers(true);
    setUsersError('');
    try {
      const list = await cloudSyncService.fetchAllUsersSummary();
      setUsersList(list);
      setNowTs(Date.now());
    } catch (err) {
      console.warn('Admin users fetch error:', err);
      setUsersError('Could not load learners directory. Verify Firestore security rules allow admin read access.');
    } finally {
      setLoadingUsers(false);
    }
  }, [isAdmin, firebaseEnabled]);

  useEffect(() => {
    if (!isAdmin || !firebaseEnabled) return undefined;
    let active = true;
    cloudSyncService
      .fetchAllUsersSummary()
      .then((list) => {
        if (active) {
          setUsersList(list);
          setUsersError('');
          setNowTs(Date.now());
          setLoadingUsers(false);
        }
      })
      .catch((err) => {
        if (active) {
          console.warn('Admin users fetch error:', err);
          setUsersError('Could not load learners directory. Verify Firestore security rules allow admin read access.');
          setLoadingUsers(false);
        }
      });
    return () => {
      active = false;
    };
  }, [isAdmin, firebaseEnabled]);

  const overviewStats = useMemo(() => {
    const totalUsers = usersList.length;
    const cutoff = nowTs - SEVEN_DAYS_MS;
    let activeLast7 = 0;
    let totalXP = 0;
    let totalMastered = 0;

    for (const u of usersList) {
      if (Number(u.lastActiveAt || 0) >= cutoff) activeLast7 += 1;
      totalXP += Number(u.xp || 0);
      totalMastered += Number(u.masteredWordsCount || 0);
    }

    const avgMastered = totalUsers > 0 ? Math.round(totalMastered / totalUsers) : 0;
    return { totalUsers, activeLast7, totalXP, avgMastered };
  }, [usersList, nowTs]);

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = usersList.filter((u) => {
      if (!q) return true;
      return (
        String(u.customName || '').toLowerCase().includes(q) ||
        String(u.displayName || '').toLowerCase().includes(q) ||
        String(u.email || '').toLowerCase().includes(q)
      );
    });

    const getVal = (u) => {
      if (sortBy === 'xp') return Number(u.xp || 0);
      if (sortBy === 'masteredWordsCount') return Number(u.masteredWordsCount || 0);
      if (sortBy === 'streak') return Number(u.streak || 0);
      return Number(u.lastActiveAt || 0);
    };

    return list.sort((a, b) => getVal(b) - getVal(a));
  }, [usersList, searchQuery, sortBy]);

  const handleSaveAnnouncement = async (e) => {
    e.preventDefault();
    sfxService.playTap();
    setSavingBanner(true);
    setBannerToast('');
    try {
      await cloudSyncService.saveGlobalAnnouncement({
        announcementActive: bannerActive,
        announcementText: bannerText,
      });
      await refreshAnnouncement();
      setBannerDraft(null);
      setBannerToast('Announcement saved!');
      setTimeout(() => setBannerToast(''), 2500);
    } catch (err) {
      console.warn('Announcement save error:', err);
      setBannerToast('Save failed — check Firestore rules.');
    } finally {
      setSavingBanner(false);
    }
  };

  // Guard 1: Auth loading
  if (authLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <Card className="p-6 flex items-center gap-3 text-sm text-[var(--text-muted)]">
          <Loader2 className="w-5 h-5 animate-spin text-[var(--primary-text)]" />
          <span>Verifying admin credentials...</span>
        </Card>
      </div>
    );
  }

  // Guard 2: Signed out
  if (!user) {
    return (
      <div className="max-w-md mx-auto py-10">
        <Card className="p-6 lg:p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-black text-[var(--text)]">Admin Sign-In</h1>
            <p className="text-xs text-[var(--text-muted)]">
              Sign in with the authorized administrator Google account to manage VocabFlow.
            </p>
          </div>
          {authError && (
            <p className="text-xs text-[#8C2D2D] dark:text-[#F0A8A8] bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] p-2.5 rounded-xl">
              {authError}
            </p>
          )}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                signInWithGoogle();
              }}
              className="w-full py-3 px-4 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-bold transition-all cursor-pointer touch-target"
            >
              Continue with Google
            </button>
            <button
              type="button"
              onClick={() => {
                sfxService.playTap();
                navigate('/home');
              }}
              className="w-full py-2.5 px-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)] flex items-center justify-center gap-2 cursor-pointer touch-target"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
          </div>
        </Card>
      </div>
    );
  }

  // Guard 3: Signed in, NOT admin (never queries Firestore!)
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto py-10">
        <Card className="p-6 lg:p-8 text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-[#FAF0F0] dark:bg-[#2E1B1B] text-[#8C2D2D] dark:text-[#F0A8A8] flex items-center justify-center mx-auto">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-black text-[var(--text)]">Access Denied</h1>
            <p className="text-xs text-[var(--text-muted)]">
              Signed in as <strong className="text-[var(--text)]">{user.email}</strong>. This account does not have administrator permissions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate('/home');
            }}
            className="w-full py-3 px-4 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer touch-target"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl lg:text-2xl font-black text-[var(--text)] tracking-tight">
              Admin Dashboard
            </h1>
            <p className="text-xs text-[var(--text-muted)]">
              Signed in as {user.email}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              loadLearners();
            }}
            disabled={loadingUsers}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold text-[var(--primary-text)] hover:border-[var(--primary)] cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingUsers ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate('/home');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)] cursor-pointer"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </button>
        </div>
      </div>

      {/* 1. Overview Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Total Users
            </span>
            <Users className="w-4 h-4 text-[var(--primary-text)]" />
          </div>
          <span className="text-2xl font-black font-mono text-[var(--text)] block">
            {overviewStats.totalUsers}
          </span>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Active (7d)
            </span>
            <Activity className="w-4 h-4 text-[#D97706]" />
          </div>
          <span className="text-2xl font-black font-mono text-[var(--text)] block">
            {overviewStats.activeLast7}
          </span>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Total XP
            </span>
            <Zap className="w-4 h-4 text-[var(--primary-text)]" />
          </div>
          <span className="text-2xl font-black font-mono text-[var(--primary-text)] block">
            {overviewStats.totalXP.toLocaleString()}
          </span>
        </Card>

        <Card className="p-4 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Avg Mastered
            </span>
            <BookOpen className="w-4 h-4 text-[var(--secondary)]" />
          </div>
          <span className="text-2xl font-black font-mono text-[var(--text)] block">
            {overviewStats.avgMastered}
          </span>
        </Card>
      </div>

      {/* 2. Global Announcement Settings */}
      <Card className="p-5 lg:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--border-light)] pb-3">
          <div className="flex items-center gap-2.5">
            <Megaphone className="w-5 h-5 text-[var(--primary-text)] shrink-0" />
            <div>
              <h2 className="text-sm lg:text-base font-bold text-[var(--text)]">
                Global Announcement Banner
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Saved to <code className="font-mono text-[11px]">appConfig/global</code> and shown as a dismissible notice bar.
              </p>
            </div>
          </div>
          {bannerToast && (
            <span className="text-xs font-bold text-[var(--primary-text)] shrink-0">
              {bannerToast}
            </span>
          )}
        </div>

        <form onSubmit={handleSaveAnnouncement} className="space-y-3.5">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]">
            <span className="text-xs font-bold text-[var(--text)]">
              Show Announcement Banner
            </span>
            <button
              type="button"
              aria-label="Toggle Announcement Banner"
              onClick={() => {
                sfxService.playTap();
                setBannerDraft({
                  announcementActive: !bannerActive,
                  announcementText: bannerText,
                });
              }}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                bannerActive ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  bannerActive ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <textarea
            value={bannerText}
            onChange={(e) =>
              setBannerDraft({
                announcementActive: bannerActive,
                announcementText: e.target.value,
              })
            }
            maxLength={500}
            rows={3}
            placeholder="Write a short message for all VocabFlow learners..."
            className="w-full px-3.5 py-2.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-sm text-[var(--text)] placeholder-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-hidden resize-y"
          />

          <button
            type="submit"
            disabled={savingBanner}
            className="px-5 py-2.5 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs lg:text-sm font-bold cursor-pointer touch-target disabled:opacity-60"
          >
            {savingBanner ? 'Saving...' : 'Save Announcement'}
          </button>
        </form>
      </Card>

      {/* 3. Learners Directory */}
      <Card className="p-5 lg:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm lg:text-base font-bold text-[var(--text)]">
            Learners Directory ({filteredUsers.length})
          </h2>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name or email..."
                className="w-full sm:w-56 pl-9 pr-3 py-2 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs text-[var(--text)] placeholder-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-hidden"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-[var(--surface-hover)] border border-[var(--border)] rounded-xl px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort learners by"
                className="bg-transparent text-xs font-bold text-[var(--text)] focus:outline-hidden cursor-pointer"
              >
                <option value="lastActiveAt">Last Active</option>
                <option value="xp">Total XP</option>
                <option value="masteredWordsCount">Mastered Words</option>
                <option value="streak">Streak</option>
              </select>
            </div>
          </div>
        </div>

        {usersError && (
          <div className="p-3 rounded-xl bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] text-[#8C2D2D] dark:text-[#F0A8A8] text-xs">
            {usersError}
          </div>
        )}

        {loadingUsers ? (
          <div className="py-10 flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
            <Loader2 className="w-4 h-4 animate-spin text-[var(--primary-text)]" />
            <span>Loading learners...</span>
          </div>
        ) : filteredUsers.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)] text-center py-8">
            No learners found.
          </p>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border)] text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="py-2.5 pr-3 font-bold">Learner</th>
                    <th className="py-2.5 px-3 font-bold text-right">XP</th>
                    <th className="py-2.5 px-3 font-bold text-right">Mastered</th>
                    <th className="py-2.5 px-3 font-bold text-right">Batches</th>
                    <th className="py-2.5 px-3 font-bold text-right">Streak</th>
                    <th className="py-2.5 px-3 font-bold text-right">Weak</th>
                    <th className="py-2.5 pl-3 font-bold text-right">Last Active</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-light)] text-xs">
                  {filteredUsers.map((u) => {
                    const learnerName = resolveLearnerDisplayName({
                      customName: u.customName,
                      displayName: u.displayName,
                      email: u.email,
                    });
                    const avatarSrc = u.customPhotoURL || u.photoURL || null;
                    return (
                    <tr key={u.id} className="hover:bg-[var(--surface-hover)]/60 transition-colors">
                      <td className="py-3 pr-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {avatarSrc ? (
                            <img
                              src={avatarSrc}
                              alt={learnerName}
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 rounded-full shrink-0 aspect-square object-cover border border-[var(--border)]"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full shrink-0 aspect-square bg-[var(--primary)] text-white flex items-center justify-center font-bold text-[11px] select-none">
                              {getInitials(learnerName)}
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="font-bold text-[var(--text)] truncate">
                              {learnerName}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] truncate">{u.email || u.uid}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-[var(--primary-text)]">
                        {Number(u.xp || 0).toLocaleString()}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[var(--text)]">
                        {Number(u.masteredWordsCount || 0)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[var(--text-muted)]">
                        {Number(u.completedBatchesCount || 0)}
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[#D97706] font-bold">
                        {Number(u.streak || 0)}d
                      </td>
                      <td className="py-3 px-3 text-right font-mono text-[var(--text-muted)]">
                        {Number(u.weakWordsCount || 0)}
                      </td>
                      <td className="py-3 pl-3 text-right text-[var(--text-muted)] whitespace-nowrap">
                        {formatDateTime(u.lastActiveAt)}
                      </td>
                    </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-2.5">
              {filteredUsers.map((u) => {
                const learnerName = resolveLearnerDisplayName({
                  customName: u.customName,
                  displayName: u.displayName,
                  email: u.email,
                });
                const avatarSrc = u.customPhotoURL || u.photoURL || null;
                return (
                <div
                  key={u.id}
                  className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {avatarSrc ? (
                        <img
                          src={avatarSrc}
                          alt={learnerName}
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full shrink-0 aspect-square object-cover border border-[var(--border)]"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full shrink-0 aspect-square bg-[var(--primary)] text-white flex items-center justify-center font-bold text-xs select-none">
                          {getInitials(learnerName)}
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[var(--text)] truncate">
                          {learnerName}
                        </p>
                        <p className="text-[11px] text-[var(--text-muted)] truncate">
                          {u.email || u.uid}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold text-[var(--primary-text)] shrink-0">
                      {Number(u.xp || 0)} XP
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-[11px] pt-1 border-t border-[var(--border-light)]">
                    <div>
                      <span className="text-[var(--text-muted)] block">Mastered</span>
                      <span className="font-mono font-bold text-[var(--text)]">{Number(u.masteredWordsCount || 0)}</span>
                    </div>
                    <div>
                      <span className="text-[var(--text-muted)] block">Streak</span>
                      <span className="font-mono font-bold text-[#D97706]">{Number(u.streak || 0)}d</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[var(--text-muted)] block">Active</span>
                      <span className="text-[var(--text)]">{formatDateTime(u.lastActiveAt)}</span>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
