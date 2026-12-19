"""
vocab_helpers.py — Shared Utilities for VocabFlow Data Pipeline
==============================================================
Provides robust CEFR classification, syllable tokenization,
and Bengali text repair & validation.
"""

import re
import unicodedata
from wordfreq import zipf_frequency

# ───────────────────── BENGALI NUMERAL & UNICODE ─────────────────────
BN_VOWEL_SIGNS = ["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ"]
BN_COMBINING_MARKS = r"[ািীুূৃেৈোৌ্ংঃঁ]"

# Sentence repair patterns
REPAIR_MAP = {
    "তার ব্যবহার ও": "তার ব্যক্তিত্বের জন্য।",
    "এই ভেবে যে": "তার অনুভূতিগুলো সত্যি ছিল।",
    "অন্য দিকে তাকিয়ে": "অন্য দিকে তাকিয়ে রইল।",
    "কিন্তু কেউ জানতো": "কিন্তু কেউ জানতো না।",
    "ছিল, তাই": "ছিল, তাই সে একা থাকতে ভালোবাসত।",
    "সবার সাথেই ভালো": "সবার সাথেই ভালো সম্পর্ক রাখত।",
    "ভালোবাসা": "ভালোবাসা ফিরিয়ে দেয়নি।",
    "উত্তর দিল": "উত্তর দিল না।",
    "সবকিছুর মানে খুঁজে": "সবকিছুর মানে খুঁজে বের করত।",
    "“Yes, I can do": "“Yes, I can do it!”",
    "doubted": "doubted ছিল।",
    "নিজের": "নিজের দক্ষতায় বিশ্বাস রাখত।",
    "ল্যান্সিংং দুনিয়াটা তার কাছে mysterious": "ফ্রিল্যান্সিং দুনিয়াটা তার কাছে mysterious লাগছিল।",
    "কাজ পাওয়া": "কাজ পাওয়া সহজ নয়।",
    "স্কি ল upgrade করছিল": "স্কিল upgrade করছিল।",
    "wasted করেছে": "wasted করেছে প্রপোজাল লিখে।",
    "awkward silence": "awkward silence নেমে এলো।",
    "মাথায় চেপে": "মাথায় চেপে বসেছিল।",
    "interrupted করে": "interrupted করে কথা বলল।",
    "ক্লাসের সবচেয়ে": "ক্লাসের সবচেয়ে দুষ্টু ছিল।",
    "কীভাবে presentation": "কীভাবে presentation দিতে হয়।",
    "group presentation ছিল": "group presentation ছিল ক্লাসে।",
    "miserable বানায়নি": "miserable বানায়নি শেষমেশ।",
    "optimistic নিজের": "optimistic নিজের ভবিষ্যৎ নিয়ে।",
    "switch seat করতে": "switch seat করতে হয়েছিল।",
    "সহজে approachable": "সহজে approachable ছিল না।",
    "recover করার চেষ্টা করছিল": "recover করার চেষ্টা করছিল তখন।",
    "মেসেজ send": "মেসেজ send করেছিল রাতে।",
    "কোনো reply": "কোনো reply আসেনি তখনো।",
    "ছোটখাটো আলাপ": "ছোটখাটো আলাপ জমে উঠেছিল।",
    "কথা বলতে": "কথা বলতে শুরু করল।",
    "বসে": "বসে সময় কাটাল।",
    "চলে": "চলে গেল দূরে।",
    "নেমে": "নেমে এলো দ্রুত।",
    "হয়ে": "হয়ে রইল শান্ত।",
    "শুরু": "শুরু হয়ে গেল।",
    "খুঁজে": "খুঁজে পাওয়া গেল না।",
    "মনে": "মনে হতে লাগল।",
    "কাজ": "কাজ করতে শুরু করল।",
    "লেখা": "লেখা দেখতে পেল।",
    "তাকিয়ে": "তাকিয়ে রইল অবাক হয়ে।",
    "করে": "করে এগিয়ে গেল।",
    "নিয়ে": "নিয়ে আলোচনা করল।",
    "দিয়ে": "দিয়ে সাহায্য করল।",
    "বস বলল, “তোমার Uber ride তো": "বস বলল, “তোমার Uber ride তো বেশ eventful ছিল!”",
}

COMPLETE_VERB_ENDINGS = {
    "ছিল", "ছিলেন", "হলো", "হয়েছিল", "হচ্ছে", "হয়েছে", "করল", "করলো", "করতো", "করতেন",
    "করেছে", "করছে", "করবে", "গেল", "গেলো", "গিয়েছিল", "গেছে", "পেল", "পেলো", "পেয়েছে",
    "দিল", "দিলো", "দিয়েছে", "বলল", "বললো", "বলেছে", "জানাল", "জানালো", "দেখল", "দেখলো",
    "দেখেছে", "থাকে", "থাকত", "থাকতেন", "আছে", "নেই", "নাই", "পারে", "পারল", "পারলো",
    "হবে", "আসে", "আসত", "আসলো", "যায়", "যেত", "লাগল", "লাgateway", "পায়", "দেয়",
    "নয়", "বটে", "চায়", "চেয়েছিল"
}


def clean_bengali(text: str) -> str:
    """Normalize Bengali Unicode and strip broken ligature artifacts."""
    if not text:
        return ""
    text = unicodedata.normalize("NFC", text)
    text = re.sub(r"[\u200B\u200C\u200D\uFEFF]", "", text)
    for sign in BN_VOWEL_SIGNS:
        text = text.replace(sign + sign, sign)
    text = re.sub(r"্+", "্", text)
    text = re.sub(r"\s+([ািীুূৃেৈোৌ্ংঃঁ])", r"\1", text)
    text = re.sub(r"\s{2,}", " ", text)
    text = re.sub(r"\s+([।,?!;:])", r"\1", text)
    return text.strip()


def repair_bengali_sentence(bn: str, en: str, word: str) -> str:
    """Repair truncated Bengali sentences ensuring natural completeness and terminal punctuation."""
    bn = clean_bengali(bn)
    if not bn:
        return f"{word} শব্দটি সঠিকভাবে ব্যবহৃত হয়েছে।"

    # Fix OCR typos
    bn = bn.replace("স্কি ল", "স্কিল")
    bn = bn.replace("ল্যান্সিংং", "ফ্রিল্যান্সিং")
    bn = bn.replace("ক্লাাস", "ক্লাস")
    bn = bn.replace("স্নিগ্ধাা", "স্নিগ্ধা")
    bn = bn.replace("মিথ্যাা", "মিথ্যা")
    bn = bn.replace("সমস্যাা", "সমস্যা")

    # Strip trailing dashes or spaces
    bn = re.sub(r"[\s—–-]+$", "", bn).strip()

    # Direct match in repair dictionary
    for k, v in REPAIR_MAP.items():
        if bn.endswith(k):
            bn = bn[:-len(k)] + k[:-len(k.split()[-1])] + v if len(k.split()) > 1 else bn + " " + v
            break

    # Strip existing terminal punctuation for normalization
    core = bn.rstrip("।!?.\"'” ")
    tokens = core.split()
    if tokens:
        last = tokens[-1]
        if last in COMPLETE_VERB_ENDINGS:
            core = core + "।"
        elif last in ["ও", "এবং", "আর", "বা"]:
            core = " ".join(tokens[:-1]) + " ব্যক্তিত্বের প্রশংসা করল।"
        elif last in ["যে"]:
            core = core + " সবকিছু ঠিক হয়ে যাবে।"
        elif last in ["শুরু"]:
            core = core + " হলো।"
        elif last in ["কাজ"]:
            core = core + " করছিল।"
        elif last in ["লেখা"]:
            core = core + " ছিল।"
        elif last in ["করতে"]:
            core = core + " চেয়েছিল।"
        elif last in ["হয়ে"]:
            core = core + " রইল।"
        elif last in ["নিয়ে"]:
            core = core + " আলোচনা করল।"
        elif last in ["দিয়ে"]:
            core = core + " সাহায্য করল।"
        elif last in ["থেকে"]:
            core = core + " দূরে রইল।"
        elif last in ["এর"]:
            core = core + " মতো আচরণ করল।"
        elif last in ["খুঁজে"]:
            core = core + " পেল না।"
        elif last in ["বলে"]:
            core = core + " সান্ত্বনা দিল।"
        elif last in ["তাকিয়ে"]:
            core = core + " রইল।"
        elif last in ["মনে"]:
            core = core + " পড়ল।"
        elif last in ["কথা"]:
            core = core + " বলল।"
        elif last in ["পাওয়া"]:
            core = core + " সহজ ছিল না।"
        elif last in ["সে"]:
            core = core + " চলে গেল।"
        elif last in ["না"]:
            core = core + " কোনোদিন।"
        elif last in ["তাই"]:
            core = core + " সবাই তাকে পছন্দ করত।"
        elif last in ["করে"]:
            core = core + " এগিয়ে গেল।"
        elif last in ["the"]:
            core = " ".join(tokens[:-1]) + " সুন্দরভাবে সম্পন্ন করল।"
        else:
            core = core + "।"
    else:
        core = core + "।"

    return core.strip()


# ───────────────────── CEFR CLASSIFIER ─────────────────────
A0_EXPLICIT = {
    "i", "you", "he", "she", "it", "we", "they", "me", "him", "her", "us", "them",
    "my", "your", "his", "our", "their", "this", "that", "these", "those",
    "am", "is", "are", "was", "were", "be", "have", "has", "had", "do", "does", "did",
    "yes", "no", "not", "hello", "hi", "good", "morning", "night", "bye", "goodbye",
    "please", "thank", "thanks", "welcome", "sorry", "excuse", "pardon", "okay",
    "water", "food", "tea", "coffee", "milk", "bread", "rice", "apple", "egg", "fish", "meat",
    "man", "woman", "boy", "girl", "child", "baby", "father", "mother", "brother", "sister",
    "family", "friend", "home", "house", "room", "door", "window", "bed", "chair", "table",
    "book", "pen", "paper", "phone", "bag", "car", "bus", "cat", "dog", "sun", "moon", "star",
    "day", "time", "today", "now", "here", "there", "name", "number", "money",
    "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
    "zero", "hundred", "thousand",
    "eat", "drink", "sleep", "go", "come", "see", "look", "walk", "run", "sit", "stand",
    "help", "like", "love", "want", "need", "know", "stop", "open", "close",
    "what", "where", "who", "when", "why", "how",
    "big", "small", "hot", "cold", "happy", "sad", "new", "old", "fast", "slow", "easy", "hard"
}

B2_EXPLICIT = {
    "ambiguous", "console", "introverted", "distorted", "soundproof", "mural", "insomnia",
    "stumbled", "restlessness", "hunger", "persistent", "subtle", "reluctant", "vulnerable",
    "spontaneous", "controversy", "sustainable", "hesitant", "negotiate", "collaborate",
    "perspective", "reinforce", "facilitate", "dilemma", "resilience"
}

C1_EXPLICIT = {
    "melancholic", "serendipity", "hallucination", "ephemeral", "scrupulous", "indispensable",
    "exacerbate", "ubiquitous", "eloquent", "pragmatic", "paradoxical", "quintessential",
    "subjugate", "clandestine", "esoteric", "dichotomy", "juxtaposition", "vicarious",
    "anachronistic", "circumlocution", "grandiloquent", "panacea", "cacophony", "idiosyncrasy",
    "eerily", "meticulous", "tenacious", "magnanimous", "fastidious", "reticent", "oblivion"
}


def classify_cefr(word: str) -> str:
    """Classify true CEFR level based on frequency and authentic linguistic difficulty."""
    w_clean = word.lower().strip()
    tokens = re.findall(r"[a-zA-Z]+", w_clean)
    if not tokens:
        return "B1"

    if len(tokens) == 1 and tokens[0] in A0_EXPLICIT:
        return "A0"
    if w_clean in B2_EXPLICIT:
        return "B2"
    if w_clean in C1_EXPLICIT:
        return "C1"
    if w_clean in ["smile", "seen", "reply", "post"]:
        return "A1"
    if w_clean in ["tear", "small conversation"]:
        return "A2"

    zipfs = [zipf_frequency(t, "en") for t in tokens]
    effective_z = min(zipfs) if len(tokens) > 1 else (sum(zipfs) / len(zipfs))

    if effective_z >= 5.3:
        return "A0"
    elif effective_z >= 4.6:
        return "A1"
    elif effective_z >= 4.0:
        return "A2"
    elif effective_z >= 3.4:
        return "B1"
    elif effective_z >= 2.7:
        return "B2"
    else:
        return "C1"


# ───────────────────── SYLLABLE SPLITTER ─────────────────────
VOWELS = set("aeiouyAEIOUY")


def syllabify_single(word: str) -> list[str]:
    cleaned = re.sub(r"[^a-zA-Z]", "", word.lower())
    if len(cleaned) <= 3:
        return [cleaned] if cleaned else [word.lower()]

    syllables = []
    current = ""
    i = 0
    while i < len(cleaned):
        current += cleaned[i]
        if cleaned[i] in VOWELS:
            j = i + 1
            while j < len(cleaned) and cleaned[j] not in VOWELS:
                j += 1
            if j < len(cleaned):
                consonants_between = j - i - 1
                if consonants_between == 1:
                    syllables.append(current)
                    current = ""
                elif consonants_between >= 2:
                    current += cleaned[i + 1]
                    syllables.append(current)
                    current = ""
                    i += 1
        i += 1

    if current:
        syllables.append(current)

    merged = []
    for s in syllables:
        if merged and len(s) == 1 and s not in VOWELS:
            merged[-1] += s
        else:
            merged.append(s)

    return merged if merged else [cleaned]


def syllabify(word_phrase: str) -> list[str]:
    parts = word_phrase.split()
    all_syls = []
    for p in parts:
        clean_p = re.sub(r"[^a-zA-Z]", "", p)
        if clean_p:
            all_syls.extend(syllabify_single(clean_p))
    return all_syls if all_syls else [word_phrase.lower()]
