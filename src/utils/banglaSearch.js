/**
 * banglaSearch.js — Unicode-safe Bengali normalization, common synonym/spelling-variant
 * expansion, and relevance ranking for VocabFlow's Explore search.
 */

const SYNONYM_GROUPS = [
  ['জিহ্বা', 'জিভ', 'জীভ'],
  ['জুতা', 'জুতো'],
  ['পানি', 'জল'],
  ['মাথা', 'মস্তক', 'শির'],
  ['চোখ', 'আঁখি', 'নয়ন'],
  ['হাত', 'বাহু', 'কর'],
  ['পা', 'চরণ', 'পদ'],
  ['বাড়ি', 'ঘর', 'বাসা', 'গৃহ'],
  ['কাপড়', 'পোশাক', 'জামা', 'বস্ত্র'],
  ['খাবার', 'খাদ্য', 'ভোজন'],
  ['গাড়ি', 'কার'],
  ['ছেলে', 'বালক', 'পুত্র'],
  ['মেয়ে', 'বালিকা', 'কন্যা'],
  ['সুন্দর', 'ভালো', 'ভাল', 'চমৎকার'],
  ['বড়', 'বিশাল', 'মস্ত'],
  ['ছোট', 'ক্ষুদ্র', 'খাটো'],
  ['কালো', 'কালা', 'কৃষ্ণ'],
  ['সাদা', 'শুভ্র'],
  ['বই', 'পুস্তক', 'গ্রন্থ'],
  ['শিক্ষক', 'মাস্টার', 'স্যার'],
  ['ছাত্র', 'শিক্ষার্থী'],
  ['বন্ধু', 'মিত্র', 'সখা'],
  ['মা', 'মাতা', 'আম্মু'],
  ['বাবা', 'পিতা', 'আব্বু'],
  ['দরজা', 'কপাট'],
  ['জানালা', 'জানলা'],
  ['বাতাস', 'বায়ু', 'হাওয়া'],
  ['আগুন', 'অগ্নি'],
  ['চাঁদ', 'চন্দ্র'],
  ['সূর্য', 'রবি'],
  ['নদী', 'গাং'],
  ['গাছ', 'বৃক্ষ', 'তরু'],
  ['ফুল', 'পুষ্প'],
  ['পাখি', 'পক্ষী'],
  ['কুকুর', 'কুত্তা'],
  ['বিড়াল', 'বেড়াল'],
  ['কাজ', 'কর্ম'],
  ['টাকা', 'অর্থ', 'পয়সা'],
  ['সময়', 'কাল'],
  ['রাত', 'রাত্রি', 'নিশি'],
  ['দিন', 'দিবস'],
];

/** Normalizes Bengali Unicode (NFC + composed/decomposed nukta variants like ড়/ড়, য়/য়, ঢ়/ঢ়). */
export function normalizeBangla(text = '') {
  return String(text || '')
    .normalize('NFC')
    .replace(/\u09DC/g, '\u09A1\u09BC') // ড় -> ড + ়
    .replace(/\u09DD/g, '\u09A2\u09BC') // ঢ় -> ঢ + ়
    .replace(/\u09DF/g, '\u09AF\u09BC') // য় -> য + ়
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

// Build bidirectional synonym lookup using normalized keys
const _synonymMap = new Map();
SYNONYM_GROUPS.forEach((group) => {
  const normalized = group.map((term) => normalizeBangla(term)).filter(Boolean);
  normalized.forEach((term) => {
    const existing = _synonymMap.get(term) || new Set();
    normalized.forEach((other) => existing.add(other));
    _synonymMap.set(term, existing);
  });
});

/** Expands a normalized Bangla query into direct term + synonym/spelling variants. */
export function expandSearchTerms(rawQuery = '') {
  const norm = normalizeBangla(rawQuery);
  if (!norm) return { direct: '', variants: [] };

  const variants = new Set([norm]);
  const mapped = _synonymMap.get(norm);
  if (mapped) {
    mapped.forEach((v) => variants.add(v));
  }
  // Light common ending toggle: -া <-> -ো (e.g. জুতা <-> জুতো, কালা <-> কালো)
  if (/[\u0980-\u09FF]{2,}\u09BE$/.test(norm)) {
    variants.add(`${norm.slice(0, -1)}\u09CB`);
  } else if (/[\u0980-\u09FF]{2,}\u09CB$/.test(norm)) {
    variants.add(`${norm.slice(0, -1)}\u09BE`);
  }

  return {
    direct: norm,
    variants: Array.from(variants),
  };
}

/**
 * Returns a positive relevance score (> 0) if word matches query (or 0 if no match).
 * Higher score ranks first so exact/primary single-word matches ("Shoes" for "জুতা")
 * always appear above multi-word compounds ("Running shoes").
 */
export function scoreWordMatch(wordObj, directQuery, variants = []) {
  if (!directQuery) return 1;
  const wordNorm = String(wordObj?.word || '').trim().toLowerCase();
  const isSingleWord = !wordNorm.includes(' ');
  const categoryNorm = String(wordObj?.category || '').trim().toLowerCase();
  const meaningNorm = normalizeBangla(wordObj?.meaning_bn || '');
  const meaningTokens = meaningNorm
    .split(/[/,|;()]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  // English direct matches
  if (wordNorm === directQuery) return 120;
  if (wordNorm.startsWith(directQuery)) return isSingleWord ? 95 : 80;
  if (wordNorm.includes(directQuery)) return isSingleWord ? 60 : 45;

  // Bengali exact & synonym/variant token matches
  if (meaningTokens.includes(directQuery)) return isSingleWord ? 110 : 70;
  for (const v of variants) {
    if (v === directQuery) continue;
    if (meaningTokens.includes(v)) return isSingleWord ? 95 : 60;
  }

  // Bengali substring matches (ranking single-word primary entries above compounds)
  if (meaningNorm.includes(directQuery)) return isSingleWord ? 75 : 40;
  for (const v of variants) {
    if (v === directQuery) continue;
    if (meaningNorm.includes(v)) return isSingleWord ? 65 : 30;
  }

  // Category fallback
  if (categoryNorm.includes(directQuery)) return 25;

  return 0;
}
