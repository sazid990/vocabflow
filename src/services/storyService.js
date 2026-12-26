/**
 * storyService.js — Offline-first Story & Conversion Bridge utilities for Phase 3.
 *
 * Helpers for:
 *   - Lazy-loading Full-Unit 20-word Capstone Stories (A0–C1: A0_capstones.js through C1_capstones.js).
 *   - Normalizing text & computing normalized Levenshtein / fuzzy string similarity.
 *   - Validating BN→EN Conversion Bridge answers (Word Tiles, Typing, or Voice) offline.
 *   - Highlighting target words inline in story sentences safely with word boundaries.
 *   - Shuffling word-tile arrays with unique IDs.
 */

export const STORY_ENABLED_LEVELS = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1'];

export function isStoryLevelAvailable(level) {
  return STORY_ENABLED_LEVELS.includes(level);
}

const CAPSTONE_LOADERS = {
  A0: () => import('../data/stories/A0_capstones.js').then((m) => m?.A0_CAPSTONES || m?.default || []),
  A1: () => import('../data/stories/A1_capstones.js').then((m) => m?.A1_CAPSTONES || m?.default || []),
  A2: () => import('../data/stories/A2_capstones.js').then((m) => m?.A2_CAPSTONES || m?.default || []),
  B1: () => import('../data/stories/B1_capstones.js').then((m) => m?.B1_CAPSTONES || m?.default || []),
  B2: () => import('../data/stories/B2_capstones.js').then((m) => m?.B2_CAPSTONES || m?.default || []),
  C1: () => import('../data/stories/C1_capstones.js').then((m) => m?.C1_CAPSTONES || m?.default || []),
};

const _capstonesArrayCache = new Map();
const _capstonesByUnitCache = new Map();

function inferLevelFromUnitId(unitId) {
  const num = parseInt(String(unitId || '').replace(/\D/g, ''), 10);
  if (!Number.isFinite(num)) return null;
  if (num >= 1 && num <= 27) return 'A0';
  if (num >= 28 && num <= 65) return 'A1';
  if (num >= 66 && num <= 120) return 'A2';
  if (num >= 121 && num <= 167) return 'B1';
  if (num >= 168 && num <= 193) return 'B2';
  if (num >= 194 && num <= 200) return 'C1';
  return null;
}

async function loadCapstonesForLevelInternal(level) {
  if (!level || !CAPSTONE_LOADERS[level]) {
    return { list: [], map: new Map() };
  }
  if (_capstonesByUnitCache.has(level)) {
    return {
      list: _capstonesArrayCache.get(level) || [],
      map: _capstonesByUnitCache.get(level),
    };
  }
  try {
    const data = await CAPSTONE_LOADERS[level]();
    const list = Array.isArray(data) ? data : [];
    const map = new Map();
    if (Array.isArray(data)) {
      data.forEach((story) => {
        if (!story?.unit_id) return;
        const unitList = map.get(story.unit_id) || [];
        unitList.push(story);
        map.set(story.unit_id, unitList);
      });
      for (const [uid, unitList] of map.entries()) {
        unitList.sort((a, b) => (a.capstone_index || 0) - (b.capstone_index || 0));
        map.set(uid, unitList);
      }
    } else if (data && typeof data === 'object') {
      Object.entries(data).forEach(([uid, unitList]) => {
        if (Array.isArray(unitList)) map.set(uid, unitList);
      });
    }
    _capstonesArrayCache.set(level, list);
    _capstonesByUnitCache.set(level, map);
    return { list, map };
  } catch (err) {
    console.warn(`Failed loading ${level} capstone stories:`, err);
    return { list: [], map: new Map() };
  }
}

/**
 * Lazy-load all Full-Unit Capstone Stories for a CEFR level (A0–C1).
 * Returns [] cleanly for unknown levels.
 */
export async function getCapstonesForLevel(level) {
  const { list } = await loadCapstonesForLevelInternal(level);
  return list;
}

/**
 * Lazy-load all Full-Unit Capstone Stories for a given unitId (e.g. "u001", "u028", "u066", "u121", "u168", "u194").
 * Returns [] cleanly for unknown levels/units.
 */
export async function getUnitCapstoneStories(unitId, level = null) {
  if (!unitId) return [];
  const resolvedLevel = level || inferLevelFromUnitId(unitId);
  if (!resolvedLevel) return [];
  const { map } = await loadCapstonesForLevelInternal(resolvedLevel);
  return map.get(unitId) || [];
}

/**
 * Lazy-load a specific Full-Unit Capstone Story (capstoneIndex 0 or 1).
 * Returns null cleanly if unavailable.
 */
export async function getUnitCapstoneStory(unitId, capstoneIndex = 0, level = null) {
  const list = await getUnitCapstoneStories(unitId, level);
  return (
    list.find((s) => s.capstone_index === capstoneIndex) ||
    list[capstoneIndex] ||
    null
  );
}

/** Normalize a string to lowercase, strip punctuation, and collapse whitespace. */
export function normalizeText(text = '') {
  return String(text)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Standard Levenshtein edit distance between two normalized strings. */
function levenshteinDistance(a = '', b = '') {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  const prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(
        curr[j - 1] + 1,
        prev[j] + 1,
        prev[j - 1] + cost
      );
    }
    for (let j = 0; j <= b.length; j++) {
      prev[j] = curr[j];
    }
  }
  return prev[b.length];
}

/** Normalized string similarity in [0, 1]. */
export function computeSimilarity(a = '', b = '') {
  const normA = normalizeText(a);
  const normB = normalizeText(b);
  if (!normA && !normB) return 1;
  const maxLen = Math.max(normA.length, normB.length);
  if (maxLen === 0) return 1;
  return 1 - levenshteinDistance(normA, normB) / maxLen;
}

/**
 * Validate a user-assembled or spoken/typed answer against a ConversionPrompt.
 * Returns { passed: boolean, matchType: 'exact'|'variant'|'fuzzy'|'fail', missingKeywords: string[], tooShort?: boolean }.
 *
 * Strategy (100% offline, no network):
 *   1. Exact match against expected_en (normalized) → pass.
 *   2. Match against any accepted_variant (normalized) → pass.
 *   3. Otherwise check WHOLE-WORD presence of ALL required_keywords AND verify
 *      sufficient normalized similarity (≥ 0.68 against expected or any variant,
 *      tolerating minor article slips like missing "the"/"a") and reasonable length
 *      so fragmented keyword-only submissions like "bird tree" do not falsely pass.
 */
export function validateConversionAnswer(userAnswer = '', conversionPrompt) {
  if (!conversionPrompt) {
    return { passed: false, matchType: 'fail', missingKeywords: [] };
  }

  const userNorm = normalizeText(userAnswer);
  if (!userNorm) {
    return {
      passed: false,
      matchType: 'fail',
      missingKeywords: conversionPrompt.required_keywords || [],
    };
  }

  const expectedNorm = normalizeText(conversionPrompt.expected_en);
  if (userNorm === expectedNorm) {
    return { passed: true, matchType: 'exact', missingKeywords: [] };
  }

  const variants = conversionPrompt.accepted_variants || [];
  for (const variant of variants) {
    if (userNorm === normalizeText(variant)) {
      return { passed: true, matchType: 'variant', missingKeywords: [] };
    }
  }

  const keywords = conversionPrompt.required_keywords || [];
  const missingKeywords = keywords.filter((kw) => {
    const cleanKw = normalizeText(kw);
    if (!cleanKw) return false;
    const escapedKw = cleanKw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return !new RegExp(`\\b${escapedKw}\\b`, 'i').test(userNorm);
  });

  if (missingKeywords.length > 0) {
    return { passed: false, matchType: 'fail', missingKeywords };
  }

  // All required keywords exist; verify sentence completeness vs reference candidates
  const candidates = [conversionPrompt.expected_en, ...variants].filter(Boolean);
  const bestSimilarity = Math.max(...candidates.map((c) => computeSimilarity(userNorm, c)));
  const minReferenceWords = Math.min(
    ...candidates.map((c) => normalizeText(c).split(' ').filter(Boolean).length)
  );
  const userWordCount = userNorm.split(' ').filter(Boolean).length;
  const maxAllowedWords =
    Math.max(...candidates.map((c) => normalizeText(c).split(' ').filter(Boolean).length)) + 2;

  const hasReasonableLength =
    userWordCount >= Math.max(3, minReferenceWords - 1) && userWordCount <= maxAllowedWords;

  if (bestSimilarity >= 0.68 && hasReasonableLength) {
    return { passed: true, matchType: 'fuzzy', missingKeywords: [] };
  }

  return {
    passed: false,
    matchType: 'fail',
    missingKeywords: [],
    tooShort: userWordCount < Math.max(3, minReferenceWords - 1),
  };
}

/** Shuffle an array copy using Fisher–Yates without mutating the input array. */
export function shuffleArray(arr = []) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Build a uniquely keyed tile set for a conversion prompt.
 * Guarantees duplicate words (e.g. two "the" tiles) remain independently clickable.
 */
export function buildTileSet(conversionPrompt) {
  if (!conversionPrompt) return [];
  const tiles = (conversionPrompt.word_tiles || []).map((word, idx) => ({
    id: `tile_${idx}_${word}`,
    word,
  }));
  return shuffleArray(tiles);
}

/**
 * Highlight target words in a story line.
 * Returns an array of { text: string, isHighlight: boolean } segments.
 * Matching is case-insensitive and whole-word bounded so substrings never falsely highlight.
 */
export function highlightTargetWords(sentence = '', targetWords = []) {
  if (!sentence || !targetWords.length) {
    return [{ text: sentence, isHighlight: false }];
  }

  const cleanedTargets = Array.from(
    new Set(
      targetWords
        .flatMap((w) =>
          String(w || '')
            .replace(/\s*\(.*?\)/g, '')
            .split('/')
            .map((part) => part.trim())
        )
        .filter(Boolean)
    )
  );

  if (cleanedTargets.length === 0) {
    return [{ text: sentence, isHighlight: false }];
  }

  // Sort longer phrases first so multi-word phrases win over shorter substrings.
  // Fold straight/curly apostrophes so targets like "Didn’t care" match both styles.
  const escaped = cleanedTargets
    .sort((a, b) => b.length - a.length)
    .map((w) =>
      w
        .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/['’]/g, "['’]")
    );

  // Unicode-aware letter/number boundaries ensure accented targets like "Café" match cleanly.
  const pattern = new RegExp(`(?<![\\p{L}\\p{N}])(${escaped.join('|')})(?![\\p{L}\\p{N}])`, 'giu');

  const segments = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(sentence)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: sentence.slice(lastIndex, match.index), isHighlight: false });
    }
    segments.push({ text: match[0], isHighlight: true });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < sentence.length) {
    segments.push({ text: sentence.slice(lastIndex), isHighlight: false });
  }

  return segments.length > 0 ? segments : [{ text: sentence, isHighlight: false }];
}

/**
 * Compute completed batch counts (0..3) and next incomplete batch index for a unit.
 */
export function getUnitBatchProgress(unitId, completedBatches = []) {
  const completedSet =
    completedBatches instanceof Set ? completedBatches : new Set(completedBatches || []);
  const indices = [0, 1, 2, 3];
  const completedCount = indices.filter((idx) => completedSet.has(`${unitId}_b${idx}`)).length;
  const nextIncompleteBatchIndex = indices.find((idx) => !completedSet.has(`${unitId}_b${idx}`));

  return {
    completedCount,
    totalCount: 4,
    allDone: completedCount === 4,
    nextIncompleteBatchIndex: nextIncompleteBatchIndex ?? 0,
  };
}

/**
 * Micro-batch stories unlock once their specific batch vocabulary is completed.
 */
export function isBatchStoryUnlocked(unitId, batchIndex, completedBatches = []) {
  if (!unitId) return false;
  const completedSet =
    completedBatches instanceof Set ? completedBatches : new Set(completedBatches || []);
  return completedSet.has(`${unitId}_b${batchIndex}`);
}

/**
 * Full-unit capstone stories unlock only once all 4 batches of that unit are completed.
 */
export function isCapstoneStoryUnlocked(unitId, completedBatches = []) {
  if (!unitId) return false;
  return getUnitBatchProgress(unitId, completedBatches).allDone;
}

const STORY_SLOTS_PER_UNIT = [
  { suffix: 'b0', kind: 'batch', index: 0 },
  { suffix: 'b1', kind: 'batch', index: 1 },
  { suffix: 'b2', kind: 'batch', index: 2 },
  { suffix: 'b3', kind: 'batch', index: 3 },
  { suffix: 'c0', kind: 'capstone', index: 0 },
  { suffix: 'c1', kind: 'capstone', index: 1 },
];

/**
 * Computes deterministic global sequential story progress (#1..#1,200)
 * across canonical A0–C1 curriculum order (u001–u200 × [b0, b1, b2, b3, c0, c1]).
 */
export function getGlobalStoryTrack(units = [], completedStories = []) {
  const safeUnits = Array.isArray(units) ? units : [];
  const completedSet =
    completedStories instanceof Set
      ? completedStories
      : new Set(Array.isArray(completedStories) ? completedStories : []);

  const totalStories = safeUnits.length * STORY_SLOTS_PER_UNIT.length;
  if (totalStories === 0) {
    return {
      totalStories: 0,
      completedCount: 0,
      allCompleted: false,
      runningStory: null,
      nextStory: null,
    };
  }

  let completedCount = 0;
  let firstUncompleted = null;
  let secondUncompleted = null;
  const uncompleted = [];

  for (let uIdx = 0; uIdx < safeUnits.length; uIdx += 1) {
    const unit = safeUnits[uIdx];
    const unitId = unit?.id;
    if (!unitId) continue;

    for (let sIdx = 0; sIdx < STORY_SLOTS_PER_UNIT.length; sIdx += 1) {
      const slot = STORY_SLOTS_PER_UNIT[sIdx];
      const key = `${unitId}_${slot.suffix}`;
      const number = uIdx * STORY_SLOTS_PER_UNIT.length + sIdx + 1;
      const isDone = completedSet.has(key);

      if (isDone) {
        completedCount += 1;
      } else {
        const entry = {
          number,
          key,
          unitId,
          level: unit.level,
          kind: slot.kind,
          slotIndex: slot.index,
          route:
            slot.kind === 'capstone'
              ? `/story/${unitId}/capstone/${slot.index}`
              : `/story/${unitId}/${slot.index}`,
        };
        if (!firstUncompleted) firstUncompleted = entry;
        else if (!secondUncompleted) secondUncompleted = entry;
        uncompleted.push(entry);
      }
    }
  }

  let runningStory = firstUncompleted;
  let nextStory = secondUncompleted;

  // Avoid jumping backwards to early skipped slots (e.g. #5/#6 when 48 stories are completed)
  if (completedCount > 0 && uncompleted.length > 0 && firstUncompleted.number <= completedCount) {
    const forwardIdx = uncompleted.findIndex((item) => item.number >= completedCount + 1);
    if (forwardIdx >= 0) {
      runningStory = uncompleted[forwardIdx];
      nextStory = uncompleted[forwardIdx + 1] || null;
    }
  }

  const allCompleted = completedCount >= totalStories;
  if (allCompleted) {
    const lastUnit = safeUnits[safeUnits.length - 1];
    const lastSlot = STORY_SLOTS_PER_UNIT[STORY_SLOTS_PER_UNIT.length - 1];
    runningStory = {
      number: totalStories,
      key: `${lastUnit.id}_${lastSlot.suffix}`,
      unitId: lastUnit.id,
      level: lastUnit.level,
      kind: lastSlot.kind,
      slotIndex: lastSlot.index,
      route: `/story/${lastUnit.id}/capstone/${lastSlot.index}`,
    };
    nextStory = null;
  }

  return {
    totalStories,
    completedCount,
    allCompleted,
    runningStory,
    nextStory,
  };
}
