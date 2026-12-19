import json

with open(r"vocabflow\src\data\curriculum.json", encoding="utf-8") as f:
    curr = json.load(f)
with open(r"vocabflow\src\data\vocab_master.json", encoding="utf-8") as f:
    master = json.load(f)

word_map = {w["id"]: w for w in master}

a0_units = [u for u in curr if u["level"] == "A0"]
print(f"Total A0 units: {len(a0_units)}")

for u in a0_units:
    print(f"\n{u['id']}: {u['title']} | {u['title_bn']}")
    for b_idx, batch in enumerate(u["batches"]):
        words_info = [f"{word_map[wid]['word']} ({word_map[wid]['meaning_bn']})" for wid in batch]
        print(f"  Batch {b_idx}: {', '.join(words_info)}")
