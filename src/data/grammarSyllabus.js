/**
 * grammarSyllabus.js — Progressive Zero-to-Hero Micro-Grammar Syllabus (A0 -> C1)
 * Designed for Bengali learners in warm, everyday Class-2-friendly language
 * with zero intimidating academic jargon.
 */

export const GRAMMAR_SYLLABUS = {
  A0: {
    level: 'A0',
    title_en: 'Absolute Zero: Building First Sentences',
    title_bn: 'একদম শুরু — সহজ ইংরেজি বাক্য গড়া',
    summary_bn:
      'একদম গোড়া থেকে ' +
      '"একটি", "এবং", "আমি/আমরা", "আছে/হয়", "এখানে/ওখানে", "ভেতরে/ওপরে", "পারি" — ' +
      'এই ছোট ছোট নিয়ম দিয়ে দৈনন্দিন কথা বলার ভিত তৈরি।',
    topics: [
      { id: 'a0_articles', title_en: 'a / an / the', title_bn: 'একটি বা নির্দিষ্ট কিছু বোঝাতে a / an / the' },
      { id: 'a0_and', title_en: 'and', title_bn: 'দুটি শব্দ বা কথা জোড়া দিতে and' },
      { id: 'a0_pronouns', title_en: 'I / you / we / he / she / it / they', title_bn: 'আমি, তুমি, আমরা ও সে বলা' },
      { id: 'a0_be', title_en: 'am / is / are', title_bn: 'কে কেমন বা কোথায় আছে বোঝাতে am / is / are' },
      { id: 'a0_deictics', title_en: 'this / that / here / there', title_bn: 'কাছের ও দূরের জিনিস দেখানো (এই / ওই / এখানে / ওখানে)' },
      { id: 'a0_prepositions', title_en: 'in / on / at / near / with / by', title_bn: 'জায়গা ও সাথে থাকা বোঝানো (ভেতরে / ওপরে / কাছে / সাথে)' },
      { id: 'a0_have', title_en: 'have / has', title_bn: 'নিজের কাছে কোনো কিছু আছে বোঝাতে have / has' },
      { id: 'a0_plural', title_en: 'Plural -s (and plural words)', title_bn: 'একের বেশি বোঝাতে শব্দের শেষে -s বা বহুবচন' },
      { id: 'a0_can', title_en: 'can', title_bn: 'কোনো কাজ করতে পারি বোঝাতে can' },
      { id: 'a0_sv', title_en: 'Basic Subject + Verb', title_bn: 'কে কী কাজ করে (যেমন: আমি দেখি / পাখি ওড়ে)' },
    ],
  },
  A1: {
    level: 'A1',
    title_en: 'Everyday Habits & Ongoing Actions',
    title_bn: 'দৈনন্দিন অভ্যাস ও চলমান কাজ',
    summary_bn: 'প্রতিদিনের কাজ, এখন যা ঘটছে, প্রশ্ন করা, নিজের জিনিস বোঝানো এবং কতবার ঘটে তা বলা।',
    topics: [
      { id: 'a1_present_simple', title_en: 'Present Simple', title_bn: 'প্রতিদিনের নিয়মিত কাজ বলা' },
      { id: 'a1_present_cont', title_en: 'Present Continuous (-ing)', title_bn: 'এই মুহূর্তে যা চলছে (-ing)' },
      { id: 'a1_can_cant', title_en: "can / can't", title_bn: 'পারি এবং পারি না বলা' },
      { id: 'a1_do_does_q', title_en: 'do / does questions', title_bn: 'তুমি কি / সে কি দিয়ে সহজ প্রশ্ন' },
      { id: 'a1_possessives', title_en: "Possessives ('s / my / your)", title_bn: 'কার জিনিস তা বোঝানো' },
      { id: 'a1_frequency', title_en: 'Basic frequency adverbs', title_bn: 'সবসময় / প্রায়ই / মাঝে মাঝে / কখনো না' },
    ],
  },
  A2: {
    level: 'A2',
    title_en: 'Past Stories, Plans & Comparisons',
    title_bn: 'অতীতের গল্প, পরিকল্পনা ও তুলনা',
    summary_bn: 'গতকাল কী হয়েছে, সামনে কী করব, দুটির মধ্যে তুলনা এবং কারণ ও উচিত-অনুচিত বলা।',
    topics: [
      { id: 'a2_past_simple', title_en: 'Past Simple', title_bn: 'আগে বা গতকাল যা হয়ে গেছে' },
      { id: 'a2_future', title_en: 'will / going to', title_bn: 'ভবিষ্যতে কী করব তা জানানো' },
      { id: 'a2_comparatives', title_en: 'Comparatives & Superlatives', title_bn: 'বেশি বড় / সবচেয়ে ভালো তুলনা' },
      { id: 'a2_connectors', title_en: 'because / so / but', title_bn: 'কারণ, ফলাফল ও ভিন্ন মত জোড়া দেওয়া' },
      { id: 'a2_modals', title_en: 'must / should', title_bn: 'অবশ্যই করতে হবে ও করা উচিত বলা' },
    ],
  },
  B1: {
    level: 'B1',
    title_en: 'Experience, Conditions & Connected Clauses',
    title_bn: 'অভিজ্ঞতা, শর্ত ও লম্বা বাক্য জোড়া',
    summary_bn: 'এইমাত্র শেষ হওয়া কাজ, যদি এমন হয় তবে কী হবে, কর্মবাচ্য ও সম্পর্কযুক্ত বাক্য।',
    topics: [
      { id: 'b1_present_perf', title_en: 'Present Perfect', title_bn: 'কোনো কাজ সবে শেষ হয়েছে বা অভিজ্ঞতা আছে' },
      { id: 'b1_conditionals', title_en: '1st & 2nd Conditionals', title_bn: 'যদি এমন হয় বা হতো — শর্তের বাক্য' },
      { id: 'b1_passive', title_en: 'Basic Passive Voice', title_bn: 'কাজটি কার দ্বারা হয়েছে তা বলা' },
      { id: 'b1_relatives', title_en: 'Relative clauses (who / which / that)', title_bn: 'যিনি / যেটি দিয়ে দুটি বাক্য এক করা' },
    ],
  },
  B2: {
    level: 'B2',
    title_en: 'Reported Ideas, Deductions & Nuance',
    title_bn: 'অন্যের কথা বলা, অনুমান ও পরিশীলিত সংযোগ',
    summary_bn: 'অন্য কেউ কী বলেছে তা নিজের ভাষায় বলা, যুক্তি দিয়ে অনুমান করা ও সুন্দর সংযোজক শব্দ।',
    topics: [
      { id: 'b2_reported', title_en: 'Reported Speech', title_bn: 'অন্যের বলা কথা নিজের মতো জানানো' },
      { id: 'b2_deduction', title_en: 'Modal Deductions', title_bn: 'নিশ্চয়ই / হয়তো এমন হতে পারে বলা' },
      { id: 'b2_phrasals', title_en: 'Phrasal Verbs', title_bn: 'দুটো শব্দ মিলে নতুন অর্থের ক্রিয়া' },
      { id: 'b2_third_cond', title_en: '3rd Conditional', title_bn: 'অতীতে অন্যরকম হলে কী হতো' },
      { id: 'b2_connectors', title_en: 'Nuanced connectors', title_bn: 'যদিও / তবে / সেই কারণে দিয়ে গোছানো লেখা' },
    ],
  },
  C1: {
    level: 'C1',
    title_en: 'Fluent Nuance, Emphasis & Precision',
    title_bn: 'স্বাভাবিক সাবলীলতা, জোর দেওয়া ও নিখুঁত প্রকাশ',
    summary_bn: 'মিশ্র শর্ত, জোর দিয়ে বলার বিশেষ ভঙ্গি এবং প্রাকৃতিক কথোপকথনের সূক্ষ্মতা।',
    topics: [
      { id: 'c1_mixed_cond', title_en: 'Mixed Conditionals', title_bn: 'অতীত ও বর্তমানের মিলিত শর্ত' },
      { id: 'c1_inversion', title_en: 'Inversion', title_bn: 'বিশেষ জোর দিতে শব্দের জায়গা বদলানো' },
      { id: 'c1_cleft', title_en: 'Cleft Sentences', title_bn: 'নির্দিষ্ট কথাকে আলাদা করে তুলে ধরা' },
      { id: 'c1_cohesion', title_en: 'Advanced cohesion & spoken nuance', title_bn: 'সহজ ও প্রাণবন্তভাবে পুরো বক্তব্য সাজানো' },
    ],
  },
};

export function getGrammarSyllabusByLevel(level = 'A0') {
  return GRAMMAR_SYLLABUS[level] || GRAMMAR_SYLLABUS.A0;
}

export default GRAMMAR_SYLLABUS;
