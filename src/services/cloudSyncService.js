/**
 * cloudSyncService.js — Spark-Tier-Optimized Offline-First Firestore Sync Engine
 *
 * Per-user schema (2 lightweight docs):
 *   1. users/{uid}                  — lightweight summary for fast /admin dashboard
 *   2. users/{uid}/sync/progress    — full serialized learning state + preferences
 *
 * Global config:
 *   appConfig/global                — { announcementActive, announcementText, updatedAt, updatedBy }
 */
import {
  doc,
  getDoc,
  setDoc,
  getDocs,
  collection,
} from 'firebase/firestore';
import { db, firebaseEnabled } from './firebase';
import { storageService, getLocalDateString, normalizeCompactSRS } from './storageService';
import { getMilestoneProgress } from '../constants/milestones';
import {
  isPlaceholderName,
  getEmailPrefix,
  MAX_CUSTOM_PHOTO_DATA_URL_LEN,
} from '../utils/profileUtils';
import { DEFAULT_SPEECH_RATE, normalizeSpeechRate } from '../constants/speech';

const DEFAULT_ANNOUNCEMENT = {
  announcementActive: false,
  announcementText: '',
  updatedAt: null,
};

function sanitizeForFirestore(value) {
  if (value === undefined) return null;
  if (value === null || typeof value !== 'object') return value;
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeForFirestore(item));
  }
  const out = {};
  for (const [k, v] of Object.entries(value)) {
    if (v !== undefined) {
      out[k] = sanitizeForFirestore(v);
    }
  }
  return out;
}

function uniqueSorted(arrA = [], arrB = []) {
  return Array.from(
    new Set([
      ...(Array.isArray(arrA) ? arrA : []),
      ...(Array.isArray(arrB) ? arrB : []),
    ].filter((x) => typeof x === 'string' && x.length > 0))
  ).sort();
}

function countCompletedUnits(batches = []) {
  const set = new Set(Array.isArray(batches) ? batches : []);
  const unitIds = new Set();
  for (const key of set) {
    if (typeof key !== 'string') continue;
    const match = key.match(/^(.+)_b[0-3]$/);
    if (match) unitIds.add(match[1]);
  }
  let completed = 0;
  for (const uid of unitIds) {
    if ([0, 1, 2, 3].every((b) => set.has(`${uid}_b${b}`))) {
      completed += 1;
    }
  }
  return completed;
}

function countWeakWords(weakWords = [], srs = {}) {
  const ids = new Set(Array.isArray(weakWords) ? weakWords : []);
  if (srs && typeof srs === 'object') {
    for (const [wid, entry] of Object.entries(srs)) {
      if (entry && ((entry.m && entry.m > 0) || (entry.e && entry.e < 2.0))) {
        ids.add(wid);
      }
    }
  }
  return ids.size;
}

function isLocalStateEmpty(state) {
  if (!state) return true;
  const xp = Number(state.stats?.xp || 0);
  const batchesLen = Array.isArray(state.batches) ? state.batches.length : 0;
  const storiesLen = Array.isArray(state.stories) ? state.stories.length : 0;
  const srsLen = state.srs && typeof state.srs === 'object' ? Object.keys(state.srs).length : 0;
  const bookmarksLen = Array.isArray(state.bookmarks) ? state.bookmarks.length : 0;
  const weakLen = Array.isArray(state.weakWords) ? state.weakWords.length : 0;
  const challengesLen = state.challenges && typeof state.challenges === 'object'
    ? Object.keys(state.challenges).length
    : 0;
  return (
    xp === 0 &&
    batchesLen === 0 &&
    storiesLen === 0 &&
    srsLen === 0 &&
    bookmarksLen === 0 &&
    weakLen === 0 &&
    challengesLen === 0
  );
}

function readCurrentTheme() {
  try {
    const t = localStorage.getItem('vocabflow_theme');
    return t === 'dark' || t === 'sepia' || t === 'light' ? t : 'sepia';
  } catch {
    return 'sepia';
  }
}

function cleanCustomPhoto(val) {
  if (typeof val !== 'string') return null;
  if (!val.startsWith('data:image/')) return null;
  if (val.length > MAX_CUSTOM_PHOTO_DATA_URL_LEN) return null;
  return val;
}

export async function getLocalSyncSnapshot() {
  const exported = await storageService.exportAllData();
  const theme = readCurrentTheme();
  const rawProfileName = typeof exported.profile?.displayName === 'string'
    ? exported.profile.displayName.trim()
    : '';
  const customName = isPlaceholderName(rawProfileName) ? '' : rawProfileName;
  const customPhotoURL = cleanCustomPhoto(
    exported.profile?.customPhotoURL ?? storageService.getCustomPhotoURL()
  );
  return {
    stats: exported.stats || {},
    batches: Array.isArray(exported.batches) ? exported.batches : [],
    stories: Array.isArray(exported.stories) ? exported.stories : [],
    srs: exported.srs && typeof exported.srs === 'object' ? exported.srs : {},
    weakWords: Array.isArray(exported.weakWords) ? exported.weakWords : [],
    bookmarks: Array.isArray(exported.bookmarks) ? exported.bookmarks : [],
    speech: exported.speech
      ? { ...exported.speech, rate: normalizeSpeechRate(exported.speech.rate) }
      : { rate: DEFAULT_SPEECH_RATE, pitch: 1.0, voiceUri: null, accent: 'en-US' },
    challenges: exported.challenges && typeof exported.challenges === 'object' ? exported.challenges : {},
    profile: {
      ...(exported.profile || { startingLevel: 'A0' }),
      displayName: customName,
      customPhotoURL,
      customPhotoUpdatedAt: Number(exported.profile?.customPhotoUpdatedAt || 0),
    },
    preferences: {
      ...(exported.preferences || {}),
      theme,
    },
    customName,
    customPhotoURL,
    updatedAt: Math.max(
      Number(exported.stats?.updatedAt || 0),
      Number(exported.profile?.updatedAt || 0),
      Number(exported.preferences?.updatedAt || 0),
      Date.now()
    ),
  };
}

/**
 * Smart non-destructive merge between local guest state and cloud Firestore state.
 */
export function mergeProgressStates(localState, cloudState, googleUser = null) {
  const local = localState || {};
  const cloud = cloudState || {};

  const localStats = local.stats || {};
  const cloudStats = cloud.stats || {};
  const todayStr = getLocalDateString();

  const batches = uniqueSorted(local.batches, cloud.batches);
  const stories = uniqueSorted(local.stories, cloud.stories);
  const bookmarks = uniqueSorted(local.bookmarks, cloud.bookmarks);
  const weakWords = uniqueSorted(local.weakWords, cloud.weakWords);

  // Merge SRS map: preserve higher mastery reps (r), tie-break by latest review/due timestamp
  const mergedSrs = {};
  const allWordIds = new Set([
    ...Object.keys(local.srs || {}),
    ...Object.keys(cloud.srs || {}),
  ]);
  for (const wid of allWordIds) {
    const lRaw = local.srs?.[wid];
    const cRaw = cloud.srs?.[wid];
    if (lRaw && !cRaw) {
      mergedSrs[wid] = normalizeCompactSRS(lRaw);
    } else if (cRaw && !lRaw) {
      mergedSrs[wid] = normalizeCompactSRS(cRaw);
    } else if (lRaw && cRaw) {
      const l = normalizeCompactSRS(lRaw);
      const c = normalizeCompactSRS(cRaw);
      const lTime = Number(lRaw.u || l.d || 0);
      const cTime = Number(cRaw.u || c.d || 0);
      const winner = l.r > c.r ? l : c.r > l.r ? c : lTime >= cTime ? l : c;
      mergedSrs[wid] = {
        ...winner,
        m: Math.max(l.m || 0, c.m || 0),
      };
    }
  }

  // Merge challenge high scores
  const challenges = {};
  const challengeIds = new Set([
    ...Object.keys(local.challenges || {}),
    ...Object.keys(cloud.challenges || {}),
  ]);
  for (const cid of challengeIds) {
    challenges[cid] = Math.max(
      Number(local.challenges?.[cid] || 0),
      Number(cloud.challenges?.[cid] || 0)
    );
  }

  // Merge daily stats & streak safely
  const studyDates = uniqueSorted(localStats.studyDates, cloudStats.studyDates);
  const rescuedDates = uniqueSorted(localStats.rescuedDates, cloudStats.rescuedDates);
  const localLast = localStats.lastActiveDate || '';
  const cloudLast = cloudStats.lastActiveDate || '';
  const lastActiveDate = localLast >= cloudLast ? (localLast || null) : (cloudLast || null);

  let streak = 0;
  if (localLast && cloudLast) {
    if (localLast === cloudLast) {
      streak = Math.max(Number(localStats.streak || 0), Number(cloudStats.streak || 0));
    } else {
      streak = localLast > cloudLast
        ? Number(localStats.streak || 0)
        : Number(cloudStats.streak || 0);
    }
  } else {
    streak = Math.max(Number(localStats.streak || 0), Number(cloudStats.streak || 0));
  }

  const longestStreak = Math.max(
    Number(localStats.longestStreak || 0),
    Number(cloudStats.longestStreak || 0),
    Number(localStats.streak || 0),
    Number(cloudStats.streak || 0),
    streak
  );

  const localTodayMatch = localStats.todayDate === todayStr;
  const cloudTodayMatch = cloudStats.todayDate === todayStr;
  const todayWordsCount = localTodayMatch && cloudTodayMatch
    ? Math.max(Number(localStats.todayWordsCount || 0), Number(cloudStats.todayWordsCount || 0))
    : localTodayMatch
    ? Number(localStats.todayWordsCount || 0)
    : cloudTodayMatch
    ? Number(cloudStats.todayWordsCount || 0)
    : 0;

  const localRevMatch = localStats.reviewsTodayDate === todayStr;
  const cloudRevMatch = cloudStats.reviewsTodayDate === todayStr;
  const reviewsTodayCount = localRevMatch && cloudRevMatch
    ? Math.max(Number(localStats.reviewsTodayCount || 0), Number(cloudStats.reviewsTodayCount || 0))
    : localRevMatch
    ? Number(localStats.reviewsTodayCount || 0)
    : cloudRevMatch
    ? Number(cloudStats.reviewsTodayCount || 0)
    : 0;

  const localStatsUpdated = Number(localStats.updatedAt || 0);
  const cloudStatsUpdated = Number(cloudStats.updatedAt || 0);
  const newerStats = localStatsUpdated >= cloudStatsUpdated ? localStats : cloudStats;

  const xp = Math.max(Number(localStats.xp || 0), Number(cloudStats.xp || 0));
  const totalWordsStudied = Math.max(
    Number(localStats.totalWordsStudied || 0),
    Number(cloudStats.totalWordsStudied || 0),
    batches.length * 5,
    Object.keys(mergedSrs).length
  );
  const milestone = getMilestoneProgress(totalWordsStudied).current.number;
  const now = Date.now();

  const mergedStats = {
    xp,
    streak,
    longestStreak,
    lastActiveDate,
    studyDates,
    rescuedDates,
    rescuesAvailable: Math.min(3, Math.max(0, Number(newerStats.rescuesAvailable ?? 1))),
    dailyGoal: Number(newerStats.dailyGoal || 20),
    todayWordsCount,
    todayDate: todayStr,
    reviewsTodayCount,
    reviewsTodayDate: todayStr,
    totalWordsStudied,
    milestone,
    ...(Math.max(Number(localStats.resetAt || 0), Number(cloudStats.resetAt || 0)) > 0
      ? { resetAt: Math.max(Number(localStats.resetAt || 0), Number(cloudStats.resetAt || 0)) }
      : {}),
    updatedAt: now,
  };

  // Merge preferences & speech by newer updatedAt
  const localPrefsUpdated = Number(local.preferences?.updatedAt || 0);
  const cloudPrefsUpdated = Number(cloud.preferences?.updatedAt || 0);
  const preferences = localPrefsUpdated >= cloudPrefsUpdated
    ? { ...(cloud.preferences || {}), ...(local.preferences || {}), updatedAt: now }
    : { ...(local.preferences || {}), ...(cloud.preferences || {}), updatedAt: now };

  const rawSpeech = localPrefsUpdated >= cloudPrefsUpdated
    ? { ...(cloud.speech || {}), ...(local.speech || {}) }
    : { ...(local.speech || {}), ...(cloud.speech || {}) };
  const speech = {
    ...rawSpeech,
    rate: normalizeSpeechRate(rawSpeech.rate),
  };

  // Merge custom display name cleanly (never treat "Learner" / "My Learner" as customized)
  const rawLocalName = (local.customName || local.profile?.displayName || '').trim();
  const rawCloudName = (cloud.customName || cloud.profile?.displayName || '').trim();
  const localIsCustom = !isPlaceholderName(rawLocalName);
  const cloudIsCustom = !isPlaceholderName(rawCloudName);

  let customName = '';
  if (localIsCustom && cloudIsCustom) {
    customName = Number(local.profile?.updatedAt || 0) >= Number(cloud.profile?.updatedAt || 0)
      ? rawLocalName
      : rawCloudName;
  } else if (cloudIsCustom) {
    customName = rawCloudName;
  } else if (localIsCustom) {
    customName = rawLocalName;
  }

  // Merge customProfilePhoto by newer customPhotoUpdatedAt (preserving explicit removals)
  const localPhoto = cleanCustomPhoto(local.customPhotoURL ?? local.profile?.customPhotoURL);
  const cloudPhoto = cleanCustomPhoto(cloud.customPhotoURL ?? cloud.profile?.customPhotoURL);
  const localPhotoTs = Number(local.profile?.customPhotoUpdatedAt || 0);
  const cloudPhotoTs = Number(cloud.profile?.customPhotoUpdatedAt || 0);
  let customPhotoURL = null;
  let customPhotoUpdatedAt = 0;
  if (localPhotoTs > 0 || cloudPhotoTs > 0) {
    if (localPhotoTs >= cloudPhotoTs) {
      customPhotoURL = localPhoto;
      customPhotoUpdatedAt = localPhotoTs;
    } else {
      customPhotoURL = cloudPhoto;
      customPhotoUpdatedAt = cloudPhotoTs;
    }
  } else {
    customPhotoURL = localPhoto || cloudPhoto || null;
    customPhotoUpdatedAt = customPhotoURL ? now : 0;
  }

  const displayInitialSource =
    customName ||
    (!isPlaceholderName(googleUser?.displayName) ? googleUser.displayName.trim() : '') ||
    getEmailPrefix(googleUser?.email) ||
    'L';

  const profile = {
    ...(cloud.profile || {}),
    ...(local.profile || {}),
    displayName: customName,
    customPhotoURL,
    customPhotoUpdatedAt,
    avatarInitials: displayInitialSource.charAt(0).toUpperCase() || 'L',
    startingLevel: preferences.startingLevel || 'A0',
    createdAt: Math.min(
      Number(local.profile?.createdAt || now),
      Number(cloud.profile?.createdAt || now)
    ),
    updatedAt: now,
  };

  return {
    stats: mergedStats,
    batches,
    stories,
    srs: mergedSrs,
    weakWords,
    bookmarks,
    speech,
    challenges,
    profile,
    preferences,
    customName,
    customPhotoURL,
    updatedAt: now,
  };
}

export async function applyProgressStateLocally(state) {
  await storageService.runWithoutSyncNotify(async () => {
    await storageService.importBackupData(state);
    if (
      state?.preferences?.theme === 'dark' ||
      state?.preferences?.theme === 'sepia' ||
      state?.preferences?.theme === 'light'
    ) {
      try {
        localStorage.setItem('vocabflow_theme', state.preferences.theme);
      } catch {}
    }
  });
}

function buildUserSummary(user, state, existingCreatedAt = null) {
  const now = Date.now();
  const masteredWordsCount = Math.max(
    Object.keys(state.srs || {}).length,
    (state.batches || []).length * 5,
    Number(state.stats?.totalWordsStudied || 0)
  );
  const completedBatchesCount = Array.isArray(state.batches) ? state.batches.length : 0;
  const completedUnitsCount = countCompletedUnits(state.batches);
  const weakWordsCount = countWeakWords(state.weakWords, state.srs);
  const rawCustomName = (state.customName || state.profile?.displayName || '').trim();
  const customName = isPlaceholderName(rawCustomName) ? '' : rawCustomName;
  const googleDisplayName = !isPlaceholderName(user.displayName)
    ? user.displayName.trim()
    : getEmailPrefix(user.email) || 'Learner';
  const customPhotoURL = cleanCustomPhoto(
    state.customPhotoURL ?? state.profile?.customPhotoURL
  );

  return sanitizeForFirestore({
    uid: user.uid,
    email: user.email || '',
    displayName: googleDisplayName,
    customName,
    photoURL: user.photoURL || null,
    customPhotoURL,
    xp: Number(state.stats?.xp || 0),
    streak: Number(state.stats?.streak || 0),
    bestStreak: Number(state.stats?.longestStreak || state.stats?.streak || 0),
    completedUnitsCount,
    completedBatchesCount,
    masteredWordsCount,
    weakWordsCount,
    createdAt: Number(existingCreatedAt || state.profile?.createdAt || now),
    lastActiveAt: now,
    updatedAt: now,
  });
}

export const cloudSyncService = {
  /**
   * Push local progress (or pull & merge first on sign-in / manual Sync Now).
   * Enforces strict account isolation via `vocabflow_owner_uid`:
   *   - Case A (no storedOwnerUid — Guest): merge local guest progress + cloud.
   *   - Case B (storedOwnerUid !== user.uid — account switch): NEVER merge;
   *     wipe local personal data and load ONLY the new user's Firestore data.
   *   - Case C (storedOwnerUid === user.uid — same account): merge offline changes + cloud.
   * Routine background pushes perform 0 reads (2 lightweight writes only).
   */
  async syncWithCloud(user, { shouldPullAndMerge = false } = {}) {
    if (!firebaseEnabled || !db || !user?.uid) {
      return { status: 'idle', syncedAt: null, restored: false };
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return { status: 'offline', syncedAt: null, restored: false };
    }

    const summaryRef = doc(db, 'users', user.uid);
    const progressRef = doc(db, 'users', user.uid, 'sync', 'progress');

    let finalState;
    let existingCreatedAt = null;
    let restored = false;

    if (shouldPullAndMerge) {
      const storedOwnerUid = storageService.getOwnerUid();
      const isAccountSwitch = Boolean(storedOwnerUid && storedOwnerUid !== user.uid);

      if (isAccountSwitch) {
        // Case B: Switching to a different Google account — wipe previous account's local state first!
        await storageService.clearUserAccountData();
        restored = true;
      }

      const localState = await getLocalSyncSnapshot();
      finalState = localState;

      const [summarySnap, progressSnap] = await Promise.all([
        getDoc(summaryRef),
        getDoc(progressRef),
      ]);

      existingCreatedAt = summarySnap.exists() ? summarySnap.data()?.createdAt || null : null;

      if (progressSnap.exists()) {
        const cloudData = progressSnap.data();
        const localResetAt = Number(localState.stats?.resetAt || 0);
        const cloudResetAt = Number(cloudData?.stats?.resetAt || 0);
        const localStatsUpdatedAt = Number(localState.stats?.updatedAt || 0);
        const cloudUpdatedAt = Number(cloudData?.updatedAt || 0);
        const localResetIsNewer =
          !isAccountSwitch && localResetAt > 0 && localResetAt >= cloudUpdatedAt;
        const cloudResetIsNewer =
          cloudResetAt > 0 && cloudResetAt > localResetAt && cloudResetAt >= localStatsUpdatedAt;

        if (localResetIsNewer) {
          // Local reset happened more recently (e.g. while offline): push clean state instead of restoring old cloud data
          finalState = localState;
        } else if (cloudResetIsNewer) {
          // Another device reset this account more recently: replace stale local progress with cloud's post-reset state
          finalState = {
            ...cloudData,
            stats: {
              ...(cloudData?.stats || {}),
              resetAt: cloudResetAt,
            },
            batches: Array.isArray(cloudData?.batches) ? cloudData.batches : [],
            stories: Array.isArray(cloudData?.stories) ? cloudData.stories : [],
            srs: cloudData?.srs && typeof cloudData.srs === 'object' ? cloudData.srs : {},
            weakWords: Array.isArray(cloudData?.weakWords) ? cloudData.weakWords : [],
            bookmarks: Array.isArray(cloudData?.bookmarks) ? cloudData.bookmarks : [],
            challenges: cloudData?.challenges && typeof cloudData.challenges === 'object' ? cloudData.challenges : {},
            preferences: cloudData?.preferences || localState.preferences,
            profile: cloudData?.profile || localState.profile,
            speech: cloudData?.speech || localState.speech,
            customName: cloudData?.customName ?? localState.customName ?? '',
            customPhotoURL: cloudData?.customPhotoURL ?? localState.customPhotoURL ?? null,
          };
          await applyProgressStateLocally(finalState);
          restored = true;
        } else {
          const shouldReplaceOnly = isAccountSwitch || isLocalStateEmpty(localState);

          if (shouldReplaceOnly) {
            // Fresh device, cleared cache, or account switch: restore ONLY this account's cloud progress
            finalState = mergeProgressStates(
              {
                ...localState,
                stats: { ...localState.stats, updatedAt: 0 },
                profile: {
                  ...localState.profile,
                  displayName: '',
                  customPhotoURL: null,
                  customPhotoUpdatedAt: 0,
                  updatedAt: 0,
                },
                preferences: { ...localState.preferences, updatedAt: 0 },
                customName: '',
                customPhotoURL: null,
              },
              cloudData,
              user
            );
          } else {
            // Case A (Guest with progress) or Case C (same account): non-destructive merge
            finalState = mergeProgressStates(localState, cloudData, user);
          }

          await applyProgressStateLocally(finalState);
          restored = true;
        }
      } else if (isAccountSwitch) {
        // New account after switching away from another account: start clean at 0 XP!
        finalState = {
          ...localState,
          customName: '',
          customPhotoURL: null,
          profile: {
            ...localState.profile,
            displayName: '',
            customPhotoURL: null,
            customPhotoUpdatedAt: 0,
            avatarInitials: (user.displayName || getEmailPrefix(user.email) || 'L').charAt(0).toUpperCase(),
            updatedAt: Date.now(),
          },
        };
        await applyProgressStateLocally(finalState);
        restored = true;
      }
    } else {
      finalState = await getLocalSyncSnapshot();
    }

    const now = Date.now();
    const summaryPayload = buildUserSummary(user, finalState, existingCreatedAt);
    const progressPayload = sanitizeForFirestore({
      ...finalState,
      customName: summaryPayload.customName,
      customPhotoURL: summaryPayload.customPhotoURL,
      updatedAt: now,
    });

    await Promise.all([
      setDoc(summaryRef, summaryPayload, { merge: true }),
      setDoc(progressRef, progressPayload),
    ]);

    storageService.setOwnerUid(user.uid);
    await storageService.setLastSyncTimestamp(now);
    return { status: 'synced', syncedAt: now, restored, state: finalState };
  },

  /**
   * Immediately overwrites both Firestore user summary & progress documents with the clean
   * reset state (no merge!) so old cloud XP/streak/batches/SRS/stories can never be restored.
   */
  async overwriteCloudProgress(user, freshState) {
    if (!firebaseEnabled || !db || !user?.uid) {
      return { status: 'idle', syncedAt: null };
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return { status: 'offline', syncedAt: null };
    }

    const summaryRef = doc(db, 'users', user.uid);
    const progressRef = doc(db, 'users', user.uid, 'sync', 'progress');

    const summarySnap = await getDoc(summaryRef);
    const existingCreatedAt = summarySnap.exists() ? summarySnap.data()?.createdAt || null : null;

    const now = Number(freshState?.stats?.resetAt || Date.now());
    const stateWithTs = {
      ...freshState,
      stats: {
        ...(freshState?.stats || {}),
        updatedAt: now,
      },
      updatedAt: now,
    };

    const summaryPayload = {
      ...buildUserSummary(user, stateWithTs, existingCreatedAt),
      lastActiveAt: now,
      updatedAt: now,
    };
    const progressPayload = sanitizeForFirestore({
      ...stateWithTs,
      customName: summaryPayload.customName,
      customPhotoURL: summaryPayload.customPhotoURL,
      updatedAt: now,
    });

    await Promise.all([
      setDoc(summaryRef, summaryPayload),
      setDoc(progressRef, progressPayload),
    ]);

    storageService.setOwnerUid(user.uid);
    await storageService.setLastSyncTimestamp(now);
    return { status: 'synced', syncedAt: now };
  },

  async fetchGlobalAnnouncement() {
    if (!firebaseEnabled || !db) return DEFAULT_ANNOUNCEMENT;
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      return DEFAULT_ANNOUNCEMENT;
    }
    try {
      const snap = await getDoc(doc(db, 'appConfig', 'global'));
      if (!snap.exists()) return DEFAULT_ANNOUNCEMENT;
      const data = snap.data() || {};
      return {
        announcementActive: Boolean(data.announcementActive),
        announcementText: typeof data.announcementText === 'string' ? data.announcementText : '',
        updatedAt: data.updatedAt || null,
      };
    } catch {
      return DEFAULT_ANNOUNCEMENT;
    }
  },

  async saveGlobalAnnouncement({ announcementActive, announcementText }) {
    if (!firebaseEnabled || !db) {
      throw new Error('Firebase is not configured.');
    }
    const payload = {
      announcementActive: Boolean(announcementActive),
      announcementText: String(announcementText || '').trim().slice(0, 500),
      updatedAt: Date.now(),
      updatedBy: 'Admin',
    };
    await setDoc(doc(db, 'appConfig', 'global'), payload, { merge: true });
    return payload;
  },

  async fetchAllUsersSummary() {
    if (!firebaseEnabled || !db) return [];
    const snap = await getDocs(collection(db, 'users'));
    return snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
  },
};
