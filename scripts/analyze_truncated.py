import json
import re

with open(r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json", encoding="utf-8") as f:
    words = json.load(f)

# Find all words where example_bn seems incomplete
problematic = []
for idx, w in enumerate(words):
    bn = w["example_bn"].strip()
    en = w["example_en"].strip()
    
    # Signs of incompleteness:
    # 1. Doesn't end with sentence terminator: ।, !, ?, ., ", ', ”
    # 2. Ends with dangling words: ও, এবং, যে, আর, বা, কিন্তু, তো, এর, টা, টি, তে, এ, শুরু, জন্য, থেকে, দিয়ে, নিয়ে, করে
    # 3. Very short (< 15 chars) while English example is a full sentence
    is_incomplete = False
    if not bn.endswith(("।", "!", "?", ".", '"', "'", "”")):
        is_incomplete = True
    elif any(bn.rstrip("।!?.\"'” ").endswith(d) for d in [" ও", " এবং", " যে", " আর", " বা", " কিন্তু", " তো", " এর", " শুরু", " জন্য", " থেকে"]):
        is_incomplete = True
        
    if is_incomplete:
        problematic.append((idx, w["word"], bn, en))

print(f"Total problematic Bengali examples: {len(problematic)}")
print("\nSample 25 problematic entries:")
for idx, word, bn, en in problematic[:25]:
    print(f"[{idx}] {word}")
    print(f"   BN: {repr(bn)}")
    print(f"   EN: {repr(en)}")
