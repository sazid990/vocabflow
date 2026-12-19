import json

with open(r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json", encoding="utf-8") as f:
    pdf_words = json.load(f)

existing = set(w["word"].lower().strip() for w in pdf_words)
print(f"Total existing unique words: {len(existing)}")

# Check some common A0 words
check_words = ["i", "you", "he", "she", "we", "they", "hello", "hi", "water", "food", "eat", "drink", "sleep", "one", "two", "three", "father", "mother", "sun", "moon"]
present = [w for w in check_words if w in existing]
missing = [w for w in check_words if w not in existing]
print(f"Present in PDF: {present}")
print(f"Missing from PDF (great candidates for new words): {missing}")
