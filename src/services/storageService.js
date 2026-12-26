/**
 * storageService.js — Offline-First Persistence for VocabFlow
 * Backed by idb-keyval (IndexedDB) with synchronized localStorage fallback.
 * Schema v2: Compact, sync-ready for Firebase/Firestore with updatedAt timestamps.
 */
import { get, set, del, clear } from 'idb-keyval';
import { MILESTONES_26, getMilestoneProgress } from '../constants/milestones';
import { sfxService } from './sfxService';
import {
  DEFAULT_SPEECH_RATE,
  SPEECH_UPDATED_EVENT,
  normalizeSpeechRate,
} from '../constants/speech';

export { MILESTONES_26, getMilestoneProgress };

export const STORAGE_KEYS = {
  USER_STATS: 'vocabflow_user_stats',
  USER_PROFILE: 'vocabflow_user_profile',
  USER_PREFERENCES: 'vocabflow_user_preferences',
  COMPLETED_BATCHES: 'vocabflow_completed_batches',
  COMPLETED_STORIES: 'vocabflow_completed_stories',
  SRS_ITEMS: 'vocabflow_srs_items',
  WEAK_WORDS: 'vocabflow_weak_words',
  BOOKMARKS: 'vocabflow_bookmarks',
  SPEECH_SETTINGS: 'vocabflow_speech_settings',
  ACTIVE_SESSION: 'vocabflow_active_session',
  CHALLENGE_SCORES: 'vocabflow_challenge_scores',
  DAILY_CHALLENGE: 'vocabflow_daily_challenge',
  DAILY_GOAL_HISTORY: 'vocabflow_daily_goal_history',
  LAST_SYNC: 'vocabflow_last_sync_timestamp',
  OWNER_UID: 'vocabflow_owner_uid',
  CUSTOM_PHOTO: 'vocabflow_custom_photo_url',
};

export function getLocalDateString(d = new Date()) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const MILESTONES = MILESTONES_26;

export function getMilestoneInfo(wordsCount = 0) {
  const p = getMilestoneProgress(wordsCount);
  return {
    ...p,
    current: {
      ...p.current,
      id: `M${p.current.number}`,
      name: p.current.title,
      name_bn: p.current.titleBn,
      requiredWords: p.current.target,
      words: p.current.target,
    },
    next: p.next
      ? {
          ...p.next,
          id: `M${p.next.number}`,
          name: p.next.title,
          name_bn: p.next.titleBn,
          requiredWords: p.next.target,
          words: p.next.target,
        }
      : null,
    progressPercent: p.percentToNext,
    wordsToNext: p.wordsRemaining,
    wordsCount: p.termsCollected,
  };
}

const DEFAULT_USER_STATS = {
  xp: 0,
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  studyDates: [],
  rescuesAvailable: 1,
  rescuedDates: [],
  dailyGoal: 10,
  todayWordsCount: 0,
  todayDate: getLocalDateString(),
  reviewsTodayCount: 0,
  reviewsTodayDate: getLocalDateString(),
  storiesTodayCount: 0,
  storiesTodayDate: getLocalDateString(),
  totalWordsStudied: 0,
  milestone: 1,
  updatedAt: Date.now(),
};

const DEFAULT_USER_PROFILE = {
  displayName: '',
  customPhotoURL: null,
  customPhotoUpdatedAt: 0,
  avatarInitials: 'L',
  startingLevel: 'A0',
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

const DEFAULT_USER_PREFERENCES = {
  dailyGoal: 10,
  listeningExercises: true,
  autoPlayAudio: true,
  soundEffects: true,
  bengaliAssist: true,
  motivationalCheers: true,
  goalReminderEnabled: true,
  startingLevel: 'A0',
  updatedAt: Date.now(),
};

const DEFAULT_SPEECH_SETTINGS = {
  rate: DEFAULT_SPEECH_RATE,
  pitch: 1.0,
  voiceUri: null,
  accent: 'en-US',
  voiceGender: 'female',
};

/**
 * Normalizes raw SRS data to compact format:
 * { r: reps, i: intervalDays, e: easeFactor, d: dueTimestamp, m: mistakes }
 */
export function normalizeCompactSRS(raw) {
  if (!raw || typeof raw !== 'object') {
    return { r: 0, i: 0, e: 2.5, d: 0, m: 0 };
  }
  return {
    r: raw.r ?? raw.reps ?? raw.repetitions ?? 0,
    i: raw.i ?? raw.intervalDays ?? raw.interval ?? 0,
    e: Number(Number(raw.e ?? raw.easeFactor ?? 2.5).toFixed(2)),
    d: raw.d ?? raw.nextReview ?? raw.dueTimestamp ?? 0,
    m: raw.m ?? raw.mistakes ?? 0,
  };
}

// Generic safe storage getter
async function safeGet(key, defaultValue) {
  try {
    const val = await get(key);
    if (val !== undefined && val !== null) {
      return val;
    }
  } catch (err) {
    console.warn(`IndexedDB read error for ${key}:`, err);
  }

  // Fallback to localStorage
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {}

  return defaultValue;
}

// Change listener hook for offline-first cloud sync (avoids circular imports)
let _changeListener = null;
let _suppressChangeNotify = false;

const NON_SYNC_KEYS = new Set([
  STORAGE_KEYS.ACTIVE_SESSION,
  STORAGE_KEYS.LAST_SYNC,
  STORAGE_KEYS.OWNER_UID,
]);

// Generic safe storage setter
async function safeSet(key, value, notifyOptions = null) {
  // Sync to localStorage for instant synchronous reads
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}

  if (typeof window !== 'undefined' && key === STORAGE_KEYS.USER_STATS) {
    try {
      window.dispatchEvent(new CustomEvent('vocabflow:stats-updated', { detail: value }));
    } catch {}
  }

  // Async save to IndexedDB
  try {
    await set(key, value);
  } catch (err) {
    console.warn(`IndexedDB write error for ${key}:`, err);
  }

  if (!_suppressChangeNotify && _changeListener && !NON_SYNC_KEYS.has(key)) {
    try {
      _changeListener(key, value, notifyOptions || {});
    } catch {}
  }
}

// Mutex queue to serialize concurrent USER_STATS read-modify-write transactions
let _statsWriteQueue = Promise.resolve();

export const storageService = {
  // ─── Cloud Sync Change Hook ───
  setChangeListener(fn) {
    _changeListener = typeof fn === 'function' ? fn : null;
  },

  async runWithoutSyncNotify(asyncFn) {
    const prev = _suppressChangeNotify;
    _suppressChangeNotify = true;
    try {
      return await asyncFn();
    } finally {
      _suppressChangeNotify = prev;
    }
  },

  getLastSyncTimestamp() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LAST_SYNC);
      if (!raw) return null;
      const n = Number(JSON.parse(raw));
      return Number.isFinite(n) && n > 0 ? n : null;
    } catch {
      return null;
    }
  },

  async setLastSyncTimestamp(ts = Date.now()) {
    await safeSet(STORAGE_KEYS.LAST_SYNC, ts);
    return ts;
  },

  getOwnerUid() {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.OWNER_UID);
      if (!raw) return null;
      const val = raw.trim();
      return val.length > 0 ? val : null;
    } catch {
      return null;
    }
  },

  setOwnerUid(uid) {
    if (typeof window === 'undefined') return;
    try {
      if (uid && String(uid).trim()) {
        localStorage.setItem(STORAGE_KEYS.OWNER_UID, String(uid).trim());
      } else {
        localStorage.removeItem(STORAGE_KEYS.OWNER_UID);
      }
    } catch {}
  },

  clearOwnerUid() {
    this.setOwnerUid(null);
  },

  getCustomPhotoURL() {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_PHOTO);
      if (!raw || raw === 'null') return null;
      return raw.startsWith('data:image/') ? raw : null;
    } catch {
      return null;
    }
  },

  async setCustomPhotoURL(dataUrlOrNull) {
    const clean =
      typeof dataUrlOrNull === 'string' && dataUrlOrNull.startsWith('data:image/')
        ? dataUrlOrNull
        : null;
    const now = Date.now();
    try {
      if (clean) {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_PHOTO, clean);
      } else {
        localStorage.removeItem(STORAGE_KEYS.CUSTOM_PHOTO);
      }
    } catch {}
    const updated = await this.updateUserProfile({
      customPhotoURL: clean,
      customPhotoUpdatedAt: now,
    });
    return updated;
  },

  // ─── User Stats & Daily Progress ───
  async getUserStats() {
    const raw = await safeGet(STORAGE_KEYS.USER_STATS, DEFAULT_USER_STATS);
    const todayStr = getLocalDateString();
    const stats = {
      ...DEFAULT_USER_STATS,
      ...(raw || {}),
      studyDates: Array.isArray(raw?.studyDates) ? raw.studyDates : [],
      rescuedDates: Array.isArray(raw?.rescuedDates) ? raw.rescuedDates : [],
      rescuesAvailable: typeof raw?.rescuesAvailable === 'number' ? raw.rescuesAvailable : 1,
      streak: typeof raw?.streak === 'number' ? raw.streak : 0,
      longestStreak: typeof raw?.longestStreak === 'number' ? raw.longestStreak : (raw?.streak || 0),
      xp: typeof raw?.xp === 'number' ? raw.xp : 0,
      dailyGoal: typeof raw?.dailyGoal === 'number' ? raw.dailyGoal : 10,
      todayWordsCount: typeof raw?.todayWordsCount === 'number' ? raw.todayWordsCount : 0,
      reviewsTodayCount: typeof raw?.reviewsTodayCount === 'number' ? raw.reviewsTodayCount : 0,
      reviewsTodayDate: raw?.reviewsTodayDate || todayStr,
      storiesTodayCount: typeof raw?.storiesTodayCount === 'number' ? raw.storiesTodayCount : 0,
      storiesTodayDate: raw?.storiesTodayDate || todayStr,
      milestone: raw?.milestone || 1,
    };
    let changed = false;

    // Check if daily counters need reset
    if (stats.todayDate !== todayStr) {
      stats.todayWordsCount = 0;
      stats.todayDate = todayStr;
      changed = true;
    }
    if (stats.reviewsTodayDate !== todayStr) {
      stats.reviewsTodayCount = 0;
      stats.reviewsTodayDate = todayStr;
      changed = true;
    }
    if (stats.storiesTodayDate !== todayStr) {
      stats.storiesTodayCount = 0;
      stats.storiesTodayDate = todayStr;
      changed = true;
    }

    if (changed) {
      stats.updatedAt = Date.now();
      await safeSet(STORAGE_KEYS.USER_STATS, stats);
    }
    return stats;
  },

  updateUserStats(updater, notifyOptions = null) {
    const task = _statsWriteQueue.then(async () => {
      const current = await this.getUserStats();
      const resolved = typeof updater === 'function' ? updater(current) : updater;
      const updated = {
        ...current,
        ...resolved,
        updatedAt: Date.now(),
      };
      await safeSet(STORAGE_KEYS.USER_STATS, updated, notifyOptions);
      return updated;
    });
    _statsWriteQueue = task.catch(() => {});
    return task;
  },

  async addXP(points) {
    if (!points || points <= 0) return this.getUserStats();
    return this.updateUserStats((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + points,
    }));
  },

  async recordStudiedWordCount(count = 0) {
    const today = getLocalDateString();
    return this.updateUserStats((prev) => {
      const isNewDay = prev.todayDate !== today;
      let streak = prev.streak || 0;
      let longestStreak = prev.longestStreak || 0;
      let rescuesAvailable = prev.rescuesAvailable ?? 1;
      const studyDates = Array.isArray(prev.studyDates) ? [...prev.studyDates] : [];
      const rescuedDates = Array.isArray(prev.rescuedDates) ? [...prev.rescuedDates] : [];

      if (!studyDates.includes(today)) {
        studyDates.push(today);
      }

      if (!prev.lastActiveDate) {
        // First active day ever!
        streak = 1;
        longestStreak = Math.max(longestStreak, 1);
      } else if (prev.lastActiveDate === today) {
        // Already active today; guarantee at least 1
        streak = Math.max(1, streak);
        longestStreak = Math.max(longestStreak, streak);
      } else {
        const dToday = new Date(today + 'T00:00:00');
        const dLast = new Date(prev.lastActiveDate + 'T00:00:00');
        const diffDays = Math.round((dToday - dLast) / 86400000);

        if (diffDays === 1) {
          // Consecutive active day!
          streak += 1;
          if (streak % 7 === 0 && rescuesAvailable < 3) {
            rescuesAvailable += 1;
          }
          longestStreak = Math.max(longestStreak, streak);
        } else if (diffDays === 2 && rescuesAvailable > 0) {
          // Exactly 1 day missed: Auto streak rescue in local timezone!
          const missingDate = getLocalDateString(new Date(dLast.getTime() + 86400000));
          rescuesAvailable -= 1;
          if (!rescuedDates.includes(missingDate)) rescuedDates.push(missingDate);
          if (!studyDates.includes(missingDate)) studyDates.push(missingDate);
          streak += 1;
          longestStreak = Math.max(longestStreak, streak);
        } else {
          // Streak broken
          streak = 1;
        }
      }

      studyDates.sort();

      const newTodayCount = isNewDay ? count : (prev.todayWordsCount || 0) + count;
      const totalWordsStudied = Math.max(
        (prev.totalWordsStudied || 0) + count,
        (prev.wordsLearnedCount || 0) + count
      );
      const milestoneProg = getMilestoneProgress(totalWordsStudied);

      return {
        ...prev,
        streak,
        longestStreak,
        rescuesAvailable,
        studyDates,
        rescuedDates,
        lastActiveDate: today,
        todayDate: today,
        todayWordsCount: newTodayCount,
        totalWordsStudied,
        milestone: milestoneProg.current.number,
      };
    });
  },

  async recordReviewsCompleted(reviewCount = 1) {
    const today = getLocalDateString();
    await this.recordStudiedWordCount(0);
    return this.updateUserStats((prev) => {
      const isNewReviewDay = prev.reviewsTodayDate !== today;
      const nextReviewsToday = isNewReviewDay
        ? reviewCount
        : (prev.reviewsTodayCount || 0) + reviewCount;
      return {
        ...prev,
        reviewsTodayCount: nextReviewsToday,
        reviewsTodayDate: today,
      };
    }, { immediate: true });
  },

  async recordStoryCompletedToday(count = 1) {
    const today = getLocalDateString();
    await this.recordStudiedWordCount(0);
    return this.updateUserStats((prev) => {
      const isNewStoryDay = prev.storiesTodayDate !== today;
      const nextStoriesToday = isNewStoryDay
        ? count
        : (prev.storiesTodayCount || 0) + count;
      return {
        ...prev,
        storiesTodayCount: nextStoriesToday,
        storiesTodayDate: today,
      };
    }, { immediate: true });
  },

  async getDailyChallengeState() {
    const today = getLocalDateString();
    const saved = await safeGet(STORAGE_KEYS.DAILY_CHALLENGE, null);
    const stats = await this.getUserStats();
    const target = 5;
    const activity =
      (stats.todayWordsCount || 0) +
      (stats.reviewsTodayCount || 0) +
      (stats.storiesTodayCount || 0) * 5;
    const claimed = saved && saved.date === today ? Boolean(saved.claimed) : false;
    const bonusPoints = saved && saved.date === today ? Number(saved.bonusPoints) || 0 : 0;
    const progress = Math.min(target, activity + bonusPoints);
    const state = {
      date: today,
      target,
      progress,
      completed: progress >= target,
      claimed,
      rewardXP: 30,
      bonusPoints,
    };
    if (!saved || saved.date !== today) {
      await safeSet(STORAGE_KEYS.DAILY_CHALLENGE, state);
    }
    return state;
  },

  async claimDailyChallengeReward() {
    const current = await this.getDailyChallengeState();
    if (!current.completed || current.claimed) {
      return { claimed: false, state: current };
    }
    const next = { ...current, claimed: true };
    await safeSet(STORAGE_KEYS.DAILY_CHALLENGE, next, { immediate: true });
    await this.addXP(current.rewardXP);
    return { claimed: true, state: next };
  },

  async getLearnedWordsCount() {
    const [stats, batches, srs] = await Promise.all([
      this.getUserStats(),
      this.getCompletedBatches(),
      this.getSRSItems(),
    ]);
    const srsCount = srs && typeof srs === 'object' ? Object.keys(srs).length : 0;
    const batchWordsCount = Array.isArray(batches) ? batches.length * 5 : 0;
    const statsTotal = stats?.totalWordsStudied || stats?.wordsLearnedCount || 0;
    return Math.max(srsCount, batchWordsCount, statsTotal);
  },

  // ─── Completed Batches ───
  getCompletedBatchesSync() {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_BATCHES);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async getCompletedBatches() {
    return safeGet(STORAGE_KEYS.COMPLETED_BATCHES, []);
  },

  async markBatchCompleted(unitId, batchIndex) {
    const key = `${unitId}_b${batchIndex}`;
    const list = await this.getCompletedBatches();
    if (!list.includes(key)) {
      list.push(key);
      await safeSet(STORAGE_KEYS.COMPLETED_BATCHES, list, { immediate: true });
    }
    return list;
  },

  async isBatchCompleted(unitId, batchIndex) {
    const key = `${unitId}_b${batchIndex}`;
    const list = await this.getCompletedBatches();
    return list.includes(key);
  },

  // ─── Completed Stories (Phase 3 Story & Speaking Bridge) ───
  getCompletedStoriesSync() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_STORIES);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async getCompletedStories() {
    const raw = await safeGet(STORAGE_KEYS.COMPLETED_STORIES, []);
    return Array.isArray(raw) ? raw : [];
  },

  async isStoryKeyCompleted(storyKey) {
    const list = await this.getCompletedStories();
    return list.includes(storyKey);
  },

  async markStoryKeyCompleted(storyKey) {
    const list = await this.getCompletedStories();
    if (!list.includes(storyKey)) {
      list.push(storyKey);
      await safeSet(STORAGE_KEYS.COMPLETED_STORIES, list, { immediate: true });
      await this.recordStoryCompletedToday(1);
    }
    return list;
  },

  async isStoryCompleted(unitId, batchIndex) {
    return this.isStoryKeyCompleted(`${unitId}_b${batchIndex}`);
  },

  async markStoryCompleted(unitId, batchIndex) {
    return this.markStoryKeyCompleted(`${unitId}_b${batchIndex}`);
  },

  async isCapstoneCompleted(unitId, capstoneIndex) {
    return this.isStoryKeyCompleted(`${unitId}_c${capstoneIndex}`);
  },

  async markCapstoneCompleted(unitId, capstoneIndex) {
    return this.markStoryKeyCompleted(`${unitId}_c${capstoneIndex}`);
  },

  // ─── Compact SM-2 SRS Items ───
  // CRITICAL RULE: On fresh install, srs_items MUST be empty {}!
  async getSRSItems() {
    const raw = await safeGet(STORAGE_KEYS.SRS_ITEMS, {});
    const normalized = {};
    for (const [wid, entry] of Object.entries(raw)) {
      if (entry) {
        normalized[wid] = normalizeCompactSRS(entry);
      }
    }
    return normalized;
  },

  async getSRSDueItems() {
    const items = await this.getSRSItems();
    const now = Date.now();
    return Object.entries(items)
      .map(([wordId, data]) => ({ wordId, ...data }))
      .filter((data) => data.d > 0 && data.d <= now);
  },

  async updateSRSItem(wordId, srsData, notifyOptions = null) {
    const items = await this.getSRSItems();
    const compact = normalizeCompactSRS({
      ...(items[wordId] || {}),
      ...srsData,
    });
    items[wordId] = compact;
    await safeSet(STORAGE_KEYS.SRS_ITEMS, items, notifyOptions);
    return compact;
  },

  async bulkUpdateSRSItems(updatesMap) {
    const items = await this.getSRSItems();
    for (const [wordId, srsData] of Object.entries(updatesMap)) {
      items[wordId] = normalizeCompactSRS({
        ...(items[wordId] || {}),
        ...srsData,
      });
    }
    await safeSet(STORAGE_KEYS.SRS_ITEMS, items);
    return items;
  },

  // ─── Bookmarks / Saved Words ───
  async getBookmarks() {
    return safeGet(STORAGE_KEYS.BOOKMARKS, []);
  },

  async toggleBookmark(wordId) {
    const bookmarks = await this.getBookmarks();
    const index = bookmarks.indexOf(wordId);
    if (index >= 0) {
      bookmarks.splice(index, 1);
    } else {
      bookmarks.push(wordId);
    }
    await safeSet(STORAGE_KEYS.BOOKMARKS, bookmarks);
    return bookmarks.includes(wordId);
  },

  async isBookmarked(wordId) {
    const bookmarks = await this.getBookmarks();
    return bookmarks.includes(wordId);
  },

  async getRawWeakWords() {
    const list = await safeGet(STORAGE_KEYS.WEAK_WORDS, []);
    return Array.isArray(list) ? list : [];
  },

  // ─── Weak Words (Struggled / Mistakes) ───
  async getWeakWordIds() {
    const explicitWeak = await safeGet(STORAGE_KEYS.WEAK_WORDS, []);
    const srsItems = await this.getSRSItems();
    const srsWeak = Object.entries(srsItems)
      .filter(([, data]) => Boolean(data && data.m && data.m > 0))
      .map(([wordId]) => wordId);

    // Merge and deduplicate (never trap cleared words via historical easeFactor < 2.0)
    return Array.from(new Set([...(Array.isArray(explicitWeak) ? explicitWeak : []), ...srsWeak]));
  },

  async addWeakWord(wordId) {
    const list = await safeGet(STORAGE_KEYS.WEAK_WORDS, []);
    const safeList = Array.isArray(list) ? list : [];
    if (!safeList.includes(wordId)) {
      safeList.push(wordId);
      await safeSet(STORAGE_KEYS.WEAK_WORDS, safeList, { immediate: true });
    }
    return safeList;
  },

  /** Removes wordId from WEAK_WORDS without writing SRS_ITEMS (avoids overwrite race in srsService). */
  async removeWeakWordOnly(wordId) {
    const list = await safeGet(STORAGE_KEYS.WEAK_WORDS, []);
    const safeList = Array.isArray(list) ? list : [];
    const updated = safeList.filter((id) => id !== wordId);
    if (updated.length !== safeList.length) {
      await safeSet(STORAGE_KEYS.WEAK_WORDS, updated, { immediate: true });
    }
    return updated;
  },

  async removeWeakWord(wordId) {
    const updated = await this.removeWeakWordOnly(wordId);

    // Also reset mistakes count (and heal ease factor floor) in SRS if present
    const srs = await this.getSRSItems();
    if (srs[wordId]) {
      srs[wordId].m = 0;
      if (srs[wordId].e < 2.0) {
        srs[wordId].e = 2.1;
      }
      await safeSet(STORAGE_KEYS.SRS_ITEMS, srs, { immediate: true });
    }
    return updated;
  },

  // ─── Challenge High Scores ───
  async getChallengeScores() {
    return safeGet(STORAGE_KEYS.CHALLENGE_SCORES, {});
  },

  async getChallengeHighScore(challengeId) {
    const scores = await this.getChallengeScores();
    return scores[challengeId] || 0;
  },

  async saveChallengeScore(challengeId, score) {
    const scores = await this.getChallengeScores();
    const currentHigh = scores[challengeId] || 0;
    const isNewHigh = score > currentHigh;
    if (isNewHigh) {
      scores[challengeId] = score;
      await safeSet(STORAGE_KEYS.CHALLENGE_SCORES, scores, { immediate: true });
    }
    return { isNewHigh, highScore: Math.max(currentHigh, score) };
  },

  // ─── Daily Goal History (24h Missed-Goal Tracking) ───
  getDailyGoalHistorySync() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.DAILY_GOAL_HISTORY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  },

  async getDailyGoalHistory() {
    const raw = await safeGet(STORAGE_KEYS.DAILY_GOAL_HISTORY, {});
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  },

  async saveDailyGoalHistory(historyMap) {
    const clean = historyMap && typeof historyMap === 'object' && !Array.isArray(historyMap)
      ? historyMap
      : {};
    await safeSet(STORAGE_KEYS.DAILY_GOAL_HISTORY, clean);
    return clean;
  },

  // ─── Speech Settings (Strictly US Female & UK Male + Slow/Medium/Normal presets) ───
  async getSpeechSettings() {
    const raw = await safeGet(STORAGE_KEYS.SPEECH_SETTINGS, DEFAULT_SPEECH_SETTINGS);
    const accentRaw = String(raw?.accent || raw?.voiceId || raw?.voice || 'en-US').toLowerCase();
    const isUk =
      accentRaw === 'uk' ||
      accentRaw === 'en-gb' ||
      accentRaw === 'en_gb' ||
      accentRaw === 'uk_male' ||
      accentRaw === 'uk_female';
    const accent = isUk ? 'en-GB' : 'en-US';
    const voiceGender = isUk ? 'male' : 'female';
    const rate = normalizeSpeechRate(raw?.rate);
    const needsMigration =
      !raw ||
      raw.accent !== accent ||
      raw.voiceGender !== voiceGender ||
      Number(raw.rate) !== rate ||
      raw.voiceId !== undefined ||
      raw.voice !== undefined;

    const normalized = {
      ...DEFAULT_SPEECH_SETTINGS,
      ...(raw || {}),
      accent,
      voiceGender,
      rate,
    };
    delete normalized.voiceId;
    delete normalized.voice;

    if (needsMigration) {
      await safeSet(STORAGE_KEYS.SPEECH_SETTINGS, normalized);
    }
    return normalized;
  },

  async updateSpeechSettings(settings) {
    const current = await this.getSpeechSettings();
    const merged = { ...current, ...(settings || {}) };
    const accentRaw = String(merged.accent || merged.voiceId || merged.voice || 'en-US').toLowerCase();
    const isUk =
      accentRaw === 'uk' ||
      accentRaw === 'en-gb' ||
      accentRaw === 'en_gb' ||
      accentRaw === 'uk_male' ||
      accentRaw === 'uk_female';
    const updated = {
      ...merged,
      accent: isUk ? 'en-GB' : 'en-US',
      voiceGender: isUk ? 'male' : 'female',
      rate: normalizeSpeechRate(merged.rate),
    };
    delete updated.voiceId;
    delete updated.voice;
    await safeSet(STORAGE_KEYS.SPEECH_SETTINGS, updated);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(SPEECH_UPDATED_EVENT, { detail: updated }));
    }
    return updated;
  },

  // ─── Active Session (Auto-Save & Resume) ───
  async getActiveSession() {
    return safeGet(STORAGE_KEYS.ACTIVE_SESSION, null);
  },

  async saveActiveSession(sessionData) {
    await safeSet(STORAGE_KEYS.ACTIVE_SESSION, {
      ...sessionData,
      savedAt: Date.now(),
    });
  },

  async clearActiveSession() {
    await del(STORAGE_KEYS.ACTIVE_SESSION);
    try {
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
    } catch {}
  },

  // ─── User Profile & Preferences ───
  async getUserProfile() {
    const raw = await safeGet(STORAGE_KEYS.USER_PROFILE, DEFAULT_USER_PROFILE);
    const rawName = typeof raw?.displayName === 'string' ? raw.displayName.trim() : '';
    const lsPhoto = this.getCustomPhotoURL();
    const profilePhoto =
      raw?.customPhotoURL !== undefined
        ? raw.customPhotoURL
        : lsPhoto;
    const displayName = rawName;
    return {
      ...DEFAULT_USER_PROFILE,
      ...(raw || {}),
      displayName,
      customPhotoURL:
        typeof profilePhoto === 'string' && profilePhoto.startsWith('data:image/')
          ? profilePhoto
          : null,
      customPhotoUpdatedAt: Number(raw?.customPhotoUpdatedAt || 0),
      avatarInitials:
        raw?.avatarInitials ||
        (displayName ? displayName.charAt(0).toUpperCase() : 'L'),
    };
  },

  async updateUserProfile(patch) {
    const current = await this.getUserProfile();
    const nextName =
      patch.displayName !== undefined
        ? String(patch.displayName || '').trim()
        : current.displayName || '';
    const lower = nextName.toLowerCase();
    const normalizedName =
      lower === 'learner' || lower === 'my learner' ? '' : nextName;
    const avatarInitials = normalizedName
      ? normalizedName.charAt(0).toUpperCase()
      : 'L';
    const nextCustomPhoto =
      patch.customPhotoURL !== undefined
        ? (typeof patch.customPhotoURL === 'string' && patch.customPhotoURL.startsWith('data:image/')
            ? patch.customPhotoURL
            : null)
        : current.customPhotoURL || null;
    try {
      if (nextCustomPhoto) {
        localStorage.setItem(STORAGE_KEYS.CUSTOM_PHOTO, nextCustomPhoto);
      } else {
        localStorage.removeItem(STORAGE_KEYS.CUSTOM_PHOTO);
      }
    } catch {}
    const updated = {
      ...current,
      ...patch,
      displayName: normalizedName,
      customPhotoURL: nextCustomPhoto,
      customPhotoUpdatedAt:
        patch.customPhotoUpdatedAt !== undefined
          ? Number(patch.customPhotoUpdatedAt)
          : Number(current.customPhotoUpdatedAt || 0),
      avatarInitials,
      updatedAt: Date.now(),
    };
    await safeSet(STORAGE_KEYS.USER_PROFILE, updated, { immediate: true });
    return updated;
  },

  getPreferencesSync() {
    try {
      const rawStr = localStorage.getItem(STORAGE_KEYS.USER_PREFERENCES);
      const raw = rawStr ? JSON.parse(rawStr) : {};
      return {
        ...DEFAULT_USER_PREFERENCES,
        listeningExercises: raw?.listeningExercises ?? true,
        autoPlayAudio: raw?.autoPlayAudio ?? true,
        soundEffects: raw?.soundEffects ?? true,
        bengaliAssist: raw?.bengaliAssist ?? raw?.bengaliAssists ?? true,
        motivationalCheers: raw?.motivationalCheers ?? true,
        goalReminderEnabled: raw?.goalReminderEnabled ?? true,
        dailyGoal: raw?.dailyGoal ?? 20,
        startingLevel: raw?.startingLevel ?? raw?.startingSkillLevel ?? 'A0',
      };
    } catch {
      return { ...DEFAULT_USER_PREFERENCES };
    }
  },

  async getUserPreferences() {
    const raw = await safeGet(STORAGE_KEYS.USER_PREFERENCES, DEFAULT_USER_PREFERENCES);
    const resolvedBengali =
      raw?.bengaliAssist !== undefined
        ? Boolean(raw.bengaliAssist)
        : raw?.bengaliAssists !== undefined
        ? Boolean(raw.bengaliAssists)
        : true;
    const resolved = {
      dailyGoal: raw?.dailyGoal ?? 20,
      listeningExercises: raw?.listeningExercises ?? true,
      autoPlayAudio: raw?.autoPlayAudio ?? true,
      soundEffects: raw?.soundEffects ?? true,
      bengaliAssist: resolvedBengali,
      motivationalCheers: raw?.motivationalCheers ?? true,
      goalReminderEnabled: raw?.goalReminderEnabled ?? true,
      startingLevel: raw?.startingLevel ?? raw?.startingSkillLevel ?? 'A0',
      updatedAt: raw?.updatedAt || Date.now(),
    };

    // Migrate away deprecated duplicate keys if present
    if (raw && (raw.bengaliAssists !== undefined || raw.startingSkillLevel !== undefined)) {
      await safeSet(STORAGE_KEYS.USER_PREFERENCES, resolved);
    }

    sfxService.setSfxEnabled(resolved.soundEffects);
    return resolved;
  },

  async updateUserPreferences(patch) {
    const current = await this.getUserPreferences();
    const normalizedPatch = { ...(patch || {}) };
    if (normalizedPatch.bengaliAssists !== undefined && normalizedPatch.bengaliAssist === undefined) {
      normalizedPatch.bengaliAssist = Boolean(normalizedPatch.bengaliAssists);
    }
    delete normalizedPatch.bengaliAssists;
    delete normalizedPatch.startingSkillLevel;

    const updated = {
      ...current,
      ...normalizedPatch,
      updatedAt: Date.now(),
    };
    if (normalizedPatch.soundEffects !== undefined) {
      sfxService.setSfxEnabled(updated.soundEffects);
    }
    await safeSet(STORAGE_KEYS.USER_PREFERENCES, updated);

    // Also synchronize dailyGoal with userStats if updated
    if (normalizedPatch.dailyGoal !== undefined) {
      await this.updateUserStats({ dailyGoal: normalizedPatch.dailyGoal });
    }

    return updated;
  },

  // ─── Backup & Restore (v2 Schema Ready) ───
  async exportAllData() {
    const [stats, batches, stories, srs, weakWords, bookmarks, speech, challenges, profile, preferences] = await Promise.all([
      this.getUserStats(),
      this.getCompletedBatches(),
      this.getCompletedStories(),
      this.getSRSItems(),
      this.getRawWeakWords(),
      this.getBookmarks(),
      this.getSpeechSettings(),
      this.getChallengeScores(),
      this.getUserProfile(),
      this.getUserPreferences(),
    ]);

    return {
      version: 2,
      app: 'VocabFlow',
      exportedAt: new Date().toISOString(),
      updatedAt: Date.now(),
      stats,
      batches,
      stories,
      srs,
      weakWords,
      bookmarks,
      speech,
      challenges,
      profile,
      preferences,
    };
  },

  async importBackupData(backupData) {
    if (!backupData || typeof backupData !== 'object') {
      throw new Error('Invalid backup file: data is not an object.');
    }

    // Restore keys if provided in backup
    if (backupData.stats) {
      await safeSet(STORAGE_KEYS.USER_STATS, { ...DEFAULT_USER_STATS, ...backupData.stats, updatedAt: Date.now() });
    }
    if (Array.isArray(backupData.batches)) {
      await safeSet(STORAGE_KEYS.COMPLETED_BATCHES, backupData.batches);
    }
    if (Array.isArray(backupData.stories)) {
      await safeSet(STORAGE_KEYS.COMPLETED_STORIES, backupData.stories);
    }
    if (backupData.srs && typeof backupData.srs === 'object') {
      await safeSet(STORAGE_KEYS.SRS_ITEMS, backupData.srs);
    }
    if (Array.isArray(backupData.weakWords)) {
      await safeSet(STORAGE_KEYS.WEAK_WORDS, backupData.weakWords);
    }
    if (Array.isArray(backupData.bookmarks)) {
      await safeSet(STORAGE_KEYS.BOOKMARKS, backupData.bookmarks);
    }
    if (backupData.speech) {
      await safeSet(STORAGE_KEYS.SPEECH_SETTINGS, {
        ...DEFAULT_SPEECH_SETTINGS,
        ...backupData.speech,
        rate: normalizeSpeechRate(backupData.speech.rate),
      });
    }
    if (backupData.challenges) {
      await safeSet(STORAGE_KEYS.CHALLENGE_SCORES, backupData.challenges);
    }
    if (backupData.profile) {
      const nextPhoto =
        typeof backupData.profile.customPhotoURL === 'string' &&
        backupData.profile.customPhotoURL.startsWith('data:image/')
          ? backupData.profile.customPhotoURL
          : null;
      try {
        if (nextPhoto) {
          localStorage.setItem(STORAGE_KEYS.CUSTOM_PHOTO, nextPhoto);
        } else {
          localStorage.removeItem(STORAGE_KEYS.CUSTOM_PHOTO);
        }
      } catch {}
      await safeSet(STORAGE_KEYS.USER_PROFILE, backupData.profile);
    }
    if (backupData.customPhotoURL !== undefined && !backupData.profile?.customPhotoURL) {
      const cleanPhoto =
        typeof backupData.customPhotoURL === 'string' &&
        backupData.customPhotoURL.startsWith('data:image/')
          ? backupData.customPhotoURL
          : null;
      try {
        if (cleanPhoto) {
          localStorage.setItem(STORAGE_KEYS.CUSTOM_PHOTO, cleanPhoto);
        } else {
          localStorage.removeItem(STORAGE_KEYS.CUSTOM_PHOTO);
        }
      } catch {}
    }
    if (backupData.preferences) {
      await safeSet(STORAGE_KEYS.USER_PREFERENCES, backupData.preferences);
      sfxService.setSfxEnabled(backupData.preferences.soundEffects ?? true);
    }

    return true;
  },

  /**
   * Clears ALL personal learning progress & profile keys on sign-out or account switch,
   * while preserving device-level preferences (theme, speech speed/accent, audio/SFX toggles).
   */
  async clearUserAccountData() {
    const keysToRemove = [
      STORAGE_KEYS.USER_STATS,
      STORAGE_KEYS.USER_PROFILE,
      STORAGE_KEYS.COMPLETED_BATCHES,
      STORAGE_KEYS.COMPLETED_STORIES,
      STORAGE_KEYS.SRS_ITEMS,
      STORAGE_KEYS.WEAK_WORDS,
      STORAGE_KEYS.BOOKMARKS,
      STORAGE_KEYS.ACTIVE_SESSION,
      STORAGE_KEYS.CHALLENGE_SCORES,
      STORAGE_KEYS.LAST_SYNC,
      STORAGE_KEYS.OWNER_UID,
      STORAGE_KEYS.CUSTOM_PHOTO,
    ];

    await this.runWithoutSyncNotify(async () => {
      for (const key of keysToRemove) {
        try {
          localStorage.removeItem(key);
        } catch {}
        try {
          await del(key);
        } catch {}
      }
    });
    return true;
  },

  /**
   * Resets ALL learning progress (XP, Streak, Words, Weak Words, Batches, Stories, SRS,
   * Bookmarks, Challenges, Active Session, Milestone -> M1) while preserving user identity,
   * custom display name/photo, device preferences, speech settings, theme, and owner UID.
   * Writes through _statsWriteQueue with sync notifications suppressed so no stale queued
   * mutation can race and restore old progress.
   */
  resetLearningProgressPreservingIdentity() {
    const task = _statsWriteQueue.then(async () => {
      const now = Date.now();
      const todayStr = getLocalDateString();

      return this.runWithoutSyncNotify(async () => {
        const prefs = await this.getUserPreferences();
        const preservedDailyGoal = typeof prefs?.dailyGoal === 'number' ? prefs.dailyGoal : 20;

        const cleanStats = {
          xp: 0,
          streak: 0,
          longestStreak: 0,
          lastActiveDate: null,
          studyDates: [],
          rescuesAvailable: 1,
          rescuedDates: [],
          dailyGoal: preservedDailyGoal,
          todayWordsCount: 0,
          todayDate: todayStr,
          reviewsTodayCount: 0,
          reviewsTodayDate: todayStr,
          totalWordsStudied: 0,
          milestone: 1,
          resetAt: now,
          updatedAt: now,
        };

        await Promise.all([
          safeSet(STORAGE_KEYS.USER_STATS, cleanStats),
          safeSet(STORAGE_KEYS.COMPLETED_BATCHES, []),
          safeSet(STORAGE_KEYS.COMPLETED_STORIES, []),
          safeSet(STORAGE_KEYS.SRS_ITEMS, {}),
          safeSet(STORAGE_KEYS.WEAK_WORDS, []),
          safeSet(STORAGE_KEYS.BOOKMARKS, []),
          safeSet(STORAGE_KEYS.CHALLENGE_SCORES, {}),
        ]);

        try {
          await del(STORAGE_KEYS.ACTIVE_SESSION);
        } catch {}
        try {
          localStorage.removeItem(STORAGE_KEYS.ACTIVE_SESSION);
        } catch {}

        return { resetAt: now, stats: cleanStats };
      });
    });
    _statsWriteQueue = task.catch(() => {});
    return task;
  },

  async resetAllData() {
    await clear();
    try {
      localStorage.clear();
    } catch {}
    sfxService.setSfxEnabled(true);
    return true;
  },
};
