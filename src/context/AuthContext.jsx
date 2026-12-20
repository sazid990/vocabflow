import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
} from 'firebase/auth';
import {
  auth,
  googleProvider,
  firebaseEnabled,
  ADMIN_EMAIL,
  authPersistenceReady,
} from '../services/firebase';
import { storageService } from '../services/storageService';
import { cloudSyncService, getLocalSyncSnapshot } from '../services/cloudSyncService';
import { AuthContext } from './authContextDef';

const DEBOUNCE_MS = 2000;
const IMMEDIATE_COALESCE_MS = 180;
const REDIRECT_PENDING_KEY = 'vf_auth_redirect_pending';
const REDIRECT_TIMEOUT_MS = 10000;

function readRedirectPending() {
  try {
    return window.sessionStorage?.getItem(REDIRECT_PENDING_KEY) === '1';
  } catch {
    return false;
  }
}

function writeRedirectPending(pending) {
  try {
    if (pending) {
      window.sessionStorage?.setItem(REDIRECT_PENDING_KEY, '1');
    } else {
      window.sessionStorage?.removeItem(REDIRECT_PENDING_KEY);
    }
  } catch {}
}

function isIOSStandalonePWA() {
  if (typeof window === 'undefined') return false;
  const navStandalone = window.navigator?.standalone === true;
  const displayStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches &&
    /iPad|iPhone|iPod/i.test(window.navigator?.userAgent || '');
  return navStandalone || displayStandalone;
}

function isMobileInAppBrowser() {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator?.userAgent || '';
  const isMobile = /Android|iPhone|iPad|iPod/i.test(ua);
  const isWebView = /FBAN|FBAV|Instagram|Line\/|WhatsApp|TikTok|; wv\)/i.test(ua);
  return isMobile && isWebView;
}

function shouldUseRedirectOnly() {
  return isIOSStandalonePWA() || isMobileInAppBrowser();
}

function getFriendlyAuthError(err) {
  const code = err?.code || '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return null; // User cancelled intentionally — stay silent
  }
  if (code === 'auth/unauthorized-domain') {
    return `This domain (${window.location.hostname}) is not authorized for Google Sign-In in Firebase Console (auth/unauthorized-domain).`;
  }
  if (code === 'auth/network-request-failed') {
    return 'Network unavailable (auth/network-request-failed). You can keep learning offline and sign in later.';
  }
  if (code === 'auth/popup-blocked') {
    return 'Popup was blocked by your browser. Redirecting to Google Sign-In...';
  }
  if (
    code === 'auth/web-storage-unsupported' ||
    code === 'auth/missing-initial-state' ||
    code === 'auth/operation-not-supported-in-this-browser'
  ) {
    return `Browser storage or privacy shield blocked Google Sign-In (${code}). Allow popups and third-party cookies for this site, or try Chrome or Safari.`;
  }
  return `Could not complete Google Sign-In (${code || err?.message || 'unknown error'}). If you are using a privacy-shield browser (such as Comet or Brave), allow popups and third-party cookies for this site, or try Chrome or Safari.`;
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
  const inFlightPromiseRef = useRef(null);
  const queuedSyncRef = useRef(null); // null | { shouldPullAndMerge: boolean }
  const syncedUidRef = useRef(null);
  const syncGenRef = useRef(0);
  const resettingRef = useRef(false);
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

    if (resettingRef.current) {
      return { status: 'syncing' };
    }

    if (inFlightRef.current) {
      const prev = queuedSyncRef.current;
      queuedSyncRef.current = {
        shouldPullAndMerge: Boolean(prev?.shouldPullAndMerge || shouldPullAndMerge),
      };
      return { status: 'syncing' };
    }

    const myGen = syncGenRef.current;
    inFlightRef.current = true;
    setSyncStatus('syncing');

    const run = (async () => {
      try {
        const result = await cloudSyncService.syncWithCloud(targetUser, { shouldPullAndMerge });
        if (myGen !== syncGenRef.current) {
          return result;
        }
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
        if (myGen !== syncGenRef.current) {
          return { status: 'idle' };
        }
        const isOffline =
          (typeof navigator !== 'undefined' && navigator.onLine === false) ||
          err?.code === 'unavailable';
        setSyncStatus(isOffline ? 'offline' : 'error');
        return { status: isOffline ? 'offline' : 'error', error: err };
      } finally {
        inFlightRef.current = false;
        inFlightPromiseRef.current = null;
        const queued = queuedSyncRef.current;
        queuedSyncRef.current = null;
        if (
          !resettingRef.current &&
          myGen === syncGenRef.current &&
          queued &&
          userRef.current?.uid === targetUser.uid &&
          executeSyncRef.current
        ) {
          executeSyncRef.current(targetUser, queued);
        }
      }
    })();

    inFlightPromiseRef.current = run;
    return run;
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
    let redirectSettled = false;
    let authStateSettled = false;
    let redirectUser = null;
    let observedUser = null;
    let sawRedirectError = false;
    let unsubscribe = () => {};

    const finalizeBootIfReady = () => {
      if (!active || !redirectSettled || !authStateSettled) return;
      const resolvedUser = observedUser || redirectUser || auth.currentUser || null;
      setUser(resolvedUser);
      setAuthLoading(false);

      if (resolvedUser) {
        writeRedirectPending(false);
        if (syncedUidRef.current !== resolvedUser.uid) {
          syncedUidRef.current = resolvedUser.uid;
          executeSync(resolvedUser, { shouldPullAndMerge: true });
        }
      } else {
        if (readRedirectPending()) {
          writeRedirectPending(false);
          if (!sawRedirectError) {
            setAuthError(
              'Google Sign-In redirect did not complete. Your browser privacy shield or third-party cookie blocking likely cleared the login session. Allow popups and third-party cookies for this site, or try Chrome or Safari.'
            );
          }
        }
        syncedUidRef.current = null;
        clearPendingTimer();
        setSyncStatus(
          typeof navigator !== 'undefined' && navigator.onLine === false ? 'offline' : 'idle'
        );
      }
    };

    const timeoutId = setTimeout(() => {
      if (!redirectSettled && active) {
        console.warn('getRedirectResult timed out; proceeding with current auth state.');
        redirectSettled = true;
        finalizeBootIfReady();
      }
    }, REDIRECT_TIMEOUT_MS);

    Promise.resolve(authPersistenceReady)
      .then(() => getRedirectResult(auth))
      .then((result) => {
        if (!active) return;
        redirectUser = result?.user || null;
      })
      .catch((err) => {
        if (!active) return;
        sawRedirectError = true;
        writeRedirectPending(false);
        const msg = getFriendlyAuthError(err);
        if (msg) setAuthError(msg);
      })
      .finally(() => {
        clearTimeout(timeoutId);
        if (!active) return;
        redirectSettled = true;
        finalizeBootIfReady();
      });

    unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!active) return;
      observedUser = firebaseUser || null;
      authStateSettled = true;

      if (!redirectSettled) {
        // Wait for getRedirectResult to finish before finalizing Guest state
        if (observedUser) {
          setUser(observedUser);
        }
        return;
      }

      finalizeBootIfReady();
    });

    return () => {
      active = false;
      clearTimeout(timeoutId);
      unsubscribe();
    };
  }, [executeSync]);

  const signInWithGoogle = useCallback(async () => {
    if (!firebaseEnabled || !auth || !googleProvider) {
      setAuthError('Cloud sync is not configured in this build.');
      return null;
    }
    setAuthError(null);

    try {
      await authPersistenceReady;
    } catch {}

    if (shouldUseRedirectOnly()) {
      try {
        writeRedirectPending(true);
        await signInWithRedirect(auth, googleProvider);
      } catch (err) {
        writeRedirectPending(false);
        const msg = getFriendlyAuthError(err);
        if (msg) setAuthError(msg);
      }
      return null;
    }

    try {
      const result = await signInWithPopup(auth, googleProvider);
      writeRedirectPending(false);
      return result.user;
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/popup-blocked') {
        const notice = getFriendlyAuthError(err);
        if (notice) setAuthError(notice);
        try {
          writeRedirectPending(true);
          await signInWithRedirect(auth, googleProvider);
        } catch (redirErr) {
          writeRedirectPending(false);
          const redirMsg = getFriendlyAuthError(redirErr);
          if (redirMsg) setAuthError(redirMsg);
        }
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

  const resetAllLearningProgress = useCallback(async () => {
    // 1. Cancel pending debounced syncs and invalidate any stale in-flight sync callbacks
    clearPendingTimer();
    queuedSyncRef.current = null;
    syncGenRef.current += 1;
    resettingRef.current = true;

    try {
      // Wait for any already-running background write to finish so the reset write wins last
      if (inFlightPromiseRef.current) {
        try {
          await inFlightPromiseRef.current;
        } catch {}
      }

      // 2. Immediately clear all local learning progress while keeping Google session, name & theme
      await storageService.resetLearningProgressPreservingIdentity();
      setDataVersion((v) => v + 1);

      const currentUser = auth?.currentUser || userRef.current;
      if (!firebaseEnabled || !currentUser?.uid) {
        setLastSyncedAt(null);
        return { ok: true, localReset: true, cloudStatus: 'guest' };
      }

      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        setSyncStatus('offline');
        return { ok: true, localReset: true, cloudStatus: 'offline' };
      }

      // 3. Overwrite Firestore summary & progress docs with the clean reset state (no merge)
      setSyncStatus('syncing');
      try {
        const freshSnapshot = await getLocalSyncSnapshot();
        const result = await cloudSyncService.overwriteCloudProgress(currentUser, freshSnapshot);
        if (result.status === 'synced') {
          setSyncStatus('synced');
          setLastSyncedAt(result.syncedAt);
          return { ok: true, localReset: true, cloudStatus: 'synced', syncedAt: result.syncedAt };
        }
        setSyncStatus(result.status === 'offline' ? 'offline' : 'idle');
        return { ok: true, localReset: true, cloudStatus: result.status };
      } catch (err) {
        console.warn('Cloud reset overwrite failed:', err);
        const isOffline =
          (typeof navigator !== 'undefined' && navigator.onLine === false) ||
          err?.code === 'unavailable';
        setSyncStatus(isOffline ? 'offline' : 'error');
        return {
          ok: true,
          localReset: true,
          cloudStatus: isOffline ? 'offline' : 'error',
          error: err,
        };
      }
    } finally {
      resettingRef.current = false;
    }
  }, []);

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
    resetAllLearningProgress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
