/**
 * srsService.js — SuperMemo SM-2 Spaced Repetition Engine for VocabFlow
 * Compact Schema: { r: reps, i: intervalDays, e: easeFactor, d: dueTimestamp, m: mistakes }
 */
import { storageService, normalizeCompactSRS } from './storageService';
import { vocabService } from './vocabService';

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

export const srsService = {
  /**
   * Records a user's answer outcome for a word and computes next SM-2 interval.
   * @param {string} wordId
   * @param {boolean} isCorrect
   * @returns {Promise<Object>} Updated compact SRS item
   */
  async recordWordOutcome(wordId, isCorrect) {
    if (!wordId) return null;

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
        intervalDays = Math.max(1, Math.round(current.i * easeFactor));
      }

      // Slightly increase ease factor on consistent recall (capped at 3.0)
      easeFactor = Math.min(3.0, Number((easeFactor + 0.1).toFixed(2)));

      // If user had previous mistakes but now demonstrates recall (reps >= 2), unmark weak
      if (reps >= 2 && mistakes > 0) {
        mistakes = Math.max(0, mistakes - 1);
        if (mistakes === 0) {
          await storageService.removeWeakWord(wordId);
        }
      }
    } else {
      // Incorrect answer resets streak
      reps = 0;
      intervalDays = 1;
      mistakes += 1;
      // Penalize ease factor (min 1.3)
      easeFactor = Math.max(1.3, Number((easeFactor - 0.2).toFixed(2)));
      // Automatically add to Weak Words
      await storageService.addWeakWord(wordId);
    }

    const dueTimestamp = Date.now() + intervalDays * ONE_DAY_MS;

    const updated = {
      r: reps,
      i: intervalDays,
      e: easeFactor,
      d: dueTimestamp,
      m: mistakes,
    };

    await storageService.updateSRSItem(wordId, updated);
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
   * Retrieves words with recorded mistakes or low recall strength.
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
