/**
 * goalReminderService.js — 24-Hour Daily Goal Tracking & Missed-Goal Reminders
 *
 * Stores compact daily goal snapshots in storageService (localStorage + IndexedDB):
 *   { [YYYY-MM-DD]: { date, target, completed, updatedAt, reminderSent, browserNotified } }
 *
 * When a new local calendar day begins (or >= 24h elapsed since a prior incomplete day),
 * computes completed vs remaining counts and delivers a concise Bengali reminder via:
 *   1. Browser / PWA Notification API (when permission is granted & enabled)
 *   2. Calm dismissible in-app banner on Home (always available on iOS PWA / no permission)
 */
import { storageService, getLocalDateString } from './storageService';

const MS_PER_DAY = 24 * 60 * 60 * 1000;
const MAX_HISTORY_DAYS = 30;

function computeDailyCompleted(stats) {
  if (!stats) return 0;
  return (
    (Number(stats.todayWordsCount) || 0) +
    (Number(stats.reviewsTodayCount) || 0) +
    (Number(stats.storiesTodayCount) || 0) * 5
  );
}

function pruneHistory(historyMap) {
  const keys = Object.keys(historyMap || {}).sort();
  if (keys.length <= MAX_HISTORY_DAYS) return historyMap;
  const keep = keys.slice(keys.length - MAX_HISTORY_DAYS);
  const pruned = {};
  keep.forEach((k) => {
    pruned[k] = historyMap[k];
  });
  return pruned;
}

export function buildMissedGoalMessage({ target, completed, remaining }) {
  return `গতকালের লক্ষ্য (${target}টি): ${completed}টি সম্পন্ন হয়েছে, ${remaining}টি বাকি ছিল। আজকের লক্ষ্য পূরণ করুন!`;
}

export function getNotificationPermissionState() {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  return Notification.permission || 'default';
}

export async function requestReminderPermission() {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }
  try {
    if (Notification.permission === 'granted' || Notification.permission === 'denied') {
      return Notification.permission;
    }
    return await Notification.requestPermission();
  } catch {
    return Notification.permission || 'default';
  }
}

async function sendBrowserNotification(messageBn, tag) {
  if (getNotificationPermissionState() !== 'granted') return false;

  const title = 'VocabFlow • দৈনিক লক্ষ্য রিমাইন্ডার';
  const options = {
    body: messageBn,
    icon: '/pwa-192x192.png',
    badge: '/pwa-192x192.png',
    tag: tag || 'vocabflow-goal-reminder',
    renotify: false,
  };

  // Prefer Service Worker registration notification (works better on Android/PWA)
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(title, options);
        return true;
      }
    }
  } catch {
    // Fall back to Notification constructor below
  }

  try {
    if (typeof Notification === 'function') {
      new Notification(title, options);
      return true;
    }
  } catch {
    // Ignore restricted WebView environments
  }
  return false;
}

/**
 * Updates today's snapshot in dailyGoalHistory while keeping prior days untouched.
 */
export async function syncTodayGoalSnapshot(statsOverride = null) {
  const stats = statsOverride || (await storageService.getUserStats());
  const today = getLocalDateString();
  const target = Math.max(1, Number(stats?.dailyGoal) || 10);
  const completed = computeDailyCompleted(stats);
  const history = await storageService.getDailyGoalHistory();
  const existing = history[today];

  const nextEntry = {
    date: today,
    target,
    completed,
    updatedAt: Date.now(),
    reminderSent: Boolean(existing?.reminderSent),
    browserNotified: Boolean(existing?.browserNotified),
  };

  const nextHistory = pruneHistory({
    ...history,
    [today]: nextEntry,
  });
  await storageService.saveDailyGoalHistory(nextHistory);
  return nextEntry;
}

/**
 * Checks whether the most recent previous tracked day (or >= 24h old prior day)
 * ended with an incomplete goal and has not been dismissed yet.
 * Fires the browser notification at most once per missed day.
 */
export async function evaluateMissedGoalReminder(nowMs = Date.now()) {
  const today = getLocalDateString(new Date(nowMs));
  const [history, prefs] = await Promise.all([
    storageService.getDailyGoalHistory(),
    storageService.getUserPreferences(),
  ]);

  if (prefs?.goalReminderEnabled === false) {
    return null;
  }

  const priorDates = Object.keys(history || {})
    .filter((d) => d && d < today)
    .sort()
    .reverse();

  if (priorDates.length === 0) return null;

  const latestPriorDate = priorDates[0];
  const entry = history[latestPriorDate];
  if (!entry || entry.reminderSent) return null;

  const target = Math.max(1, Number(entry.target) || 10);
  const completed = Math.max(0, Number(entry.completed) || 0);
  if (completed >= target) return null;

  // Ensure it's genuinely a new day or >= 24h elapsed since that entry
  const isPriorCalendarDay = entry.date < today;
  const elapsed24h = nowMs - (Number(entry.updatedAt) || 0) >= MS_PER_DAY;
  if (!isPriorCalendarDay && !elapsed24h) return null;

  const remaining = Math.max(0, target - completed);
  const messageBn = buildMissedGoalMessage({ target, completed, remaining });

  // Fire browser/PWA notification once per missed day if permission is granted
  if (!entry.browserNotified && getNotificationPermissionState() === 'granted') {
    const notified = await sendBrowserNotification(messageBn, `vf-goal-${entry.date}`);
    if (notified) {
      const updated = {
        ...history,
        [entry.date]: {
          ...entry,
          browserNotified: true,
        },
      };
      await storageService.saveDailyGoalHistory(updated);
    }
  }

  return {
    date: entry.date,
    target,
    completed,
    remaining,
    messageBn,
  };
}

/**
 * Marks a missed-goal date as dismissed/handled so it never re-fires on reload.
 */
export async function dismissMissedGoalReminder(date) {
  if (!date) return;
  const history = await storageService.getDailyGoalHistory();
  if (!history[date]) return;
  const updated = {
    ...history,
    [date]: {
      ...history[date],
      reminderSent: true,
      browserNotified: true,
    },
  };
  await storageService.saveDailyGoalHistory(updated);
}

/**
 * Schedules a lightweight in-session check just after next local midnight
 * (capped to <= 24h) so long-open PWA sessions fire the reminder across day rollovers.
 */
export function scheduleNextDayReminderCheck(onMissed) {
  if (typeof window === 'undefined') return () => {};
  const now = new Date();
  const nextMidnight = new Date(now);
  nextMidnight.setHours(24, 0, 2, 0);
  const delayMs = Math.min(MS_PER_DAY, Math.max(1000, nextMidnight.getTime() - now.getTime()));

  const timerId = window.setTimeout(async () => {
    try {
      const missed = await evaluateMissedGoalReminder();
      if (missed && typeof onMissed === 'function') {
        onMissed(missed);
      }
    } catch {
      // Ignore background timer errors
    }
  }, delayMs);

  return () => window.clearTimeout(timerId);
}

export const goalReminderService = {
  syncTodayGoalSnapshot,
  evaluateMissedGoalReminder,
  dismissMissedGoalReminder,
  requestReminderPermission,
  getNotificationPermissionState,
  scheduleNextDayReminderCheck,
  buildMissedGoalMessage,
};
