/**
 * progressionService.js — Centralized Per-Level Sequential Unlocking Engine
 *
 * Rules:
 *   1. Independent Level Entry Points:
 *      For every CEFR level (A0, A1, A2, B1, B2, C1), the FIRST unit of that level
 *      has Batch 1 (batchIndex === 0) unlocked by default — even with 0 completed
 *      batches in earlier levels.
 *   2. Strict Intra-Level Sequential Progression:
 *      - Inside an unlocked unit: Batch 1 (0) -> Batch 2 (1) -> Batch 3 (2) -> Batch 4 (3).
 *      - Inside the SAME CEFR level: Unit k (k >= 1) unlocks only after all 4 batches
 *        (0..3) of Unit k - 1 in that same level are completed.
 */
import { vocabService } from './vocabService';

export const LEVEL_ORDER = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

function toCompletedSet(completedBatches) {
  if (completedBatches instanceof Set) return completedBatches;
  return new Set(Array.isArray(completedBatches) ? completedBatches : []);
}

export function isBatchDone(unitId, batchIndex, completedBatches) {
  return toCompletedSet(completedBatches).has(`${unitId}_b${batchIndex}`);
}

export function isUnitDone(unitId, completedBatches) {
  const set = toCompletedSet(completedBatches);
  return [0, 1, 2, 3].every((b) => set.has(`${unitId}_b${b}`));
}

export function getUnitCompletedCount(unitId, completedBatches) {
  const set = toCompletedSet(completedBatches);
  let count = 0;
  for (let b = 0; b < 4; b += 1) {
    if (set.has(`${unitId}_b${b}`)) count += 1;
  }
  return count;
}

/**
 * Returns the first unlocked & incomplete batch inside a specific CEFR level,
 * or null if all units/batches in that level are completed.
 */
export function getNextBatchForLevel(level, completedBatches) {
  const set = toCompletedSet(completedBatches);
  const levelUnits = vocabService.getUnitsByLevel(level);
  for (let uIdx = 0; uIdx < levelUnits.length; uIdx += 1) {
    const u = levelUnits[uIdx];
    const unitUnlocked = uIdx === 0 || isUnitDone(levelUnits[uIdx - 1].id, set);
    if (!unitUnlocked) break;
    for (let b = 0; b < 4; b += 1) {
      if (!set.has(`${u.id}_b${b}`)) {
        return {
          unit: u,
          unitId: u.id,
          batchIndex: b,
          batchNumber: b + 1,
          words: vocabService.getWordsForBatch(u.id, b),
          isAllCompleted: false,
        };
      }
    }
  }
  return null;
}

export function isUnitUnlocked(unitId, completedBatches) {
  const unit = vocabService.getUnitById(unitId);
  if (!unit) return false;
  const levelUnits = vocabService.getUnitsByLevel(unit.level);
  const idx = levelUnits.findIndex((u) => u.id === unitId);
  if (idx < 0) return false;
  if (idx === 0) return true;
  return isUnitDone(levelUnits[idx - 1].id, completedBatches);
}

export function isBatchUnlocked(unitId, batchIndex, completedBatches) {
  if (!Number.isInteger(batchIndex) || batchIndex < 0 || batchIndex > 3) return false;
  const set = toCompletedSet(completedBatches);
  if (!isUnitUnlocked(unitId, set)) return false;
  if (batchIndex === 0) return true;
  return set.has(`${unitId}_b${batchIndex - 1}`);
}

/**
 * Detailed unlock status & intra-level prerequisite info for UI badges and URL guards.
 */
export function getBatchUnlockInfo(unitId, batchIndex, completedBatches) {
  const set = toCompletedSet(completedBatches);
  const unit = vocabService.getUnitById(unitId);
  if (!unit) {
    return {
      unlocked: false,
      reason: 'not_found',
      prerequisite: null,
      messageEn: 'Batch not found.',
      messageBn: 'এই ব্যাচটি খুঁজে পাওয়া যায়নি।',
      nextPlayable: null,
    };
  }

  const levelUnits = vocabService.getUnitsByLevel(unit.level);
  const unitIdx = levelUnits.findIndex((u) => u.id === unitId);
  const unitUnlocked = unitIdx === 0 || (unitIdx > 0 && isUnitDone(levelUnits[unitIdx - 1].id, set));

  if (!unitUnlocked) {
    const prevUnit = unitIdx > 0 ? levelUnits[unitIdx - 1] : null;
    const prevUnitNum = prevUnit?.unitNumber || prevUnit?.unit_num;
    const prevDoneCount = prevUnit ? getUnitCompletedCount(prevUnit.id, set) : 0;
    const nextPlayable = getNextBatchForLevel(unit.level, set);
    return {
      unlocked: false,
      reason: 'unit_locked',
      prerequisite: prevUnit
        ? { unit: prevUnit, unitId: prevUnit.id, completedCount: prevDoneCount }
        : null,
      messageEn: prevUnit
        ? `Complete Unit ${prevUnitNum} (${prevDoneCount}/4 batches) first to unlock.`
        : 'Complete the previous unit first to unlock.',
      messageBn: 'আগের ইউনিট সম্পন্ন করে আনলক করুন',
      nextPlayable,
    };
  }

  if (!Number.isInteger(batchIndex) || batchIndex < 0 || batchIndex > 3) {
    return {
      unlocked: false,
      reason: 'not_found',
      prerequisite: null,
      messageEn: 'Invalid batch number.',
      messageBn: 'ব্যাচ নম্বরটি সঠিক নয়।',
      nextPlayable: getNextBatchForLevel(unit.level, set),
    };
  }

  if (batchIndex > 0 && !set.has(`${unitId}_b${batchIndex - 1}`)) {
    let firstIncomplete = 0;
    while (firstIncomplete < batchIndex && set.has(`${unitId}_b${firstIncomplete}`)) {
      firstIncomplete += 1;
    }
    return {
      unlocked: false,
      reason: 'batch_locked',
      prerequisite: {
        unit,
        unitId: unit.id,
        batchIndex: batchIndex - 1,
        batchNumber: batchIndex,
      },
      messageEn: `Complete Batch ${batchIndex} of this unit first to unlock.`,
      messageBn: 'আগের ব্যাচ শেষ করলে আনলক হবে',
      nextPlayable: {
        unit,
        unitId: unit.id,
        batchIndex: firstIncomplete,
        batchNumber: firstIncomplete + 1,
      },
    };
  }

  return {
    unlocked: true,
    reason: null,
    prerequisite: null,
    messageEn: '',
    messageBn: '',
    nextPlayable: null,
  };
}

/**
 * Computes the Hero card target batch:
 *   - Specific CEFR tab (A0–C1): next unlocked incomplete batch in THAT level.
 *   - 'All' tab: next unlocked incomplete batch starting from user's startingLevel
 *     preference (wrapping across other levels if startingLevel is 100% done).
 */
export function getHeroTarget(selectedLevel, startingLevel, completedBatches) {
  const set = toCompletedSet(completedBatches);
  const safeStart = LEVEL_ORDER.includes(startingLevel) ? startingLevel : 'A0';

  if (selectedLevel && selectedLevel !== 'All' && LEVEL_ORDER.includes(selectedLevel)) {
    const levelNext = getNextBatchForLevel(selectedLevel, set);
    if (levelNext) return levelNext;

    const levelUnits = vocabService.getUnitsByLevel(selectedLevel);
    const firstUnit = levelUnits[0];
    return {
      unit: firstUnit,
      unitId: firstUnit?.id,
      batchIndex: 0,
      batchNumber: 1,
      words: firstUnit ? vocabService.getWordsForBatch(firstUnit.id, 0) : [],
      isAllCompleted: true,
      levelCompleted: selectedLevel,
    };
  }

  const startIdx = Math.max(0, LEVEL_ORDER.indexOf(safeStart));
  const orderedLevels = [
    ...LEVEL_ORDER.slice(startIdx),
    ...LEVEL_ORDER.slice(0, startIdx),
  ];

  for (const lvl of orderedLevels) {
    const next = getNextBatchForLevel(lvl, set);
    if (next) return next;
  }

  const fallbackUnits = vocabService.getUnitsByLevel(safeStart);
  const fallbackUnit = fallbackUnits[0] || vocabService.getAllUnits()[0];
  return {
    unit: fallbackUnit,
    unitId: fallbackUnit?.id,
    batchIndex: 0,
    batchNumber: 1,
    words: fallbackUnit ? vocabService.getWordsForBatch(fallbackUnit.id, 0) : [],
    isAllCompleted: true,
    levelCompleted: null,
  };
}

/**
 * Next sequential batch after finishing (unitId, batchIndex) within the same unit/level,
 * advancing to the next CEFR level's first unit once the current level is complete.
 */
export function getNextSequentialTarget(unitId, batchIndex) {
  const unit = vocabService.getUnitById(unitId);
  if (!unit) return null;
  if (batchIndex + 1 < 4) {
    return { unitId: unit.id, batchIndex: batchIndex + 1 };
  }

  const levelUnits = vocabService.getUnitsByLevel(unit.level);
  const uIdx = levelUnits.findIndex((u) => u.id === unit.id);
  if (uIdx >= 0 && uIdx + 1 < levelUnits.length) {
    return { unitId: levelUnits[uIdx + 1].id, batchIndex: 0 };
  }

  const lIdx = LEVEL_ORDER.indexOf(unit.level);
  if (lIdx >= 0 && lIdx + 1 < LEVEL_ORDER.length) {
    const nextLevelUnits = vocabService.getUnitsByLevel(LEVEL_ORDER[lIdx + 1]);
    if (nextLevelUnits.length > 0) {
      return { unitId: nextLevelUnits[0].id, batchIndex: 0 };
    }
  }
  return null;
}

export const progressionService = {
  LEVEL_ORDER,
  isBatchDone,
  isUnitDone,
  getUnitCompletedCount,
  isUnitUnlocked,
  isBatchUnlocked,
  getBatchUnlockInfo,
  getNextBatchForLevel,
  getHeroTarget,
  getNextSequentialTarget,
};
