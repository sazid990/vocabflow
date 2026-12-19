import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from 'firebase/auth';
import { auth, googleProvider, firebaseEnabled, ADMIN_EMAIL } from '../services/firebase';
import { storageService } from '../services/storageService';
import { cloudSyncService } from '../services/cloudSyncService';
import { AuthContext } from './authContextDef';

const DEBOUNCE_MS = 2000;
const IMMEDIATE_COALESCE_MS = 180;

function isIOSStandalonePWA() {
  if (typeof window === 'undefined') return false;
  const navStandalone = window.navigator?.standalone === true;
  const displayStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches &&
    /iPad|iPhone|iPod/i.test(window.navigator?.userAgent || '');
  return navStandalone || displayStandalone;
}

function getFriendlyAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return null; // User cancelled intentionally — stay silent
  }
  if (code === 'auth/unauthorized-domain') {
    return 'This domain is not authorized for Google Sign-In in Firebase Console.';
  }
  if (code === 'auth/network-request-failed') {
    return 'Network unavailable. You can keep learning offline and sign in later.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Popup was blocked by the browser. Redirecting to Google Sign-In...';
  }
  return 'Could not complete Google Sign-In. Please try again.';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(firebaseEnabled);
  const [authError, setAuthError] = useState(null);
  const [syncStatus, setSyncStatus] = useState(() =>
    typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle'
  );
  const [lastSyncedAt, setLastSyncedAt] = useState(() => storageService.getLastSyncTimestamp());
  const [dataVersion, setDataVersion] = useState(0);
  const [announcement, setAnnouncement] = useState({
    announcementActive: false,
    announcementText: '',
    updatedAt: null,
  });

  const userRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const inFlightRef = useRef(false);
  const queuedSyncRef = useRef(null); // null | { shouldPullAndMerge: boolean }
  const syncedUidRef = useRef(null);
  const executeSyncRef = useRef(null);

  useEffect(() => {
    userRef.current = user;
  }, [user]);

  const isAdmin = Boolean(
    user?.email &&
      ADMIN_EMAIL &&
      user.email.toLowerCase() === ADMIN_EMAIL &&
      user.emailVerified
  );

  const clearPendingTimer = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  };

  const executeSync = useCallback(async (targetUser, { shouldPullAndMerge = false } = {}) => {
    if (!firebaseEnabled || !targetUser?.uid) return { status: 'idle' };

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setSyncStatus('offline');
      return { status: 'offline' };
    }

    if (inFlightRef.current) {
      const prev = queuedSyncRef.current;
      queuedSyncRef.current = {
        shouldPullAndMerge: Boolean(prev?.shouldPullAndMerge || shouldPullAndMerge),
      };
      return { status: 'syncing' };
    }

    inFlightRef.current = true;
    setSyncStatus('syncing');

    try {
      const result = await cloudSyncService.syncWithCloud(targetUser, { shouldPullAndMerge });
      if (result.status === 'synced') {
        setSyncStatus('synced');
        setLastSyncedAt(result.syncedAt);
        if (result.restored) {
          setDataVersion((v) => v + 1);
        }
      } else if (result.status === 'offline') {
        setSyncStatus('offline');
      } else {
        setSyncStatus('idle');
      }
      return result;
    } catch (err) {
      console.warn('Cloud sync error:', err);
      const isOffline =
        (typeof navigator !== 'undefined' && navigator.onLine === false) ||
        err?.code === 'unavailable';
      setSyncStatus(isOffline ? 'offline' : 'error');
      return { status: isOffline ? 'offline' : 'error', error: err };
    } finally {
      inFlightRef.current = false;
      const queued = queuedSyncRef.current;
      queuedSyncRef.current = null;
      if (queued && userRef.current?.uid === targetUser.uid && executeSyncRef.current) {
        executeSyncRef.current(targetUser, queued);
      }
    }
  }, []);

  useEffect(() => {
    executeSyncRef.current = executeSync;
  }, [executeSync]);

  const scheduleSync = useCallback(
    (delayMs = DEBOUNCE_MS, { shouldPullAndMerge = false } = {}) => {
      if (!firebaseEnabled || !userRef.current?.uid) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncStatus('offline');
        return;
      }
      clearPendingTimer();
      debounceTimerRef.current = setTimeout(() => {
        debounceTimerRef.current = null;
        if (userRef.current?.uid) {
          executeSync(userRef.current, { shouldPullAndMerge });
        }
      }, delayMs);
    },
    [executeSync]
  );

  const refreshAnnouncement = useCallback(async () => {
    const data = await cloudSyncService.fetchGlobalAnnouncement();
    setAnnouncement(data);
    return data;
  }, []);

  // Load global announcement once on startup
  useEffect(() => {
    if (!firebaseEnabled) return;
    cloudSyncService
      .fetchGlobalAnnouncement()
      .then((data) => setAnnouncement(data))
      .catch(() => {});
  }, []);

  // Subscribe to storage mutations for debounced/immediate cloud push
  useEffect(() => {
    storageService.setChangeListener((_key, _val, opts) => {
      if (!userRef.current?.uid) return;
      const delay = opts?.immediate ? IMMEDIATE_COALESCE_MS : DEBOUNCE_MS;
      scheduleSync(delay, { shouldPullAndMerge: false });
    });
    return () => {
      storageService.setChangeListener(null);
      clearPendingTimer();
    };
  }, [scheduleSync]);

  // Retry cloud sync automatically when reconnecting online
  useEffect(() => {
    const handleOnline = () => {
      if (userRef.current?.uid) {
        executeSync(userRef.current, { shouldPullAndMerge: false });
      } else {
        setSyncStatus('idle');
      }
    };
    const handleOffline = () => {
      setSyncStatus('offline');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [executeSync]);

  // Observe Firebase Auth state & handle redirect sign-in result
  useEffect(() => {
    if (!firebaseEnabled || !auth) {
      return undefined;
    }

    let active = true;
    getRedirectResult(auth).catch((err) => {
      const msg = getFriendlyAuthError(err);
      if (active && msg) setAuthError(msg);
    });

    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!active) return;
      setUser(firebaseUser || null);
      setAuthLoading(false);

      if (firebaseUser) {
        if (syncedUidRef.current !== firebaseUser.uid) {
          syncedUidRef.current = firebaseUser.uid;
          executeSync(firebaseUser, { shouldPullAndMerge: true });
        }
      } else {
        syncedUidRef.current = null;
        clearPendingTimer();
        setSyncStatus(
          typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle'
        );
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [executeSync]);

  const signInWithGoogle = useCallback(async () => {
    if (!firebaseEnabled || !auth || !googleProvider) {
      setAuthError('Cloud sync is not configured in this build.');
      return null;
    }
    setAuthError(null);

    if (isIOSStandalonePWA()) {
      await signInWithRedirect(auth, googleProvider);
      return null;
    }

    try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
    } catch (err) {
      const code = err?.code || '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/operation-not-supported-in-this-browser'
      ) {
        await signInWithRedirect(auth, googleProvider);
        return null;
      }
      const msg = getFriendlyAuthError(err);
      if (msg) setAuthError(msg);
      return null;
    }
  }, []);

  const signOutUser = useCallback(async () => {
    clearPendingTimer();
    setAuthError(null);
    const currentUser = userRef.current;

    try {
      // 1. Flush any pending progress for the departing user before signing out
      if (
        firebaseEnabled &&
        currentUser?.uid &&
        typeof navigator !== 'undefined' &&
        navigator.onLine !== false
      ) {
        try {
          await executeSync(currentUser, { shouldPullAndMerge: false });
        } catch (flushErr) {
          console.warn('Pre-signout sync flush skipped:', flushErr);
        }
      }

      // 2. Sign out from Firebase Auth
      if (firebaseEnabled && auth) {
        await signOut(auth);
      }

      // 3. Wipe local personal progress/profile keys (preserving theme & voice/device prefs)
      await storageService.clearUserAccountData();

      // 4. Reset auth/sync state & bump dataVersion so UI immediately resets to clean Guest
      syncedUidRef.current = null;
      queuedSyncRef.current = null;
      setUser(null);
      setLastSyncedAt(null);
      setSyncStatus(
        typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle'
      );
      setDataVersion((v) => v + 1);
    } catch (err) {
      console.warn('Sign out error:', err);
    }
  }, [executeSync]);

  const syncNow = useCallback(async () => {
    if (!userRef.current?.uid) return { status: 'idle' };
    clearPendingTimer();
    return executeSync(userRef.current, { shouldPullAndMerge: true });
  }, [executeSync]);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  const value = {
    user,
    isAdmin,
    authLoading,
    authError,
    clearAuthError,
    firebaseEnabled,
    syncStatus,
    lastSyncedAt,
    dataVersion,
    announcement,
    refreshAnnouncement,
    signInWithGoogle,
    signOutUser,
    syncNow,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
