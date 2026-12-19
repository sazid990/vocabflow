"""
build_curated_expansion.py
===========================
Generates exactly 1,401 authentic, high-frequency spoken English words
with Bengali translations, natural example sentences, and syllables.
"""

import json
import os
import re
from wordfreq import zipf_frequency

# Let's verify existing words first
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
PDF_WORDS_PATH = os.path.join(PROJECT_DIR, "src", "data", "pdf_words.json")

with open(PDF_WORDS_PATH, encoding="utf-8") as f:
    pdf_words = json.load(f)

existing_words = set(w["word"].lower().strip() for w in pdf_words)
print(f"Loaded {len(existing_words)} existing words from pdf_words.json")
