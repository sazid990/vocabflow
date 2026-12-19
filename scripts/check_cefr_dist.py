import json
import re
from wordfreq import zipf_frequency

with open(r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json", encoding="utf-8") as f:
    words = json.load(f)

# True CEFR Classifier
# Core A0 / A1 words are essential everyday spoken terms.
# Let's inspect frequency distribution
levels = {}
for w in words:
    word = w["word"].strip()
    # Handle multi-word
    tokens = re.findall(r"[a-zA-Z]+", word.lower())
    if not tokens:
        z = 2.5
    else:
        # minimum frequency token or average?
        # For multi-word like "Small conversation", "small" is common, "conversation" is A2.
        # So the phrase difficulty is determined by the harder token:
        z = min(zipf_frequency(t, "en") for t in tokens)
    
    # Classify by true frequency and difficulty
    if z >= 5.2:
        lvl = "A0"
    elif z >= 4.5:
        lvl = "A1"
    elif z >= 4.0:
        lvl = "A2"
    elif z >= 3.4:
        lvl = "B1"
    elif z >= 2.8:
        lvl = "B2"
    else:
        lvl = "C1"
    
    levels[lvl] = levels.get(lvl, 0) + 1

print("CEFR Distribution of existing 2,599 words with initial cutoff:")
for l in ["A0", "A1", "A2", "B1", "B2", "C1"]:
    print(f"  {l}: {levels.get(l, 0)}")

# Check specific words requested by user:
test_cases = ["Ambiguous", "Console", "Tear", "Smile", "Small conversation", "Introverted", "Admire", "Courage"]
for tc in test_cases:
    tokens = re.findall(r"[a-zA-Z]+", tc.lower())
    z = min(zipf_frequency(t, "en") for t in tokens) if tokens else 2.5
    if z >= 5.2: lvl = "A0"
    elif z >= 4.5: lvl = "A1"
    elif z >= 4.0: lvl = "A2"
    elif z >= 3.4: lvl = "B1"
    elif z >= 2.8: lvl = "B2"
    else: lvl = "C1"
    print(f"  {tc:20}: zipf={z:.2f} -> {lvl}")
