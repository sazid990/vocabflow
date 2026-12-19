import json
import os
import re
import sys

STORY_PATH = r"vocabflow\src\data\stories\A0.json"
CURRICULUM_PATH = r"vocabflow\src\data\curriculum.json"

def validate_stories():
    print("=" * 70)
    print("VOCABFLOW POST-SESSION STORIES & SPEAKING BRIDGE VALIDATION REPORT")
    print("=" * 70)

    if not os.path.exists(STORY_PATH):
        raise FileNotFoundError(f"Story file not found at {STORY_PATH}")

    with open(STORY_PATH, "r", encoding="utf-8") as f:
        stories = json.load(f)

    with open(CURRICULUM_PATH, "r", encoding="utf-8") as f:
        curriculum = json.load(f)

    # Filter curriculum for A0
    a0_units = [u for u in curriculum if u.get("level") == "A0"]
    expected_batch_count = len(a0_units) * 4

    print(f"Total A0 units in curriculum: {len(a0_units)}")
    print(f"Expected micro-batches: {expected_batch_count}")
    print(f"Actual micro-batches in A0.json: {len(stories)}")

    assert len(stories) == expected_batch_count, f"Batch count mismatch: {len(stories)} vs {expected_batch_count}"

    # Track metrics
    missing_words_total = 0
    empty_fields_count = 0
    bn_punctuation_issues = 0
    en_punctuation_issues = 0
    tile_count_issues = 0

    valid_en_endings = ('.', '?', '!', '."', '?"', '!"', ".'", "?'", "!'")
    valid_bn_endings = ('।', '?', '!', '।\"', '?\"', '!\"', '।\'', '?\'', '!\'')

    batches_by_unit = {}
    for batch in stories:
        u_id = batch["unit_id"]
        batches_by_unit.setdefault(u_id, []).append(batch)

        # 1. Check required batch fields
        for field in ["unit_id", "batch_index", "episode_title_en", "episode_title_bn", "target_words", "story_lines", "conversions"]:
            if field not in batch or (isinstance(batch[field], (str, list)) and len(batch[field]) == 0):
                print(f"Empty/missing batch field '{field}' in {u_id} B{batch.get('batch_index')}")
                empty_fields_count += 1

        # 2. Check story lines (exactly 5)
        story_lines = batch.get("story_lines", [])
        if len(story_lines) != 5:
            print(f"Unit {u_id} B{batch['batch_index']} has {len(story_lines)} lines (expected 5)")
            empty_fields_count += 1

        combined_story_en = " ".join([line["en"] for line in story_lines])

        for line in story_lines:
            for f in ["en", "bn", "used_words"]:
                if f not in line or (isinstance(line[f], str) and not line[f].strip()):
                    print(f"Empty line field '{f}' in {u_id} B{batch['batch_index']}")
                    empty_fields_count += 1

            en_text = line.get("en", "").strip()
            bn_text = line.get("bn", "").strip()

            if not en_text.endswith(valid_en_endings):
                print(f"EN punctuation issue in {u_id} B{batch['batch_index']}: '{en_text}'")
                en_punctuation_issues += 1

            if not bn_text.endswith(valid_bn_endings):
                print(f"BN punctuation issue in {u_id} B{batch['batch_index']}: '{bn_text}'")
                bn_punctuation_issues += 1

        # 3. Check target words appearance
        target_words = batch.get("target_words", [])
        for word in target_words:
            pattern = r'\b' + re.escape(word) + r'\b'
            if not re.search(pattern, combined_story_en, flags=re.IGNORECASE):
                print(f"Missing target word '{word}' in {u_id} B{batch['batch_index']}")
                missing_words_total += 1

        # 4. Check conversions (exactly 3)
        conversions = batch.get("conversions", [])
        if len(conversions) != 3:
            print(f"Unit {u_id} B{batch['batch_index']} has {len(conversions)} conversions (expected 3)")
            empty_fields_count += 1

        for conv in conversions:
            for f in ["prompt_bn", "expected_en", "accepted_variants", "required_keywords", "word_tiles"]:
                if f not in conv or (isinstance(conv[f], (str, list)) and len(conv[f]) == 0):
                    print(f"Empty conversion field '{f}' in {u_id} B{batch['batch_index']}")
                    empty_fields_count += 1

            prompt_bn = conv.get("prompt_bn", "").strip()
            expected_en = conv.get("expected_en", "").strip()

            if not prompt_bn.endswith(valid_bn_endings):
                print(f"BN prompt punctuation issue in {u_id} B{batch['batch_index']}: '{prompt_bn}'")
                bn_punctuation_issues += 1

            if not expected_en.endswith(valid_en_endings):
                print(f"EN expected punctuation issue in {u_id} B{batch['batch_index']}: '{expected_en}'")
                en_punctuation_issues += 1

            # Check tiles contain all tokens of expected_en
            clean_expected = re.sub(r"[^\w\s']", '', expected_en.lower())
            expected_tokens = clean_expected.split()
            tiles = [t.lower() for t in conv.get("word_tiles", [])]
            for tok in expected_tokens:
                if tok not in tiles:
                    print(f"Tile missing token '{tok}' for '{expected_en}' in {u_id} B{batch['batch_index']}")
                    tile_count_issues += 1

    print("\n--- VALIDATION METRICS ---")
    print(f"Total Batches Scanned: {len(stories)}")
    print(f"Total Story Lines: {len(stories) * 5}")
    print(f"Total Conversions: {len(stories) * 3}")
    print(f"Missing Target Words: {missing_words_total}")
    print(f"Empty/Missing Fields: {empty_fields_count}")
    print(f"Bengali Punctuation Issues: {bn_punctuation_issues}")
    print(f"English Punctuation Issues: {en_punctuation_issues}")
    print(f"Word Tile Token Issues: {tile_count_issues}")

    assert missing_words_total == 0, f"Found {missing_words_total} missing target words!"
    assert empty_fields_count == 0, f"Found {empty_fields_count} empty/missing fields!"
    assert bn_punctuation_issues == 0, f"Found {bn_punctuation_issues} Bengali punctuation issues!"
    assert en_punctuation_issues == 0, f"Found {en_punctuation_issues} English punctuation issues!"
    assert tile_count_issues == 0, f"Found {tile_count_issues} tile token issues!"

    print("\n[SUCCESS] 100% of A0 micro-batches and speaking bridges are perfectly verified!\n")

    # Sample display: Unit 1 Batch 0 & Batch 1
    print("=" * 70)
    print("INSPECTING SAMPLE MICRO-BATCHES: UNIT 1 (BATCH 0 & BATCH 1)")
    print("=" * 70)

    for i in [0, 1]:
        b = stories[i]
        print(f"\n>>> UNIT: {b['unit_id']} | BATCH: {b['batch_index']} <<<")
        print(f"Episode Title (EN): {b['episode_title_en']}")
        print(f"Episode Title (BN): {b['episode_title_bn']}")
        print(f"Target Words: {', '.join(b['target_words'])}")
        print("\n--- STAGE 1: INTERLINEAR REAL-LIFE STORY ---")
        for idx, line in enumerate(b["story_lines"], 1):
            print(f"Line {idx} [EN]: {line['en']}")
            print(f"       [BN]: {line['bn']}")
            print(f"       [Highlights]: {line['used_words']}")
        print("\n--- STAGE 2: BN -> EN ACTIVE CONVERSIONS ---")
        for idx, conv in enumerate(b["conversions"], 1):
            print(f"Task {idx}:")
            print(f"  Bengali Prompt:     {conv['prompt_bn']}")
            print(f"  Spoken English:     {conv['expected_en']}")
            print(f"  Accepted Variants:  {conv['accepted_variants']}")
            print(f"  Required Keywords:  {conv['required_keywords']}")
            print(f"  Word Tiles:         {conv['word_tiles']}")

if __name__ == "__main__":
    validate_stories()
