import json, sys, os

sys.path.insert(0, r"e:\Antigravity\final apps\vocabflow\scripts")
from batch1_a0_a1 import RAW_BATCH_1

DATA_PATH = r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json"
with open(DATA_PATH, encoding="utf-8") as f:
    pdf_words = json.load(f)

existing = set(w["word"].lower().strip() for w in pdf_words)

unique_in_batch1 = []
seen = set()
for item in RAW_BATCH_1:
    w = item[0].strip().lower()
    if w not in existing and w not in seen:
        seen.add(w)
        unique_in_batch1.append(item)

print(f"RAW_BATCH_1 total items: {len(RAW_BATCH_1)}")
print(f"Unique non-overlapping in RAW_BATCH_1: {len(unique_in_batch1)}")
