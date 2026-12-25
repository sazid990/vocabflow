/**
 * srsService.js — SuperMemo SM-2 Spaced Repetition Engine for VocabFlow
 * Compact Schema: { r: reps, i: intervalDays, e: easeFactor, d: dueTimestamp, m: mistakes }
 */
import { storageService, normalizeCompactSRS } from './storageService';
import { vocabService } from './vocabService';

const HOUR_MS = 60 * 60 * 1000;
const ONE_DAY_MS = 24 * HOUR_MS;
const MIN_NEXT_DAY_MS = 20 * HOUR_MS;

/**
 * Computes the next review timestamp guaranteeing:
 *  - Strictly at least the next local calendar day (00:00:00 local of today + intervalDays)
 *  - AND at least +20h away for intervalDays === 1 (never due within minutes even if learned at 11:55 PM)
 */
export function computeNextDueTimestamp(intervalDays = 1, nowMs = Date.now()) {
  const safeDays = Math.max(1, Math.round(intervalDays || 1));
  const nowDate = new Date(nowMs);
  const targetMidnight = new Date(
    nowDate.getFullYear(),
    nowDate.getMonth(),
    nowDate.getDate() + safeDays,
    0,
    0,
    0,
    0
  ).getTime();
  const minFutureMs =
    safeDays === 1
      ? nowMs + MIN_NEXT_DAY_MS
      : nowMs + (safeDays - 1) * ONE_DAY_MS + MIN_NEXT_DAY_MS;
  return Math.max(targetMidnight, minFutureMs);
}

export const srsService = {
  computeNextDueTimestamp,

  /**
   * Records a user's answer outcome for a word and computes next SM-2 interval.
   * @param {string} wordId
   * @param {boolean} isCorrect
   * @param {object} [options]
   * @param {boolean} [options.clearWeakOnCorrect=true] - Immediately clears weak status on a clean first-try correct answer
   * @returns {Promise<Object>} Updated compact SRS item
   */
  async recordWordOutcome(wordId, isCorrect, options = {}) {
    if (!wordId) return null;
    const { clearWeakOnCorrect = true } = options;

    const allItems = await storageService.getSRSItems();
    const current = normalizeCompactSRS(allItems[wordId]);

    let reps;
    let intervalDays;
    let easeFactor = current.e || 2.5;
    let mistakes = current.m || 0;

    if (isCorrect) {
      reps = current.r + 1;
      if (reps === 1) {
        intervalDays = 1;
      } else if (reps === 2) {
        intervalDays = 6;
      } else {
        intervalDays = Math.max(1, Math.round((current.i || 1) * easeFactor));
      }

      // Slightly increase ease factor on consistent recall (capped at 3.0)
      easeFactor = Math.min(3.0, Number((easeFactor + 0.1).toFixed(2)));

      if (clearWeakOnCorrect) {
        // Clean first-try correct answer immediately clears weak status
        mistakes = 0;
        if (easeFactor < 2.1) {
          easeFactor = 2.1;
        }
        await storageService.removeWeakWordOnly(wordId);
      }
    } else {
      // Incorrect answer resets streak, keeps next SRS due for next calendar day (never same day!)
      // while placing the word immediately into Weak Words for focused practice.
      reps = 0;
      intervalDays = 1;
      mistakes += 1;
      easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
      await storageService.addWeakWord(wordId);
    }

    const dueTimestamp = computeNextDueTimestamp(intervalDays);

    const updated = {
      r: reps,
      i: intervalDays,
      e: easeFactor,
      d: dueTimestamp,
      m: mistakes,
    };

    await storageService.updateSRSItem(wordId, updated, { immediate: true });
    return updated;
  },

  /**
   * Retrieves words currently due for review (d <= now && d > 0).
   * @returns {Promise<Array>} Array of full word objects
   */
  async getDueWords() {
    const dueItems = await storageService.getSRSDueItems();
    const wordIds = dueItems.map((item) => item.wordId);
    return vocabService.getWordsByIds(wordIds);
  },

  /**
   * Retrieves words currently flagged as weak.
   * @returns {Promise<Array>} Array of full word objects
   */
  async getWeakWords() {
    const weakIds = await storageService.getWeakWordIds();
    return vocabService.getWordsByIds(weakIds);
  },

  /**
   * Computes SRS mastery metrics across the curriculum.
   * @returns {Promise<Object>}
   */
  async getMasteryStats() {
    const [allItems, dueItems, weakIds] = await Promise.all([
      storageService.getSRSItems(),
      storageService.getSRSDueItems(),
      storageService.getWeakWordIds(),
    ]);

    const totalLearned = Object.keys(allItems).length;
    let masteredCount = 0;
    let learningCount = 0;

    for (const entry of Object.values(allItems)) {
      if (entry && entry.r >= 3 && entry.i >= 10) {
        masteredCount += 1;
      } else {
        learningCount += 1;
      }
    }

    return {
      totalLearned,
      dueCount: dueItems.length,
      masteredCount,
      learningCount,
      weakCount: weakIds.length,
    };
  },

  /** Backward-compatible summary alias expected by ProfilePage and external callers. */
  async getSRSSummary() {
    const stats = await this.getMasteryStats();
    return {
      ...stats,
      totalWords: stats.totalLearned,
    };
  },
};
