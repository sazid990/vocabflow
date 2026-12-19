/**
 * gameUtils.js — Distractor generation, syllable chunking & shuffle helpers
 */
import { vocabService } from '../services/vocabService';

/**
 * Modern Fisher-Yates array shuffle (non-mutating)
 */
export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Returns 3 distractor words matching the target word's CEFR level.
 * @param {Object} targetWord
 * @param {Array<Object>} [excludePool=[]] Words already in current session
 * @returns {Array<Object>} 3 distractor words
 */
export function getDistractors(targetWord, excludePool = []) {
  const level = targetWord?.level || 'A0';
  const levelWords = vocabService.getWordsByLevel(level);

  const excludeIds = new Set([targetWord?.id, ...excludePool.map((w) => w?.id)]);
  const candidates = levelWords.filter((w) => !excludeIds.has(w.id));

  const shuffled = shuffleArray(candidates);
  // Pick up to 3 distractors; if not enough in this level, fallback to any words
  if (shuffled.length >= 3) {
    return shuffled.slice(0, 3);
  }

  // Fallback if level pool is small
  const allShuffled = shuffleArray(vocabService.getAllWords().filter((w) => !excludeIds.has(w.id)));
  return allShuffled.slice(0, 3);
}

/**
 * Generates 4 multiple choice options with the target word + 3 distractors.
 * @param {Object} targetWord
 * @param {Array<Object>} [batchWords=[]]
 * @param {'meaning_bn' | 'word'} [key='meaning_bn']
 * @returns {Array<{ id: string, text: string, isCorrect: boolean, word: Object }>}
 */
export function generateFourOptions(targetWord, batchWords = [], key = 'meaning_bn') {
  const distractors = getDistractors(targetWord, batchWords);
  const pool = [targetWord, ...distractors];
  const shuffled = shuffleArray(pool);

  return shuffled.map((w) => ({
    id: w.id,
    text: w[key],
    isCorrect: w.id === targetWord.id,
    word: w,
  }));
}

/**
 * Prepares syllable tiles for SyllableBuilderGame.
 * If word has explicit syllables (>= 2), use them.
 * If single-syllable or empty, neatly slice the word into 2-3 logical phoneme chunks.
 * @param {Object} word
 * @returns {Array<{ id: string, text: string }>} Scrambled tiles
 */
export function getSyllableTiles(word) {
  const text = word?.word?.trim() || '';
  let chunks = [];

  if (Array.isArray(word?.syllables) && word.syllables.length >= 2) {
    chunks = word.syllables.map((s) => s.trim()).filter(Boolean);
  } else {
    // Break into 2 or 3 phonetic chunks
    const len = text.length;
    if (len <= 4) {
      // E.g. "bird" -> ["bi", "rd"]
      const mid = Math.ceil(len / 2);
      chunks = [text.slice(0, mid), text.slice(mid)];
    } else if (len <= 7) {
      // E.g. "clouds" -> ["clo", "uds"]
      const mid = Math.floor(len / 2);
      chunks = [text.slice(0, mid), text.slice(mid)];
    } else {
      // E.g. "something" -> 3 chunks
      const p1 = Math.floor(len / 3);
      const p2 = Math.floor((2 * len) / 3);
      chunks = [text.slice(0, p1), text.slice(p1, p2), text.slice(p2)];
    }
  }

  // Ensure chunks are valid
  if (chunks.length === 0) chunks = [text];

  const tiles = chunks.map((chunk, idx) => ({
    id: `${chunk}_${idx}`,
    text: chunk,
    order: idx,
  }));

  let scrambled = shuffleArray(tiles);
  // Guarantee the shuffled array is never identical to original order when chunks >= 2
  if (chunks.length === 2 && scrambled[0].order === 0) {
    scrambled = [tiles[1], tiles[0]];
  } else if (chunks.length > 2) {
    const isIdentical = scrambled.every((t, i) => t.order === i);
    if (isIdentical) {
      scrambled = [...scrambled.slice(1), scrambled[0]];
    }
  }

  return {
    correctOrder: chunks.join(''),
    chunks,
    scrambled,
  };
}
