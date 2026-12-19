import json, os

with open(r"vocabflow\src\data\curriculum.json", encoding="utf-8") as f:
    curr = json.load(f)
with open(r"vocabflow\src\data\vocab_master.json", encoding="utf-8") as f:
    master = json.load(f)

word_map = {w["id"]: w for w in master}
a0_units = [u for u in curr if u["level"] == "A0"]

batches_data = []
for u in a0_units:
    u_id = u["id"]
    u_title = u["title"]
    u_title_bn = u["title_bn"]
    u_cat = u["category"]
    for b_idx, batch_wids in enumerate(u["batches"]):
        words = [word_map[wid]["word"] for wid in batch_wids]
        meanings = [word_map[wid]["meaning_bn"] for wid in batch_wids]
        batches_data.append({
            "unit_id": u_id,
            "unit_num": u["unitNumber"],
            "batch_index": b_idx,
            "category": u_cat,
            "title": u_title,
            "title_bn": u_title_bn,
            "word_ids": batch_wids,
            "words": words,
            "meanings": meanings
        })

print(f"Total A0 units: {len(a0_units)}")
print(f"Total A0 micro-batches: {len(batches_data)}")
with open(r"vocabflow\scripts\a0_batches_spec.json", "w", encoding="utf-8") as f:
    json.dump(batches_data, f, ensure_ascii=False, indent=2)
print("Saved a0_batches_spec.json successfully.")
