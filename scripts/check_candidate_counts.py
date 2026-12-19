import json, os, sys

DATA_PATH = r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json"
with open(DATA_PATH, encoding="utf-8") as f:
    pdf_words = json.load(f)

existing = set(w["word"].lower().strip() for w in pdf_words)
print(f"Existing PDF words: {len(existing)}")

sys.path.insert(0, r"e:\Antigravity\final apps\vocabflow\scripts")

all_candidates = []

for mod_name, attr in [
    ("candidate_bank", "BANK"),
    ("words_a0_a1", "WORDS_A0_A1"),
    ("batch1_a0_a1", "RAW_BATCH_1"),
    ("generate_vocabulary_bank", "VOCABULARY_BANK"),
]:
    try:
        mod = __import__(mod_name)
        items = getattr(mod, attr, [])
        print(f"{mod_name}.{attr}: {len(items)} items")
        all_candidates.extend(items)
    except Exception as e:
        print(f"Error importing {mod_name}: {e}")

# Check unique candidates not in existing
unique_cand = {}
for item in all_candidates:
    w = item[0].strip()
    w_low = w.lower()
    if w_low not in existing and w_low not in unique_cand:
        unique_cand[w_low] = item

print(f"Total unique expansion candidates available: {len(unique_cand)}")
print(f"Need: 1401. Deficit: {1401 - len(unique_cand)}")
