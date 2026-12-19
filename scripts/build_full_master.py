"""
build_full_master.py — VocabFlow Master Dataset & Curriculum Builder
===================================================================
1. Loads existing 2,599 words from pdf_words.json.
2. Repairs all truncated/incomplete Bengali examples.
3. Re-classifies CEFR levels by true frequency and difficulty.
4. Updates pdf_words.json with clean data.
5. Curates exactly 1,401 new, high-frequency spoken English words.
6. Merges into exactly 4,000 unique words in vocab_master.json.
7. Builds 200 structured thematic curriculum units in curriculum.json.
"""

import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from vocab_helpers import syllabify, clean_bengali, repair_bengali_sentence, classify_cefr

from batch1_a0_a1 import RAW_BATCH_1
from batch2_foundations import BATCH_2
from batch3_daily_life import BATCH_3
from batch4_verbs_adjectives import BATCH_4
from batch5_intermediate import BATCH_5
from batch6_comprehensive import BATCH_6
from batch7_conversational import BATCH_7
from batch8_essential_descriptors import BATCH_8
from batch9_academic_work import BATCH_9
from batch10_advanced_cefr import BATCH_10
from batch11_core_expansion import BATCH_11
from batch12_finishing_expansion import BATCH_12
from batch13_final_polish import BATCH_13
from batch14_master_completion import BATCH_14
from batch15_final_reach import BATCH_15
from batch16_ultimate_finish import BATCH_16
from batch17_climax_words import BATCH_17
from batch18_final_140 import BATCH_18
from batch19_final_touch import BATCH_19
from batch20_final_38 import BATCH_20

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(PROJECT_DIR, "src", "data")
PDF_WORDS_PATH = os.path.join(DATA_DIR, "pdf_words.json")
MASTER_WORDS_PATH = os.path.join(DATA_DIR, "vocab_master.json")
CURRICULUM_PATH = os.path.join(DATA_DIR, "curriculum.json")

# Category translations for curriculum units
CATEGORY_BN = {
    "Grammar & Pronouns": "সর্বনাম ও ব্যাকরণ",
    "Pronouns & Grammar": "সর্বনাম ও ব্যাকরণ",
    "Greetings & Basics": "অভিবাদন ও প্রাথমিক কথাবার্তা",
    "Numbers & Time": "সংখ্যা ও সময়",
    "Days & Calendar": "দিন ও ক্যালেন্ডার",
    "Colors & Shapes": "রং ও জ্যামিতিক রূপ",
    "Family & People": "পরিবার ও সমাজ",
    "Body & Health": "শরীর ও স্বাস্থ্য",
    "Food & Drinks": "খাবার ও পানীয়",
    "Daily Verbs": "নিত্যদিনের ক্রিয়াপদ",
    "Core Adjectives": "দরকারি বিশেষণ",
    "House & Living": "বাড়ি ও গৃহস্থালি",
    "Food & Kitchen": "রান্নাঘর ও মশলা",
    "Animals & Nature": "প্রাণী ও প্রকৃতি",
    "Travel & Places": "ভ্রমণ ও দর্শনীয় স্থান",
    "Daily Actions": "দৈনন্দিন কর্মতৎপরতা",
    "Descriptive Adjectives": "বর্ণনামূলক বিশেষণ",
    "Prepositions & Directions": "দিকনির্দেশনা ও অবস্থান",
    "Questions & Adverbs": "প্রশ্নবোধক শব্দ ও ক্রিয়াবিশেষণ",
    "Jobs & Professions": "পেশা ও জীবিকা",
    "Education & Study": "শিক্ষা ও পড়াশোনা",
    "Health & Wellness": "চিকিৎসা ও স্বাস্থ্যবিধি",
    "Technology & Media": "তথ্যপ্রযুক্তি ও যোগাযোগ",
    "Money & Shopping": "কেনাকাটা ও লেনদেন",
    "Feelings & Mind": "অনুভূতি ও মনন",
    "Communication & Language": "যোগাযোগ ও কথপোকথন",
    "Society & Culture": "সমাজ ও সংস্কৃতি",
    "Travel & Adventure": "ভ্রমণ ও অভিযান",
    "Sports & Hobbies": "খেলাধুলা ও শখ",
    "Work & Career": "কর্মজীবন ও লক্ষ্য",
    "Critical Discourse": "যুক্তিতর্ক ও বিশ্লেষণ",
    "Conversational Phrases": "কথ্য অভিব্যক্তি",
    "Phrasal Verbs": "ফ্রেজাল ভার্ব",
    "Dining Out": "রেস্তোরাঁ ও আহার",
    "Travel Logistics": "যাতায়াত ও পরিবহন",
    "Tools & Materials": "যন্ত্রপাতি ও উপকরণ",
    "Textures & States": "উপাদানের গঠন ও অবস্থা",
    "Mind & Personality": "ব্যক্তিত্ব ও মনোভাব",
    "Time & Frequency": "সময় ও পৌনঃপুনিকতা",
    "Environment & Objects": "পারিপার্শ্বিক পরিবেশ",
    "Civics & Governance": "নাগরিক অধিকার ও শাসনব্যবস্থা",
    "Environment & Ecology": "পরিবেশ ও বাস্তুসংস্থান",
    "Economy & Industry": "অর্থনীতি ও শিল্পবাণিজ্য",
    "Science & Discovery": "বিজ্ঞান ও আবিষ্কার",
    "Media & Arts": "গণমাধ্যম ও চারুকলা",
    "Academic Discourse": "উচ্চতর শিক্ষায়তনিক ভাষা",
    "Personality & Traits": "চারিত্রিক গুণাবলী",
    "Abstract Concepts": "বিমূর্ত ভাবনা ও দর্শন",
    "Technology & Systems": "উন্নত প্রযুক্তি ও সিস্টেম",
    "Home Living": "গৃহস্থালি জীবনযাত্রা",
    "Vegetables & Fruits": "শাকসবজি ও ফলমূল",
    "Anatomy & Health": "অঙ্গপ্রত্যঙ্গ ও স্বাস্থ্য",
    "School & Tools": "বিদ্যালয় ও লেখাপড়া",
    "Nature & Landscapes": "প্রাকৃতিক দৃশ্যপট",
    "Everyday Actions": "ব্যবহারিক কাজ",
    "Urban Transit": "নগর পরিবহন ও সড়ক",
    "Social Courtesy": "সামাজিক শিষ্টাচার",
    "Adverbs & Nuance": "সূক্ষ্ম ক্রিয়াবিশেষণ",
    "Units & Measures": "পরিমাপ ও একক",
    "Sky & Wonders": "মহাকাশ ও প্রাকৃতিক বিস্ময়",
    "Virtues & Values": "নৈতিক মূল্যবোধ ও সততা",
    "Fauna & Wildlife": "পশুপাখি ও বন্যপ্রাণী",
    "Tools & Hardware": "কারিগরী সরঞ্জাম",
    "Culinary Arts": "রন্ধনশিল্প ও সামগ্রী",
    "Trades & Occupations": "পেশাজীবী ও কারিগর",
    "Academic Fields": "জ্ঞানবিজ্ঞান ও বিদ্যার শাখা",
    "Physical Actions": "শারীরিক ভঙ্গি ও ক্রিয়া",
    "Daily Logistics": "দৈনন্দিন ব্যবস্থাপনা",
    "Clothing & Style": "পোশাক ও পরিধান",
    "Culinary Delights": "সুস্বাদু খাবার ও মিষ্টান্ন",
    "Qualities & States": "গুণমান ও বিশেষ অবস্থা",
    "Household Actions": "গৃহস্থালির কাজকর্ম",
    "Movement & Senses": "চলাচল ও অনুভূতি",
    "Nature Features": "প্রাকৃতিক অবয়ব",
    "Cooking Actions": "রান্নার বিভিন্ন প্রণালী",
    "Sensory Gaze": "দৃষ্টিভঙ্গি ও পর্যবেক্ষণ",
    "Living Spaces": "বাসস্থান ও স্থাপত্য",
    "Conversational Polish": "সাবলীল কথনশৈলী",
    "Shapes & Forms": "আকৃতি ও জ্যামিতিক নকশা",
    "Household Utilities": "গৃহস্থালির সরঞ্জাম ও নিরাপত্তা",
    "Virtues & Demeanor": "আচরণ ও নৈতিক গুণাবলী",
    "Kitchen & Dining Actions": "রান্না ও ভোজন প্রণালী",
    "General Vocabulary": "সাধারণ ব্যবহারিক শব্দ"
}

# ── STEP A: REPAIR AND RE-CLASSIFY EXISTING WORDS ──
print("Step A: Loading and repairing 2,599 words from pdf_words.json...")
with open(PDF_WORDS_PATH, encoding="utf-8") as f:
    pdf_words = json.load(f)

repaired_pdf_words = []
for entry in pdf_words:
    word = entry["word"].strip()
    meaning_bn = clean_bengali(entry["meaning_bn"])
    example_en = entry["example_en"].strip()
    raw_example_bn = entry["example_bn"].strip()
    
    # Repair Bengali sentence
    example_bn = repair_bengali_sentence(raw_example_bn, example_en, word)
    
    # Reclassify CEFR level strictly by true English word difficulty
    level = classify_cefr(word)
    
    category = entry.get("category", "General Vocabulary")
    if not category or category == "General Vocabulary":
        category = "General Vocabulary"
        
    repaired_pdf_words.append({
        "word": word,
        "meaning_bn": meaning_bn,
        "example_en": example_en,
        "example_bn": example_bn,
        "syllables": entry.get("syllables") or syllabify(word),
        "level": level,
        "category": category,
        "source": "pdf"
    })

# Save cleaned pdf_words.json
with open(PDF_WORDS_PATH, "w", encoding="utf-8") as f:
    # Assign temporary ids for pdf_words.json
    for idx, item in enumerate(repaired_pdf_words, start=1):
        item["id"] = f"w{idx:04d}"
    json.dump(repaired_pdf_words, f, ensure_ascii=False, indent=2)

print(f"✅ Step A Complete: Saved {len(repaired_pdf_words)} repaired entries to pdf_words.json")

# Build lookup set of existing words (case-insensitive)
existing_set = set(w["word"].lower().strip() for w in repaired_pdf_words)

# ── STEP B: CURATE EXACTLY 1,401 NEW UNIQUE WORDS ──
print("Step B: Gathering new words across 20 curated candidate batches...")
candidate_batches = [
    RAW_BATCH_1, BATCH_2, BATCH_3, BATCH_4, BATCH_5,
    BATCH_6, BATCH_7, BATCH_8, BATCH_9, BATCH_10,
    BATCH_11, BATCH_12, BATCH_13, BATCH_14, BATCH_15,
    BATCH_16, BATCH_17, BATCH_18, BATCH_19, BATCH_20
]

added_words = []
seen_added = set()

for batch in candidate_batches:
    for item in batch:
        word = item[0].strip()
        w_low = word.lower()
        if w_low not in existing_set and w_low not in seen_added:
            seen_added.add(w_low)
            meaning_bn = clean_bengali(item[1])
            example_en = item[2].strip()
            example_bn = clean_bengali(item[3].strip())
            if not example_bn.endswith("।") and not example_bn.endswith("!") and not example_bn.endswith("?"):
                example_bn += "।"
                
            curated_lvl = item[4]
            # Use curated level or classify_cefr
            final_lvl = curated_lvl if curated_lvl in ["A0", "A1", "A2", "B1", "B2", "C1"] else classify_cefr(word)
            category = item[5] if len(item) > 5 else "General Vocabulary"
            
            added_words.append({
                "word": word,
                "meaning_bn": meaning_bn,
                "example_en": example_en,
                "example_bn": example_bn,
                "syllables": syllabify(word),
                "level": final_lvl,
                "category": category,
                "source": "curated"
            })
            
            if len(added_words) == 1401:
                break
    if len(added_words) == 1401:
        break

print(f"Total new unique words selected: {len(added_words)}")
assert len(added_words) == 1401, f"Expected 1401 added words, but got {len(added_words)}"

# ── STEP B2: MERGE 2,599 + 1,401 = 4,000 WORDS ──
print("Merging 2,599 PDF words + 1,401 added words = 4,000 words...")
all_master_words = []

# Merge all words
for w in repaired_pdf_words:
    all_master_words.append({
        "word": w["word"],
        "meaning_bn": w["meaning_bn"],
        "example_en": w["example_en"],
        "example_bn": w["example_bn"],
        "syllables": w["syllables"],
        "level": w["level"],
        "category": w["category"]
    })

for w in added_words:
    all_master_words.append({
        "word": w["word"],
        "meaning_bn": w["meaning_bn"],
        "example_en": w["example_en"],
        "example_bn": w["example_bn"],
        "syllables": w["syllables"],
        "level": w["level"],
        "category": w["category"]
    })

assert len(all_master_words) == 4000, f"Expected 4000 total words, got {len(all_master_words)}"

# Sort logically: A0 -> A1 -> A2 -> B1 -> B2 -> C1, then by category, then by word
LEVEL_ORDER = {"A0": 0, "A1": 1, "A2": 2, "B1": 3, "B2": 4, "C1": 5}
all_master_words.sort(key=lambda x: (LEVEL_ORDER[x["level"]], x["category"], x["word"].lower()))

# Assign sequential IDs w0001 through w4000
for idx, entry in enumerate(all_master_words, start=1):
    entry["id"] = f"w{idx:04d}"

# Save vocab_master.json
with open(MASTER_WORDS_PATH, "w", encoding="utf-8") as f:
    json.dump(all_master_words, f, ensure_ascii=False, indent=2)

print(f"✅ Saved 4,000 words to {MASTER_WORDS_PATH}")

# ── STEP B3: BUILD 200 THEMATIC CURRICULUM UNITS ──
print("Building 200 thematic curriculum units (20 words per unit)...")
curriculum_units = []
WORDS_PER_UNIT = 20

# 4000 words / 20 = exactly 200 units
for unit_idx in range(200):
    unit_num = unit_idx + 1
    start_idx = unit_idx * WORDS_PER_UNIT
    end_idx = start_idx + WORDS_PER_UNIT
    unit_words = all_master_words[start_idx:end_idx]
    
    # Primary level in this unit
    level_counts = {}
    for w in unit_words:
        lvl = w["level"]
        level_counts[lvl] = level_counts.get(lvl, 0) + 1
    primary_level = max(level_counts, key=level_counts.get)
    
    # Primary category in this unit
    cat_counts = {}
    for w in unit_words:
        cat = w["category"]
        cat_counts[cat] = cat_counts.get(cat, 0) + 1
    primary_cat = max(cat_counts, key=cat_counts.get)
    
    title_bn = CATEGORY_BN.get(primary_cat, "ব্যবহারিক শব্দভাণ্ডার")
    unit_title = f"{primary_cat} - Part {unit_num}" if cat_counts[primary_cat] < 20 else primary_cat
    
    word_ids = [w["id"] for w in unit_words]
    
    # 4 micro-batches of 5 words
    batches = [
        word_ids[0:5],
        word_ids[5:10],
        word_ids[10:15],
        word_ids[15:20]
    ]
    
    curriculum_units.append({
        "id": f"u{unit_num:03d}",
        "unitNumber": unit_num,
        "level": primary_level,
        "title": f"Unit {unit_num}: {primary_cat}",
        "title_bn": f"ইউনিট {unit_num}: {title_bn}",
        "category": primary_cat,
        "wordCount": 20,
        "wordIds": word_ids,
        "batches": batches
    })

# Save curriculum.json
with open(CURRICULUM_PATH, "w", encoding="utf-8") as f:
    json.dump(curriculum_units, f, ensure_ascii=False, indent=2)

print(f"✅ Saved 200 units to {CURRICULUM_PATH}")
print("🎉 Master generation complete!")
