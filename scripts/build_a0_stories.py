import os
import sys
import json

sys.path.insert(0, r"vocabflow\scripts")
from stories_a0_part1 import STORIES_PART_1
from stories_a0_part2 import STORIES_PART_2
from stories_a0_part3 import STORIES_PART_3
from stories_a0_part4 import STORIES_PART_4

all_stories = STORIES_PART_1 + STORIES_PART_2 + STORIES_PART_3 + STORIES_PART_4

print(f"Total batches assembled: {len(all_stories)}")

# Verify 108 batches
assert len(all_stories) == 108, f"Expected 108 batches, got {len(all_stories)}"

# Verify units
unit_ids = sorted(list(set(b["unit_id"] for b in all_stories)))
print(f"Total unique units: {len(unit_ids)} ({unit_ids[0]} to {unit_ids[-1]})")
assert len(unit_ids) == 27, f"Expected 27 units, got {len(unit_ids)}"

# Ensure output directory exists
out_dir = r"vocabflow\src\data\stories"
os.makedirs(out_dir, exist_ok=True)

out_file = os.path.join(out_dir, "A0.json")
with open(out_file, "w", encoding="utf-8") as f:
    json.dump(all_stories, f, ensure_ascii=False, indent=2)

file_size_kb = os.path.getsize(out_file) / 1024
print(f"Successfully saved {out_file} ({file_size_kb:.1f} KB)")
