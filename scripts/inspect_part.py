import json, sys

with open(r"vocabflow\scripts\a0_batches_spec.json", encoding="utf-8") as f:
    batches = json.load(f)

start = int(sys.argv[1]) if len(sys.argv) > 1 else 0
end = int(sys.argv[2]) if len(sys.argv) > 2 else len(batches)

for b in batches[start:end]:
    print(f"{b['unit_id']} B{b['batch_index']} ({b['category']}): {b['words']}")
