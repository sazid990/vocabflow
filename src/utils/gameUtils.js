/**
 * gameUtils.js — Smart distractor generation, accurate syllable vs spelling mode & shuffle helpers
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

// Common short function/stop words to avoid picking as distractors for concrete nouns/verbs
const FUNCTION_WORDS = new Set([
  'a', 'an', 'the', 'if', 'to', 'of', 'in', 'on', 'at', 'by', 'as', 'or', 'so', 'no', 'up', 'go', 'do', 'be',
  'is', 'am', 'are', 'was', 'were', 'it', 'its', 'he', 'him', 'his', 'she', 'her', 'we', 'us', 'our', 'me', 'my',
  'you', 'your', 'they', 'them', 'their', 'this', 'that', 'these', 'those', 'what', 'when', 'where', 'who', 'why',
  'how', 'which', 'whom', 'whose', 'and', 'but', 'for', 'nor', 'yet', 'with', 'from', 'into', 'onto', 'upon',
  'each', 'every', 'any', 'all', 'some', 'such', 'than', 'then', 'too', 'very', 'just', 'also', 'even', 'only',
  'not', 'can', 'may', 'will', 'must', 'shall', 'would', 'could', 'should', 'have', 'has', 'had', 'did', 'does',
  'been', 'being', 'about', 'after', 'before', 'over', 'under', 'here', 'there',
]);

let _wordMetaIndex = null;
function getWordMetaIndex() {
  if (_wordMetaIndex) return _wordMetaIndex;
  _wordMetaIndex = new Map();
  const units = vocabService.getAllUnits();
  units.forEach((unit, unitIndex) => {
    const ids = unit.wordIds || unit.word_ids || [];
    ids.forEach((id) => {
      _wordMetaIndex.set(id, {
        unitId: unit.id,
        unitIndex,
        level: unit.level,
        category: unit.category || '',
      });
    });
  });
  return _wordMetaIndex;
}

function isPhrase(wordText = '') {
  return String(wordText).trim().includes(' ');
}

function isFunctionWord(wordObj) {
  const clean = String(wordObj?.word || '').trim().toLowerCase();
  return FUNCTION_WORDS.has(clean);
}

// Categories that act as interchangeable adjective/color/body/noun slots in Cloze blanks
const SEMANTIC_CLOZE_GROUPS = [
  new Set(['Colors & Visuals', 'Core Adjectives', 'Descriptive Adjectives']),
  new Set(['Animals & Nature']),
  new Set(['Body & Health']),
  new Set(['Clothes & Style', 'Fashion & Style']),
  new Set(['Food & Drinks', 'Food & Kitchen']),
  new Set(['Family & People']),
  new Set(['Numbers & Quantities']),
  new Set(['Time & Calendar']),
  new Set(['Pronouns & Grammar', 'Question Words', 'Prepositions & Directions']),
];

// Known misplaced non-body/non-theme outliers inside A0 units (avoid showing 'Free' next to 'Blood')
const CATEGORY_OUTLIER_IDS = new Set(['w0039', 'w0040']); // Community, Free inside u002 Body & Health

function getSemanticGroupIndex(category = '') {
  if (!category) return -1;
  return SEMANTIC_CLOZE_GROUPS.findIndex((g) => g.has(category));
}

function getLearnedIdSetSync() {
  const learned = new Set();
  if (typeof window === 'undefined') return learned;
  try {
    const rawSrs = localStorage.getItem('vocabflow_srs_items');
    if (rawSrs) {
      const parsed = JSON.parse(rawSrs);
      if (parsed && typeof parsed === 'object') {
        Object.keys(parsed).forEach((id) => learned.add(id));
      }
    }
    const rawBatches = localStorage.getItem('vocabflow_completed_batches');
    if (rawBatches) {
      const batches = JSON.parse(rawBatches);
      if (Array.isArray(batches)) {
        batches.forEach((key) => {
          const [unitId, batchPart] = String(key || '').split('_b');
          const bIdx = Number.parseInt(batchPart, 10);
          if (unitId && Number.isInteger(bIdx) && bIdx >= 0) {
            vocabService.getWordsForBatch(unitId, bIdx).forEach((w) => learned.add(w.id));
          }
        });
      }
    }
  } catch {
    // ignore storage errors
  }
  return learned;
}

/**
 * Ensures consistent capitalization for English quiz option labels
 * (e.g. "free" -> "Free", "neck" -> "Neck", while preserving acronyms/internal caps like "Wi-Fi" / "OK").
 */
export function formatOptionLabel(text = '', key = 'meaning_bn') {
  const raw = String(text || '').trim();
  if (!raw || key !== 'word') return raw;
  if (/^[a-z]/.test(raw)) {
    return raw.charAt(0).toUpperCase() + raw.slice(1);
  }
  return raw;
}

/**
 * Returns 3 logical distractor words matching the target word's CEFR level.
 *  - mode = 'standard' (MeaningMatch / ListeningChoice / ReverseRecall / Review):
 *      Prefers learned words and same-category/unit peers, avoiding outliers like "Free" for body parts.
 *  - mode = 'cloze' (ContextClozeGame):
 *      Prioritizes same category / semantic group peers within the same CEFR level (outside the
 *      current 5-word batch when enough candidates exist), falling back to same CEFR level only
 *      if the category pool is too small.
 * Guarantees 0 duplicates by ID, normalized word text, or Bengali meaning.
 * @param {Object} targetWord
 * @param {Array<Object>} [excludePool=[]] Words already in current session
 * @param {Object} [options={}]
 * @param {'standard'|'cloze'} [options.mode='standard']
 * @param {Set<string>|Array<string>|null} [options.learnedIds=null]
 * @returns {Array<Object>} 3 distractor words
 */
export function getDistractors(targetWord, excludePool = [], options = {}) {
  const { mode = 'standard', learnedIds = null } = options || {};
  const level = targetWord?.level || 'A0';
  const levelWords = vocabService.getWordsByLevel(level);
  const metaIndex = getWordMetaIndex();
  const targetMeta = metaIndex.get(targetWord?.id);
  const targetText = String(targetWord?.word || '').trim();
  const targetTextNorm = targetText.toLowerCase();
  const targetMeaningNorm = String(targetWord?.meaning_bn || '').trim();
  const targetCategory = targetWord?.category || targetMeta?.category || '';
  const targetGroupIdx = getSemanticGroupIndex(targetCategory);
  const targetLen = targetText.length;
  const targetIsPhrase = isPhrase(targetText);
  const targetIsFn = isFunctionWord(targetWord);

  const learnedSet =
    learnedIds instanceof Set
      ? learnedIds
      : Array.isArray(learnedIds)
      ? new Set(learnedIds)
      : getLearnedIdSetSync();

  const excludeIds = new Set([targetWord?.id, ...excludePool.map((w) => w?.id)].filter(Boolean));
  const usedTexts = new Set([targetTextNorm]);
  const usedMeanings = new Set(targetMeaningNorm ? [targetMeaningNorm] : []);

  // Deduplicate base candidates from same level
  const eligible = levelWords.filter((w) => {
    if (!w || excludeIds.has(w.id)) return false;
    const textNorm = String(w.word || '').trim().toLowerCase();
    const meaningNorm = String(w.meaning_bn || '').trim();
    if (!textNorm || textNorm === targetTextNorm) return false;
    if (meaningNorm && meaningNorm === targetMeaningNorm) return false;
    return true;
  });

  const tiers = [[], [], [], [], [], []];

  if (mode === 'cloze') {
    // Cloze mode: prioritize same category / semantic group peers within the same CEFR level
    // (still outside the current 5-word batch via excludeIds), falling back to same CEFR level.
    for (const w of eligible) {
      const wMeta = metaIndex.get(w.id);
      const wCategory = w.category || wMeta?.category || '';
      const wGroupIdx = getSemanticGroupIndex(wCategory);
      const wText = String(w.word || '').trim();
      const sameShape = isPhrase(wText) === targetIsPhrase;
      const fnCompatible = targetIsFn ? true : !isFunctionWord(w);
      const sameUnit = Boolean(targetMeta?.unitId && wMeta?.unitId && targetMeta.unitId === wMeta.unitId);
      const sameCategory = Boolean(targetCategory && wCategory && targetCategory === wCategory);
      const sameSemanticGroup = targetGroupIdx >= 0 && wGroupIdx === targetGroupIdx;
      const isLearned = learnedSet.has(w.id);
      const isOutlier = CATEGORY_OUTLIER_IDS.has(w.id);

      if (fnCompatible && sameShape && !isOutlier && sameCategory && !sameUnit) {
        tiers[0].push(w);
      } else if (fnCompatible && sameShape && !isOutlier && sameSemanticGroup && !sameUnit) {
        tiers[1].push(w);
      } else if (fnCompatible && sameShape && !isOutlier && (sameCategory || sameSemanticGroup)) {
        tiers[2].push(w);
      } else if (fnCompatible && sameShape && !isOutlier && isLearned) {
        tiers[3].push(w);
      } else if (fnCompatible && sameShape && !isOutlier) {
        tiers[4].push(w);
      } else {
        tiers[5].push(w);
      }
    }
  } else {
    // Standard mode: learned-first + same-category/unit peers, deprioritizing misplaced outliers
    for (const w of eligible) {
      const wMeta = metaIndex.get(w.id);
      const wCategory = w.category || wMeta?.category || '';
      const wText = String(w.word || '').trim();
      const sameShape = isPhrase(wText) === targetIsPhrase;
      const fnCompatible = targetIsFn ? true : !isFunctionWord(w);
      const lenDiff = Math.abs(wText.length - targetLen);
      const similarLen = lenDiff <= (targetLen <= 5 ? 3 : 5);
      const unitDist =
        targetMeta && wMeta ? Math.abs(wMeta.unitIndex - targetMeta.unitIndex) : Number.POSITIVE_INFINITY;
      const sameCategory = Boolean(targetCategory && wCategory && targetCategory === wCategory);
      const isLearned = learnedSet.has(w.id);
      const isOutlier = CATEGORY_OUTLIER_IDS.has(w.id) && !CATEGORY_OUTLIER_IDS.has(targetWord?.id);

      if (fnCompatible && sameShape && !isOutlier && isLearned && (sameCategory || unitDist === 0)) {
        tiers[0].push(w);
      } else if (fnCompatible && sameShape && !isOutlier && (sameCategory || unitDist === 0) && similarLen) {
        tiers[1].push(w);
      } else if (fnCompatible && sameShape && !isOutlier && (sameCategory || (isLearned && unitDist <= 5))) {
        tiers[2].push(w);
      } else if (fnCompatible && sameShape && !isOutlier && unitDist <= 3 && similarLen) {
        tiers[3].push(w);
      } else if (fnCompatible && sameShape && !isOutlier) {
        tiers[4].push(w);
      } else {
        tiers[5].push(w);
      }
    }
  }

  const picked = [];
  const tryPickFrom = (list) => {
    for (const w of shuffleArray(list)) {
      if (picked.length >= 3) break;
      const textNorm = String(w.word || '').trim().toLowerCase();
      const meaningNorm = String(w.meaning_bn || '').trim();
      if (usedTexts.has(textNorm)) continue;
      if (meaningNorm && usedMeanings.has(meaningNorm)) continue;
      picked.push(w);
      usedTexts.add(textNorm);
      if (meaningNorm) usedMeanings.add(meaningNorm);
    }
  };

  for (const tier of tiers) {
    if (picked.length >= 3) break;
    tryPickFrom(tier);
  }

  // Last-resort fallback across all levels if a level pool is tiny
  if (picked.length < 3) {
    const allEligible = vocabService.getAllWords().filter((w) => w && !excludeIds.has(w.id));
    tryPickFrom(allEligible);
  }

  return picked;
}

/**
 * Builds a non-leaking masked letter clue for mini-game hints:
 *   "Bird"    -> "B _ _ _ (4 letters)"
 *   "Turn on" -> "T _ _ _   O _ (6 letters)"
 * Never reveals the full target word (even for 1-letter words).
 */
export function buildMaskedWordHint(rawWord = '') {
  const clean = String(rawWord || '').trim();
  if (!clean) return '';
  const totalLetters = clean.replace(/[^a-zA-Z0-9]/g, '').length;
  if (totalLetters <= 1) {
    return `${totalLetters} letter (short word)`;
  }
  const words = clean.split(/\s+/).filter(Boolean);
  const masked = words
    .map((part) => {
      if (part.length <= 1) return '_';
      const first = part[0].toUpperCase();
      const rest = part
        .slice(1)
        .split('')
        .map((ch) => (/[a-zA-Z0-9]/.test(ch) ? '_' : ch))
        .join(' ');
      return `${first} ${rest}`;
    })
    .join('   ');
  return `${masked} (${totalLetters} ${totalLetters === 1 ? 'letter' : 'letters'})`;
}

/**
 * Generates 4 multiple choice options with the target word + 3 distractors.
 * @param {Object} targetWord
 * @param {Array<Object>} [batchWords=[]]
 * @param {'meaning_bn' | 'word'} [key='meaning_bn']
 * @param {Object} [options={}]
 * @returns {Array<{ id: string, text: string, isCorrect: boolean, word: Object }>}
 */
export function generateFourOptions(targetWord, batchWords = [], key = 'meaning_bn', options = {}) {
  const distractors = getDistractors(targetWord, batchWords, options);
  const pool = [targetWord, ...distractors];
  const shuffled = shuffleArray(pool);

  return shuffled.map((w) => ({
    id: w.id,
    text: formatOptionLabel(w[key], key),
    isCorrect: w.id === targetWord.id,
    word: {
      ...w,
      word: formatOptionLabel(w.word, 'word'),
    },
  }));
}

// Common known 1-syllable exceptions that trip naive vowel-group heuristics
const KNOWN_ONE_SYLLABLE = new Set([
  'axe', 'ache', 'age', 'arm', 'ate', 'babe', 'bake', 'bare', 'base', 'bathe', 'beak', 'beam', 'bear', 'beat',
  'bird', 'bite', 'blame', 'blue', 'board', 'boat', 'bone', 'book', 'both', 'brave', 'bread', 'break', 'breeze',
  'bride', 'bridge', 'bright', 'bring', 'broad', 'broke', 'brook', 'brown', 'build', 'burn', 'cage', 'cake',
  'calm', 'came', 'cane', 'cape', 'care', 'case', 'cause', 'cave', 'chair', 'chalk', 'chance', 'change', 'charge',
  'chase', 'cheap', 'check', 'cheek', 'cheese', 'chest', 'chief', 'child', 'choice', 'choose', 'chore', 'chose',
  'church', 'clean', 'clear', 'climb', 'clock', 'close', 'cloth', 'clothes', 'cloud', 'clue', 'coach', 'coal',
  'coast', 'coat', 'code', 'coin', 'cold', 'come', 'cook', 'cool', 'cope', 'core', 'corn', 'cost', 'couch',
  'could', 'count', 'course', 'court', 'cow', 'cream', 'creek', 'crime', 'crowd', 'crow', 'cube', 'cure', 'cute',
  'dance', 'dare', 'date', 'dawn', 'dead', 'deaf', 'deal', 'dear', 'death', 'deep', 'deer', 'desk', 'dime', 'dine',
  'dive', 'done', 'door', 'dose', 'doubt', 'down', 'doze', 'draw', 'dream', 'dress', 'drive', 'drop', 'duck',
  'duke', 'dune', 'earth', 'ease', 'east', 'eat', 'edge', 'eight', 'else', 'eyes', 'face', 'fade', 'fail', 'fair',
  'fake', 'fall', 'false', 'fame', 'fare', 'farm', 'fast', 'fate', 'fear', 'feast', 'feat', 'feed', 'feel', 'feet',
  'field', 'fierce', 'file', 'fine', 'fire', 'five', 'flame', 'floor', 'flow', 'foam', 'fold', 'food', 'fool',
  'foot', 'force', 'fork', 'form', 'foul', 'four', 'frame', 'free', 'freeze', 'fresh', 'friend', 'fright', 'from',
  'fruit', 'fuel', 'fume', 'fuse', 'gain', 'game', 'gate', 'gave', 'gaze', 'gear', 'geese', 'gene', 'germ', 'give',
  'glad', 'glare', 'glass', 'glide', 'glove', 'glow', 'glue', 'goal', 'goat', 'gold', 'gone', 'good', 'goose',
  'grace', 'grade', 'grain', 'grape', 'grass', 'grave', 'gray', 'graze', 'great', 'greed', 'green', 'greet',
  'grey', 'grief', 'ground', 'group', 'grow', 'guard', 'guess', 'guest', 'guide', 'guilt', 'hair', 'hale', 'half',
  'hall', 'hare', 'harm', 'hate', 'have', 'head', 'heal', 'heap', 'hear', 'heart', 'heat', 'heel', 'height',
  'herb', 'here', 'hide', 'high', 'hike', 'hire', 'hive', 'hold', 'hole', 'home', 'hood', 'hook', 'hope', 'horn',
  'horse', 'hose', 'hour', 'house', 'huge', 'hurt', 'hymn', 'ice', 'isle', 'jade', 'jail', 'jeep', 'join', 'joke',
  'joy', 'judge', 'juice', 'june', 'keep', 'key', 'kind', 'kite', 'knee', 'knew', 'knife', 'knock', 'knot', 'know',
  'lace', 'lake', 'lame', 'lane', 'large', 'late', 'laugh', 'lawn', 'lead', 'leaf', 'league', 'leak', 'lean',
  'leap', 'learn', 'lease', 'least', 'leave', 'ledge', 'life', 'light', 'like', 'lime', 'line', 'load', 'loaf',
  'loan', 'lobe', 'lock', 'lodge', 'lone', 'look', 'loop', 'loose', 'lose', 'loud', 'lounge', 'love', 'lure',
  'made', 'mail', 'main', 'make', 'male', 'mane', 'mare', 'mate', 'maze', 'meal', 'mean', 'meat', 'meet', 'mere',
  'mice', 'might', 'mile', 'mime', 'mind', 'mine', 'mint', 'mode', 'mole', 'mood', 'moon', 'more', 'most', 'moth',
  'mouse', 'mouth', 'move', 'much', 'mule', 'mute', 'nail', 'name', 'near', 'neat', 'need', 'nerve', 'nice',
  'niece', 'night', 'nine', 'node', 'noise', 'none', 'noon', 'norm', 'nose', 'note', 'noun', 'nude', 'nurse',
  'oath', 'once', 'one', 'ooze', 'ouch', 'ought', 'ours', 'pace', 'pack', 'page', 'paid', 'pail', 'pain', 'pair',
  'pale', 'palm', 'pane', 'park', 'part', 'pass', 'past', 'path', 'pause', 'pave', 'peace', 'peach', 'peak',
  'pear', 'peel', 'peer', 'phase', 'phone', 'phrase', 'piece', 'pier', 'pierce', 'pile', 'pine', 'pipe', 'place',
  'plain', 'plan', 'plane', 'plate', 'play', 'plea', 'please', 'pledge', 'plunge', 'plus', 'poem', 'point', 'poke',
  'pole', 'poll', 'pond', 'pool', 'poor', 'pope', 'pork', 'pose', 'post', 'pouch', 'pound', 'pour', 'praise',
  'pray', 'price', 'pride', 'prime', 'prince', 'print', 'prize', 'probe', 'prone', 'proof', 'prose', 'proud',
  'prove', 'prune', 'pulse', 'pure', 'purse', 'queen', 'quick', 'quite', 'quote', 'race', 'rage', 'raid', 'rail',
  'rain', 'raise', 'rake', 'range', 'rare', 'rate', 'rave', 'reach', 'read', 'real', 'rear', 'reign', 'rest',
  'rice', 'rich', 'ride', 'ridge', 'right', 'ring', 'rinse', 'ripe', 'rise', 'road', 'roam', 'roar', 'roast',
  'robe', 'role', 'roof', 'room', 'root', 'rope', 'rose', 'rough', 'round', 'route', 'rude', 'rule', 'sage',
  'said', 'sail', 'saint', 'sake', 'sale', 'same', 'sane', 'save', 'scale', 'scare', 'scene', 'scent', 'school',
  'scope', 'score', 'scorn', 'scrape', 'screen', 'screw', 'scribe', 'sea', 'seal', 'seam', 'search', 'seat',
  'seed', 'seek', 'seem', 'seen', 'seize', 'sense', 'serve', 'shade', 'shake', 'shame', 'shape', 'share', 'sharp',
  'shave', 'sheep', 'sheer', 'sheet', 'shelf', 'shield', 'shine', 'shoe', 'shook', 'shoot', 'shore', 'short',
  'shout', 'shove', 'show', 'shrine', 'shrug', 'side', 'siege', 'sigh', 'sight', 'sign', 'since', 'site', 'size',
  'skate', 'skill', 'sky', 'slave', 'sleep', 'sleet', 'sleeve', 'slice', 'slide', 'slope', 'smile', 'smoke',
  'smooth', 'snake', 'sneeze', 'snow', 'soak', 'soap', 'soar', 'sole', 'solve', 'some', 'song', 'soon', 'sore',
  'soul', 'sound', 'soup', 'sour', 'source', 'south', 'space', 'spade', 'spare', 'speak', 'speech', 'speed',
  'sphere', 'spice', 'spike', 'spine', 'spite', 'spoon', 'sport', 'spray', 'spread', 'spring', 'square', 'squeeze',
  'stage', 'stain', 'stair', 'stake', 'stale', 'starve', 'state', 'steak', 'steal', 'steam', 'steel', 'steep',
  'steer', 'stone', 'store', 'storm', 'stove', 'strain', 'strange', 'straw', 'stream', 'street', 'stretch',
  'stride', 'strike', 'stripe', 'strive', 'stroke', 'style', 'such', 'suede', 'suit', 'suite', 'sure', 'surge',
  'swamp', 'swear', 'sweat', 'sweep', 'sweet', 'swell', 'swift', 'sword', 'tail', 'take', 'tale', 'talk', 'tame',
  'tape', 'taste', 'teach', 'team', 'tear', 'tease', 'teeth', 'tense', 'term', 'theme', 'there', 'these', 'thick',
  'thief', 'thigh', 'thing', 'think', 'third', 'thorn', 'those', 'though', 'thought', 'thread', 'threat', 'three',
  'throat', 'throne', 'through', 'throw', 'thumb', 'tide', 'tie', 'tight', 'tile', 'time', 'tire', 'toad', 'toast',
  'tone', 'tongue', 'tool', 'tooth', 'tore', 'touch', 'tough', 'tour', 'town', 'trace', 'track', 'trade', 'trail',
  'train', 'trait', 'treat', 'tree', 'tribe', 'true', 'trust', 'truth', 'tube', 'tune', 'twice', 'type', 'urge',
  'use', 'vague', 'vain', 'vale', 'valve', 'vase', 'vast', 'vault', 'veal', 'veer', 'veil', 'vein', 'verb',
  'verse', 'view', 'vine', 'voice', 'void', 'vote', 'vow', 'wade', 'wage', 'waist', 'wait', 'wake', 'walk', 'wall',
  'wand', 'wane', 'ware', 'warm', 'warn', 'wash', 'waste', 'watch', 'wave', 'weak', 'wealth', 'wear', 'weave',
  'wedge', 'weed', 'week', 'weigh', 'weight', 'whale', 'wheat', 'wheel', 'when', 'where', 'which', 'while', 'whine',
  'white', 'whole', 'whose', 'wide', 'wife', 'wild', 'wind', 'wine', 'wing', 'wipe', 'wire', 'wise', 'wish',
  'with', 'woke', 'wolf', 'wood', 'wool', 'word', 'wore', 'work', 'world', 'worm', 'worn', 'worse', 'worst',
  'worth', 'would', 'wound', 'wrap', 'wreck', 'write', 'wrong', 'wrote', 'yard', 'yarn', 'year', 'yearn', 'yield',
  'young', 'youth', 'zone',
]);

/**
 * Estimates true spoken English syllable count for a single word.
 */
export function estimateRealSyllableCount(rawWord = '') {
  const clean = String(rawWord || '').trim().toLowerCase();
  if (!clean || clean.includes(' ') || clean.includes('-')) {
    return clean.split(/[\s-]+/).filter(Boolean).length;
  }
  const letters = clean.replace(/[^a-z]/g, '');
  if (!letters) return 0;
  if (KNOWN_ONE_SYLLABLE.has(letters)) return 1;
  if (letters.length <= 3) return 1;

  // Strip silent trailing suffixes before counting vowel groups
  let word = letters;
  // Handle silent -ed (adds syllable only after t/d)
  if (word.endsWith('ed') && word.length > 4 && !/(t|d)ed$/.test(word)) {
    word = word.slice(0, -2);
  } else if (word.endsWith('es') && word.length > 4 && !/(s|x|z|ch|sh|g|c)es$/.test(word)) {
    word = word.slice(0, -2);
  } else if (word.endsWith('e') && !word.endsWith('le') && word.length > 3) {
    word = word.slice(0, -1);
  } else if (word.endsWith('le') && word.length > 3 && /[aeiouy]/.test(word[word.length - 3])) {
    // e.g. "ale", "pale", "sole", "mile", "role", "tale", "whale" -> silent e!
    word = word.slice(0, -1);
  }

  const vowelGroups = word.match(/[aeiouy]+/g) || [];
  return Math.max(1, vowelGroups.length);
}

/**
 * Detects fake silent-e splits stored in vocab metadata (e.g. ["la","ke"], ["ro","se"], ["hor","se"]).
 */
function hasFakeSilentESplit(chunks = [], rawWord = '') {
  if (!Array.isArray(chunks) || chunks.length < 2) return false;
  if (chunks.some((c) => !/[aeiouy]/i.test(c))) return true;
  // Reject 2-chunk splits where trailing chunk is bare consonant + silent e on short words
  // (e.g. ["la","ke"], ["ro","se"], ["hor","se"]) while preserving real 2+ syllable words like ["de","ci","de"]
  const last = String(chunks[chunks.length - 1] || '').trim().toLowerCase();
  if (chunks.length === 2 && /^[bcdfghjkmnpqrstvwxz]e$/.test(last) && estimateRealSyllableCount(rawWord) < 2) {
    return true;
  }
  return false;
}

/**
 * Returns true ONLY if the word has genuine >= 2 spoken syllables AND valid multi-syllable metadata.
 */
export function isTrueMultiSyllableWord(wordObj) {
  const raw = String(wordObj?.word || '').trim();
  if (!raw || raw.includes(' ')) return false;
  const meta = wordObj?.syllables;
  if (!Array.isArray(meta) || meta.length < 2) return false;
  const cleaned = meta.map((s) => String(s || '').trim()).filter(Boolean);
  if (cleaned.length < 2) return false;
  if (estimateRealSyllableCount(raw) < 2) return false;
  if (hasFakeSilentESplit(cleaned, raw)) return false;
  return true;
}

/**
 * Shared UI helper for displaying syllable dots (`Flow • er`).
 * Single-syllable words (or invalid metadata) NEVER display fake `•` dots anywhere in the app.
 */
export function getDisplaySyllables(wordObj) {
  if (!isTrueMultiSyllableWord(wordObj)) return '';
  return wordObj.syllables.map((s) => String(s || '').trim()).filter(Boolean).join(' • ');
}

/**
 * Prepares tiles for SyllableBuilderGame:
 * - True multi-syllable words (>= 2 real syllables): mode = 'syllable' with real syllable chunks.
 * - Single-syllable words (or words with fake silent-e metadata): mode = 'spelling' with individual letter tiles.
 * Never produces fake phonetic slices like "la-ke", "ro-se", "a-rm", "Ea-rth", "Wi-nd", or "Gr-ass".
 * @param {Object} word
 * @returns {{ mode: 'syllable' | 'spelling', correctOrder: string, chunks: string[], scrambled: Array<{ id: string, text: string, order: number }> }}
 */
export function getSyllableTiles(word) {
  const text = String(word?.word || '').trim();
  const useSyllables = isTrueMultiSyllableWord(word);
  let mode = 'spelling';
  let chunks = [];

  if (useSyllables) {
    mode = 'syllable';
    chunks = word.syllables.map((s) => s.trim()).filter(Boolean);
  } else {
    mode = 'spelling';
    // Individual letters preserving non-space characters cleanly (e.g. "Lake" -> ["l","a","k","e"])
    const letters = text.replace(/[^a-zA-Z0-9]/g, '').toLowerCase().split('');
    chunks = letters.length > 0 ? letters : [text];
  }

  const tiles = chunks.map((chunk, idx) => ({
    id: `${chunk}_${idx}`,
    text: chunk,
    order: idx,
  }));

  let scrambled = shuffleArray(tiles);
  if (chunks.length === 2 && scrambled[0].order === 0) {
    scrambled = [tiles[1], tiles[0]];
  } else if (chunks.length > 2) {
    const isIdentical = scrambled.every((t, i) => t.order === i);
    if (isIdentical) {
      scrambled = [...scrambled.slice(1), scrambled[0]];
    }
  }

  return {
    mode,
    correctOrder: chunks.join(''),
    chunks,
    scrambled,
  };
}
