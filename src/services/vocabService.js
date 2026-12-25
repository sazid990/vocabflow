/**
 * vocabService.js — High-performance indexed vocabulary service
 * Provides instant search, pagination, and curriculum access across 4,000 words.
 */
import masterWords from '../data/vocab_master.json';
import curriculumUnits from '../data/curriculum.json';
import { expandSearchTerms, scoreWordMatch } from '../utils/banglaSearch';

// Build in-memory fast index by Word ID
const wordMap = new Map();
masterWords.forEach((word) => {
  wordMap.set(word.id, word);
});

// Build in-memory index for curriculum units
const unitMap = new Map();
curriculumUnits.forEach((unit) => {
  unitMap.set(unit.id, unit);
});

// Cache for loaded story levels
const storiesCache = new Map();

// Glob loader for level story files in src/data/stories/*.json
const storyLoaders = import.meta.glob('../data/stories/*.json');

export const vocabService = {
  // ─── Word Lookups ───
  getAllWords() {
    return masterWords;
  },

  getTotalWordCount() {
    return masterWords.length;
  },

  getWordsByLevel(level) {
    if (!level || level === 'All') return masterWords;
    return masterWords.filter((w) => w.level === level);
  },

  getWordById(id) {
    return wordMap.get(id) || null;
  },

  getWordsByIds(ids = []) {
    return ids.map((id) => wordMap.get(id)).filter(Boolean);
  },

  /**
   * Returns a level-scoped vocabulary pool for Challenges & Mini-Games:
   * Strictly limited to the learner's active/starting CEFR level + learned words
   * (defaults to A0 so beginners never receive A1/A2/B1+ words).
   */
  getScopedChallengePool({ completedBatches = [], srsIds = [], startingLevel = 'A0' } = {}) {
    const allowedLevels = new Set([startingLevel || 'A0']);
    const learnedIds = new Set(Array.isArray(srsIds) ? srsIds : []);

    if (Array.isArray(completedBatches)) {
      completedBatches.forEach((key) => {
        const [unitId, batchPart] = String(key || '').split('_b');
        const unit = unitMap.get(unitId);
        if (unit?.level) {
          allowedLevels.add(unit.level);
        }
        const bIdx = Number.parseInt(batchPart, 10);
        if (unit && Number.isInteger(bIdx) && bIdx >= 0) {
          const bWords = this.getWordsForBatch(unitId, bIdx);
          bWords.forEach((w) => learnedIds.add(w.id));
        }
      });
    }

    const pool = masterWords.filter(
      (w) => allowedLevels.has(w.level) || learnedIds.has(w.id)
    );
    const levelsSorted = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].filter((lvl) =>
      allowedLevels.has(lvl)
    );
    return {
      words: pool.length > 0 ? pool : this.getWordsByLevel('A0'),
      allowedLevels: levelsSorted.length > 0 ? levelsSorted : ['A0'],
    };
  },

  // ─── Filter & Search ───
  /**
   * Fast search with CEFR level filter and pagination
   */
  searchWords({ query = '', level = 'All', filterIds = null, page = 1, pageSize = 40 } = {}) {
    const cleanQuery = query.trim().toLowerCase();
    const hasQuery = cleanQuery.length > 0;
    const filterLevel = level !== 'All' ? level : null;

    let filtered = masterWords;

    if (filterIds) {
      const idSet = filterIds instanceof Set ? filterIds : new Set(filterIds);
      filtered = filtered.filter((w) => idSet.has(w.id));
    }

    if (filterLevel) {
      filtered = filtered.filter((w) => w.level === filterLevel);
    }

    if (hasQuery) {
      const { direct, variants } = expandSearchTerms(query);
      filtered = filtered
        .map((w) => ({ w, score: scoreWordMatch(w, direct, variants) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => {
          if (b.score !== a.score) return b.score - a.score;
          const lenDiff = String(a.w.word || '').length - String(b.w.word || '').length;
          if (lenDiff !== 0) return lenDiff;
          return String(a.w.id || '').localeCompare(String(b.w.id || ''));
        })
        .map((entry) => entry.w);
    }

    const total = filtered.length;
    const totalPages = Math.ceil(total / pageSize) || 1;
    const validPage = Math.max(1, Math.min(page, totalPages));
    const startIndex = (validPage - 1) * pageSize;
    const words = filtered.slice(startIndex, startIndex + pageSize);

    return {
      words,
      total,
      page: validPage,
      pageSize,
      totalPages,
      hasMore: validPage < totalPages,
    };
  },

  // ─── Level Statistics ───
  getLevelStats(completedBatches = []) {
    const completedSet = new Set(Array.isArray(completedBatches) ? completedBatches : []);
    const levelOrder = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];
    const levelMap = {
      A0: { level: 'A0', name: 'Absolute Beginner', nameBn: 'প্রারম্ভিক', totalWords: 0, learnedWords: 0, unitCount: 0 },
      A1: { level: 'A1', name: 'Elementary', nameBn: 'প্রাথমিক', totalWords: 0, learnedWords: 0, unitCount: 0 },
      A2: { level: 'A2', name: 'Pre-Intermediate', nameBn: 'প্রাক-মধ্যম', totalWords: 0, learnedWords: 0, unitCount: 0 },
      B1: { level: 'B1', name: 'Intermediate', nameBn: 'মধ্যম', totalWords: 0, learnedWords: 0, unitCount: 0 },
      B2: { level: 'B2', name: 'Upper-Intermediate', nameBn: 'উচ্চ-মধ্যম', totalWords: 0, learnedWords: 0, unitCount: 0 },
      C1: { level: 'C1', name: 'Advanced', nameBn: 'উচ্চতর', totalWords: 0, learnedWords: 0, unitCount: 0 },
    };

    masterWords.forEach((w) => {
      if (levelMap[w.level]) {
        levelMap[w.level].totalWords += 1;
      }
    });

    curriculumUnits.forEach((u) => {
      if (levelMap[u.level]) {
        levelMap[u.level].unitCount += 1;
        for (let b = 0; b < 4; b++) {
          if (completedSet.has(`${u.id}_b${b}`)) {
            levelMap[u.level].learnedWords += 5;
          }
        }
      }
    });

    const arr = levelOrder.map((lvl) => levelMap[lvl]);

    // Attach backwards-compatible key access on array (e.g. stats.A0 or stats['A0'])
    levelOrder.forEach((lvl) => {
      arr[lvl] = {
        words: levelMap[lvl].totalWords,
        units: levelMap[lvl].unitCount,
        learnedWords: levelMap[lvl].learnedWords,
      };
    });

    return arr;
  },

  // ─── Curriculum Access ───
  getAllUnits() {
    return curriculumUnits;
  },

  getUnitsByLevel(level) {
    if (!level || level === 'All') return curriculumUnits;
    return curriculumUnits.filter((u) => u.level === level);
  },

  getUnitById(id) {
    return unitMap.get(id) || null;
  },

  getWordsForUnit(unitId) {
    const unit = this.getUnitById(unitId);
    if (!unit) return [];
    return this.getWordsByIds(unit.wordIds || unit.word_ids || []);
  },

  getWordsForBatch(unitId, batchIndex) {
    const unit = this.getUnitById(unitId);
    const idx = Number.parseInt(batchIndex, 10);
    if (!unit || !Array.isArray(unit.batches) || !Number.isInteger(idx) || idx < 0) return [];
    let batchWordIds = [];
    if (Array.isArray(unit.batches[idx])) {
      batchWordIds = unit.batches[idx];
    } else {
      const batchObj = unit.batches.find((b) => b && (b.batch_index === idx || b.batchIndex === idx));
      batchWordIds = batchObj ? (batchObj.word_ids || batchObj.wordIds || []) : [];
    }
    return this.getWordsByIds(batchWordIds);
  },

  // ─── Lazy Story Loader ───
  /**
   * Asynchronously loads level story JSON using Vite's glob loader.
   * Returns null gracefully if level is not yet authored.
   */
  async getStoriesForLevel(level) {
    if (storiesCache.has(level)) {
      return storiesCache.get(level);
    }

    const path = `../data/stories/${level}.json`;
    const loader = storyLoaders[path];

    if (!loader) {
      // Level not yet generated (e.g. A1–C1)
      return null;
    }

    try {
      const module = await loader();
      const stories = module ? module.default || module : null;
      if (stories) {
        storiesCache.set(level, stories);
      }
      return stories;
    } catch (err) {
      console.warn(`Stories for level ${level} not available:`, err);
      return null;
    }
  },

  async getStoryForBatch(level, unitId, batchIndex) {
    const stories = await this.getStoriesForLevel(level);
    if (!stories) return null;
    return (
      stories.find((s) => s.unit_id === unitId && s.batch_index === batchIndex) || null
    );
  },
};
