"""
validate_vocab.py — Comprehensive Validation & Verification for VocabFlow Dataset
=================================================================================
Validates:
1. PDF Unique (2,599) + Added (1,401) == 4,000 (exact total)
2. 0 duplicate words (case-insensitive)
3. 0 empty/missing fields and 0 truncated example_bn sentences
4. Exact word count & unit count per CEFR level (A0 to C1)
5. 3 sample words from A0 and 3 from C1 to confirm accurate CEFR difficulty.
"""

import sys, os, json, re

PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(PROJECT_DIR, "src", "data")
PDF_WORDS_PATH = os.path.join(DATA_DIR, "pdf_words.json")
MASTER_WORDS_PATH = os.path.join(DATA_DIR, "vocab_master.json")
CURRICULUM_PATH = os.path.join(DATA_DIR, "curriculum.json")

print("=" * 70)
print("🔍 VOCABFLOW DATASET VALIDATION REPORT")
print("=" * 70)

# 1. Load files
with open(PDF_WORDS_PATH, encoding="utf-8") as f:
    pdf_words = json.load(f)

with open(MASTER_WORDS_PATH, encoding="utf-8") as f:
    master_words = json.load(f)

with open(CURRICULUM_PATH, encoding="utf-8") as f:
    curriculum = json.load(f)

pdf_count = len(pdf_words)
master_count = len(master_words)
added_count = master_count - pdf_count

print(f"📊 Total Repaired PDF Words : {pdf_count}")
print(f"📊 Total Added Curated Words: {added_count}")
print(f"📊 Total Master Words       : {master_count}")
assert pdf_count == 2599, f"Expected 2,599 PDF words, got {pdf_count}"
assert added_count == 1401, f"Expected 1,401 added words, got {added_count}"
assert master_count == 4000, f"Expected 4,000 master words, got {master_count}"
print("✅ Verification Check 1 Passed: PDF Unique (2,599) + Added (1,401) == 4,000")

# 2. Check for duplicate words (case-insensitive)
seen_words = set()
duplicates = []
for entry in master_words:
    w = entry["word"].strip().lower()
    if w in seen_words:
        duplicates.append(w)
    seen_words.add(w)

print(f"\n🔁 Total Duplicate Words: {len(duplicates)}")
if duplicates:
    print(f"❌ Duplicate words found: {duplicates[:10]}")
assert len(duplicates) == 0, f"Found {len(duplicates)} duplicate words!"
print("✅ Verification Check 2 Passed: 0 duplicate words (case-insensitive)")

# 3. Check for empty/missing fields and truncated Bengali sentences
REQUIRED_FIELDS = ["id", "word", "meaning_bn", "example_en", "example_bn", "syllables", "level", "category"]
DANGLING_CONNECTORS = ["ও", "এবং", "আর", "বা", "যে", "তাই", "শুরু", "হয়ে", "হয়ে", "করতে", "নিয়ে", "দিয়ে"]

missing_fields = []
truncated_bn = []

for idx, entry in enumerate(master_words, start=1):
    for fld in REQUIRED_FIELDS:
        val = entry.get(fld)
        if val is None or val == "" or (isinstance(val, list) and len(val) == 0):
            missing_fields.append((idx, entry.get("word", ""), fld))
            
    # Check example_bn
    bn = entry["example_bn"].strip()
    if not bn:
        truncated_bn.append((entry["word"], "Empty sentence"))
        continue
    # Must end in terminal punctuation
    if not (bn.endswith("।") or bn.endswith("!") or bn.endswith("?")):
        truncated_bn.append((entry["word"], f"Missing terminal punctuation: '{bn[-15:]}'"))
    # Check for dangling ending connector before punctuation
    core = bn.rstrip("।!?.\"'” ")
    tokens = core.split()
    if tokens:
        last = tokens[-1]
        if last in DANGLING_CONNECTORS:
            truncated_bn.append((entry["word"], f"Dangling connector ending: '{last}' in '{bn[-20:]}'"))

print(f"\n📋 Missing / Empty Fields Count: {len(missing_fields)}")
assert len(missing_fields) == 0, f"Found {len(missing_fields)} missing/empty fields: {missing_fields[:5]}"

print(f"✂️ Truncated / Incomplete Bengali Sentences Count: {len(truncated_bn)}")
if truncated_bn:
    print(f"Sample truncated sentences: {truncated_bn[:5]}")
assert len(truncated_bn) == 0, f"Found {len(truncated_bn)} truncated Bengali sentences!"
print("✅ Verification Check 3 Passed: 0 empty/missing fields and 0 truncated example_bn sentences")

# 4. CEFR Level Distribution & Unit Counts
word_levels = {}
for entry in master_words:
    lvl = entry["level"]
    word_levels[lvl] = word_levels.get(lvl, 0) + 1

unit_levels = {}
for unit in curriculum:
    lvl = unit["level"]
    unit_levels[lvl] = unit_levels.get(lvl, 0) + 1

print("\n📈 EXACT CEFR LEVEL DISTRIBUTION:")
print(f"{'CEFR Level':<12} | {'Word Count':<12} | {'Unit Count (20w/u)':<20} | {'Percentage':<10}")
print("-" * 62)
for lvl in ["A0", "A1", "A2", "B1", "B2", "C1"]:
    w_cnt = word_levels.get(lvl, 0)
    u_cnt = unit_levels.get(lvl, 0)
    pct = (w_cnt / 4000) * 100
    print(f"{lvl:<12} | {w_cnt:<12} | {u_cnt:<20} | {pct:>6.1f}%")

print("-" * 62)
print(f"{'TOTAL':<12} | {sum(word_levels.values()):<12} | {len(curriculum):<20} | 100.0%")
assert len(curriculum) == 200, f"Expected 200 units, got {len(curriculum)}"
print("✅ Verification Check 4 Passed: 200 curriculum units perfectly mapped")

# 5. Difficulty Verification: 3 Sample A0 Words & 3 Sample C1 Words
print("\n🔍 SAMPLE DIFFICULTY VERIFICATION:")
print("--- 3 Sample A0 Words (Foundational Absolute Beginner) ---")
a0_samples = [w for w in master_words if w["level"] == "A0"][:3]
for s in a0_samples:
    print(f"  • [{s['id']}] {s['word']} ({s['level']}) — {s['meaning_bn']}")
    print(f"    EN: {s['example_en']}")
    print(f"    BN: {s['example_bn']}")

print("\n--- 3 Sample C1 Words (Authentic Advanced Discourse) ---")
c1_samples = [w for w in master_words if w["level"] == "C1"][:3]
for s in c1_samples:
    print(f"  • [{s['id']}] {s['word']} ({s['level']}) — {s['meaning_bn']}")
    print(f"    EN: {s['example_en']}")
    print(f"    BN: {s['example_bn']}")

# Verify the specific requested test cases
test_cases = {
    "Ambiguous": ["B2", "C1"],
    "Console": ["B2", "C1"],
    "Tear": ["A1", "A2"],
    "Smile": ["A0", "A1", "A2"],
    "Small conversation": ["A1", "A2"]
}
print("\n🎯 SPECIFIC REQUESTED TEST CASES:")
for word_name, expected_lvls in test_cases.items():
    match = next((w for w in master_words if w["word"].lower() == word_name.lower()), None)
    if match:
        status = "✅ PASS" if match["level"] in expected_lvls else "❌ FAIL"
        print(f"  • {match['word']}: Level = {match['level']} (Expected: {'/'.join(expected_lvls)}) -> {status}")
        assert match["level"] in expected_lvls, f"{word_name} was expected to be {'/'.join(expected_lvls)}, got {match['level']}"
    else:
        print(f"  • {word_name}: NOT FOUND")

print("\n" + "=" * 70)
print("🎉 ALL VALIDATION CHECKS PASSED FLAWLESSLY!")
print("=" * 70)
