import json
import re

with open(r"e:\Antigravity\final apps\vocabflow\src\data\pdf_words.json", encoding="utf-8") as f:
    words = json.load(f)

# Find all words that need repair
def needs_repair(bn: str) -> bool:
    bn = bn.strip()
    if not bn:
        return True
    if not bn.endswith(("।", "!", "?", ".", '"', "'", "”")):
        return True
    core = bn.rstrip("।!?.\"'” ")
    dangling = [" ও", " এবং", " যে", " আর", " বা", " কিন্তু", " তো", " এর", " শুরু", " জন্য", " থেকে", " দিকে", " নিয়ে", " করে", " ছিল", " হলো", " হয়", " যায়", " না", " তাই", " মতো", " সাথে", " কাছে", " মধ্যে"]
    # Check if ends with dangling conjunction or incomplete marker
    if any(core.endswith(d) for d in [" ও", " এবং", " যে", " আর", " বা", " কিন্তু", " তো", " এর", " শুরু"]):
        return True
    return False

to_fix = [w for w in words if needs_repair(w["example_bn"])]
print(f"Total entries needing repair: {len(to_fix)}")

# Let's see the most common ending words in to_fix
endings = {}
for w in to_fix:
    bn = w["example_bn"].strip().rstrip("।!?.\"'” ")
    last_word = bn.split()[-1] if bn.split() else ""
    endings[last_word] = endings.get(last_word, 0) + 1

print("\nTop 20 ending words of truncated sentences:")
for word, count in sorted(endings.items(), key=lambda x: -x[1])[:20]:
    print(f"  {word:15}: {count}")
