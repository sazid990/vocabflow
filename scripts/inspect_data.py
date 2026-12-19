import json

with open(r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json", encoding="utf-8") as f:
    words = json.load(f)
print(f"Total words in pdf_words.json: {len(words)}")

truncated = []
for w in words:
    bn = w["example_bn"].strip()
    # Check if ends with dangling conjunction or incomplete marker
    if not bn.endswith(("।", "!", "?", ".", '"', "'", "”")) or any(bn.endswith(x) for x in [" ও", " এবং", " যে", " আর", " বা", " কিন্তু", " তো", " এর", " টা", " টি", " তে", " এ", " শুরু", " জন্য", " থেকে"]):
        truncated.append((w["word"], bn))

print(f"Potential truncated/incomplete Bengali examples: {len(truncated)}")
for item in truncated[:20]:
    print(f"  {item[0]}: {repr(item[1])}")
