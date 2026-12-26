/**
 * appRefresh.js — Shared safe refresh helper for VocabFlow PWA & Web
 * Checks for Service Worker updates, safely flushes/syncs cloud state when online,
 * and performs a clean page reload without ever throwing offline errors.
 */

let refreshInFlight = false;

const DEFAULT_MIN_SPIN_MS = 350;
const DEFAULT_SW_TIMEOUT_MS = 800;
const DEFAULT_SYNC_TIMEOUT_MS = 1200;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout(promise, ms) {
  return Promise.race([
    Promise.resolve(promise).catch(() => null),
    delay(ms).then(() => null),
  ]);
}

const PRESERVED_CACHE_NAMES = new Set([
  'google-fonts-cache',
  'gstatic-fonts-cache',
]);

async function checkServiceWorkerUpdate(timeoutMs = DEFAULT_SW_TIMEOUT_MS) {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) {
    return null;
  }
  try {
    const registration = await withTimeout(
      navigator.serviceWorker.getRegistration(),
      timeoutMs
    );
    if (!registration) return null;

    if (registration.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
    }

    if (navigator.onLine !== false && typeof registration.update === 'function') {
      await withTimeout(registration.update(), timeoutMs);
      if (registration.waiting) {
        registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
    }

    return registration;
  } catch {
    // Offline or service worker update unavailable — ignore safely
    return null;
  }
}

async function clearRuntimeCaches(registration, timeoutMs = DEFAULT_SW_TIMEOUT_MS) {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  // Avoid racing with an active service worker installation populating precache
  if (registration && registration.installing) return;
  try {
    const keys = await withTimeout(window.caches.keys(), timeoutMs);
    if (!Array.isArray(keys)) return;
    const staleKeys = keys.filter((key) => !PRESERVED_CACHE_NAMES.has(key));
    if (staleKeys.length === 0) return;
    await withTimeout(
      Promise.allSettled(staleKeys.map((key) => window.caches.delete(key))),
      timeoutMs
    );
  } catch {
    // Ignore cache deletion errors safely
  }
}

async function syncPendingState(syncFn, timeoutMs = DEFAULT_SYNC_TIMEOUT_MS) {
  if (typeof syncFn !== 'function') return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
  try {
    await withTimeout(syncFn(), timeoutMs);
  } catch {
    // Never block reload if cloud sync fails or user is offline
  }
}

const DISABLED_PTR_PREFIXES = ['/learn/', '/review/', '/challenge/', '/story/'];
const DISABLED_PTR_EXACT = new Set(['/learn', '/challenge', '/story']);

export function isPullToRefreshDisabled(pathname = '') {
  if (!pathname) return false;
  if (DISABLED_PTR_EXACT.has(pathname)) return true;
  return DISABLED_PTR_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

/**
 * Triggers a safe app refresh:
 * - Prevents duplicate concurrent calls
 * - Briefly lets refresh UI spin for tactile feedback
 * - Triggers SW update check, activates any waiting SW, clears stale caches when online
 * - Syncs optional cloud state safely
 * - Calls window.location.reload()
 */
export async function triggerAppRefresh({
  syncFn,
  minDelayMs = DEFAULT_MIN_SPIN_MS,
  swTimeoutMs = DEFAULT_SW_TIMEOUT_MS,
  syncTimeoutMs = DEFAULT_SYNC_TIMEOUT_MS,
} = {}) {
  if (refreshInFlight) return false;
  refreshInFlight = true;

  try {
    const swTask = checkServiceWorkerUpdate(swTimeoutMs).then((registration) =>
      clearRuntimeCaches(registration, swTimeoutMs)
    );
    await Promise.allSettled([
      delay(minDelayMs),
      swTask,
      syncPendingState(syncFn, syncTimeoutMs),
    ]);
  } finally {
    if (typeof window !== 'undefined' && window.location) {
      window.location.reload();
    }
    // Safety reset in case reload is stubbed or aborted
    setTimeout(() => {
      refreshInFlight = false;
    }, 2000);
  }

  return true;
}
