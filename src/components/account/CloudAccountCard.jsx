import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Cloud,
  CloudOff,
  RefreshCw,
  LogOut,
  ShieldCheck,
  Check,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { storageService } from '../../services/storageService';
import { sfxService } from '../../services/sfxService';
import { ProfileAvatar } from './ProfileAvatar';
import { resolveLearnerDisplayName, isPlaceholderName } from '../../utils/profileUtils';

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.52 12.27c0-.85-.08-1.68-.22-2.48H12v4.69h6.46c-.28 1.5-1.12 2.77-2.39 3.62v3.01h3.87c2.26-2.08 3.58-5.15 3.58-8.84z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.94-2.9l-3.87-3.01c-1.07.72-2.44 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.27v3.11A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.27A12 12 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l4-3.11z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.61l4 3.11c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

function formatLastSynced(ts) {
  if (!ts) return 'Not synced yet';
  try {
    return new Date(ts).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return 'Recently';
  }
}

export function CloudAccountCard({ onDisplayNameUpdated, showNameEditor = true }) {
  const navigate = useNavigate();
  const {
    user,
    isAdmin,
    authLoading,
    authError,
    clearAuthError,
    firebaseEnabled,
    syncStatus,
    lastSyncedAt,
    dataVersion,
    signInWithGoogle,
    signOutUser,
    syncNow,
  } = useAuth();

  const [customNameInput, setCustomNameInput] = useState('');
  const [customPhotoURL, setCustomPhotoURL] = useState(null);
  const [nameSaved, setNameSaved] = useState(false);
  const [busySignIn, setBusySignIn] = useState(false);

  useEffect(() => {
    let active = true;
    storageService
      .getUserProfile()
      .then((prof) => {
        if (active) {
          const rawName = prof?.displayName || '';
          setCustomNameInput(isPlaceholderName(rawName) ? '' : rawName);
          setCustomPhotoURL(prof?.customPhotoURL || null);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [user?.uid, dataVersion]);

  const effectiveDisplayName = resolveLearnerDisplayName({
    customName: customNameInput,
    displayName: user?.displayName,
    email: user?.email,
  });

  const handleGoogleSignIn = async () => {
    sfxService.playTap();
    setBusySignIn(true);
    try {
      await signInWithGoogle();
    } finally {
      setBusySignIn(false);
    }
  };

  const handleSaveCustomName = async () => {
    sfxService.playTap();
    const rawTrimmed = customNameInput.trim();
    const nextCustom = isPlaceholderName(rawTrimmed) ? '' : rawTrimmed;
    const updated = await storageService.updateUserProfile({ displayName: nextCustom });
    setCustomNameInput(updated.displayName || '');
    setNameSaved(true);
    if (typeof onDisplayNameUpdated === 'function') {
      onDisplayNameUpdated(updated);
    }
    setTimeout(() => setNameSaved(false), 1800);
  };

  const handleSyncNow = async () => {
    sfxService.playTap();
    await syncNow();
  };

  const handleSignOut = async () => {
    sfxService.playTap();
    await signOutUser();
  };

  const statusMeta = {
    synced: {
      label: 'Synced',
      cls: 'bg-[#EDF1F7] dark:bg-[#1E2B3D] border-[#C4D2E4] dark:border-[#384F6E] text-[#1B365D] dark:text-[#BFD7FF]',
      Icon: Check,
    },
    syncing: {
      label: 'Syncing...',
      cls: 'bg-[var(--primary-subtle)] border-[var(--border)] text-[var(--primary-text)]',
      Icon: Loader2,
      spin: true,
    },
    offline: {
      label: 'Offline',
      cls: 'bg-[#FEF3E2] dark:bg-[#3D260D]/60 border-[#F0D4A8] dark:border-[#6B4416] text-[#9A5B13] dark:text-[#F3BA6A]',
      Icon: CloudOff,
    },
    error: {
      label: 'Sync Error',
      cls: 'bg-[#FAF0F0] dark:bg-[#2E1B1B] border-[#E3BCBC] dark:border-[#5C3131] text-[#8C2D2D] dark:text-[#F0A8A8]',
      Icon: AlertCircle,
    },
    idle: {
      label: 'Ready',
      cls: 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)]',
      Icon: Cloud,
    },
  }[syncStatus] || {
    label: 'Ready',
    cls: 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)]',
    Icon: Cloud,
  };

  const StatusIcon = statusMeta.Icon;

  if (!firebaseEnabled) {
    return (
      <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] flex items-start gap-3">
        <CloudOff className="w-5 h-5 text-[var(--text-muted)] shrink-0 mt-0.5" />
        <div className="space-y-0.5 min-w-0">
          <span className="text-xs font-bold text-[var(--text)] block">
            Offline Guest Mode Active
          </span>
          <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
            Progress is stored locally on your device using IndexedDB. Cloud sync credentials are not configured in this build.
          </p>
          <p className="text-[11px] font-bengali text-[var(--text-muted)] leading-relaxed pt-1">
            গেস্ট মোডে আপনার অগ্রগতি শুধুমাত্র এই ব্রাউজারে সংরক্ষিত থাকে। Google দিয়ে সাইন-ইন করলে যেকোনো ব্রাউজার বা ডিভাইসে সিঙ্ক থাকবে।
          </p>
        </div>
      </div>
    );
  }

  if (authLoading) {
    return (
      <div className="p-4 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] flex items-center gap-2.5 text-xs text-[var(--text-muted)]">
        <Loader2 className="w-4 h-4 animate-spin shrink-0 text-[var(--primary-text)]" />
        <span>Checking cloud account status...</span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="p-4 lg:p-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] space-y-3.5">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <Cloud className="w-4.5 h-4.5" />
          </div>
          <div className="space-y-0.5 min-w-0 flex-1">
            <h3 className="text-sm font-bold text-[var(--text)]">Cloud Sync &amp; Backup</h3>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed">
              Sign in with Google to back up your XP, streak, SRS cards, and story progress—even if you clear browser cache or switch devices. Offline Guest Mode remains active anytime.
            </p>
            <p
              data-testid="guest-sync-note-bn"
              className="text-[11px] font-bengali text-[var(--primary-text)] bg-[var(--primary-subtle)] border border-[var(--border)] rounded-xl px-3 py-2 leading-relaxed mt-2"
            >
              গেস্ট মোডে আপনার অগ্রগতি শুধুমাত্র এই ব্রাউজারে সংরক্ষিত থাকে। Google দিয়ে সাইন-ইন করলে যেকোনো ব্রাউজার বা ডিভাইসে সিঙ্ক থাকবে।
            </p>
          </div>
        </div>

        {authError && (
          <div className="p-2.5 rounded-xl bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] text-[#8C2D2D] dark:text-[#F0A8A8] text-xs flex items-start justify-between gap-2">
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              className="text-[11px] font-bold underline cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={busySignIn}
          className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[var(--surface)] hover:bg-[#F5F1E9] dark:hover:bg-[#283548] border border-[var(--border)] text-xs lg:text-sm font-bold text-[var(--text)] flex items-center justify-center gap-2.5 shadow-2xs transition-all touch-target cursor-pointer disabled:opacity-60"
        >
          {busySignIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <GoogleMark />}
          <span>Continue with Google</span>
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 lg:p-5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <ProfileAvatar
            customPhotoURL={customPhotoURL}
            googlePhotoURL={user.photoURL}
            displayName={effectiveDisplayName}
            size="md"
            editable={true}
            showResetButton={true}
            onPhotoUpdated={(updated) => {
              setCustomPhotoURL(updated?.customPhotoURL || null);
              if (typeof onDisplayNameUpdated === 'function') {
                onDisplayNameUpdated(updated);
              }
            }}
          />
          <div className="min-w-0">
            <p className="text-sm font-bold text-[var(--text)] truncate">
              {effectiveDisplayName}
            </p>
            <p className="text-xs text-[var(--text-muted)] truncate">{user.email}</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold shrink-0 self-start sm:self-auto ${statusMeta.cls}`}
        >
          <StatusIcon className={`w-3.5 h-3.5 shrink-0 ${statusMeta.spin ? 'animate-spin' : ''}`} />
          <span>{statusMeta.label}</span>
        </span>
      </div>

      {showNameEditor && (
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] block">
            Custom Display Name
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={customNameInput}
              onChange={(e) => setCustomNameInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSaveCustomName();
                }
              }}
              maxLength={24}
              placeholder={user.displayName || 'Your name'}
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-sm font-semibold text-[var(--text)] focus:border-[var(--primary)] focus:outline-hidden"
            />
            <button
              type="button"
              onClick={handleSaveCustomName}
              className="px-3.5 py-2 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold transition-all cursor-pointer shrink-0 touch-target"
            >
              {nameSaved ? 'Saved!' : 'Save'}
            </button>
          </div>
        </div>
      )}

      <div className="pt-2 border-t border-[var(--border-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <span className="text-[11px] text-[var(--text-muted)]">
          Last synced: <strong className="text-[var(--text)]">{formatLastSynced(lastSyncedAt)}</strong>
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSyncNow}
            disabled={syncStatus === 'syncing' || syncStatus === 'offline'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold text-[var(--primary-text)] hover:border-[var(--primary)] transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
            <span>Sync Now</span>
          </button>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-xs font-bold text-[#8C2D2D] dark:text-[#F0A8A8] hover:border-[#8C2D2D] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {isAdmin && (
        <div className="pt-2 border-t border-[var(--border-light)]">
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              navigate('/admin');
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--primary-subtle)] border border-[var(--border)] text-xs font-bold text-[var(--primary-text)] hover:border-[var(--primary)] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Admin Dashboard</span>
          </button>
        </div>
      )}
    </div>
  );
}
