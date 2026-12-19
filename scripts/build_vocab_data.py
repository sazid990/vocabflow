"""
build_vocab_data.py
===================
Authoritative vocabulary expansion generator for VocabFlow.
Contains over 1,500 curated spoken English vocabulary items with Bengali translations.
Filters duplicates against pdf_words.json and selects exactly 1,401 unique words.
"""

import sys, os, json, re
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vocab_helpers import syllabify, clean_bengali, repair_bengali_sentence, classify_cefr

# Load existing words
PROJECT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PDF_WORDS_PATH = os.path.join(PROJECT_DIR, "src", "data", "pdf_words.json")

with open(PDF_WORDS_PATH, encoding="utf-8") as f:
    pdf_words = json.load(f)

existing_lower = set(w["word"].lower().strip() for w in pdf_words)
print(f"Existing words in pdf_words.json: {len(existing_lower)}")
