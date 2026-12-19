"""
story_helpers.py — Shared utilities for generating and validating VocabFlow stories
===================================================================================
"""

import re
import random

def clean_token(token: str) -> str:
    return re.sub(r"[^\w']", "", token).strip()

def make_word_tiles(expected_en: str, distractors: list = None, seed: int = 42) -> list:
    """Split expected sentence into word tiles, add optional distractors, and shuffle deterministically."""
    # Split by spaces, preserve contractions
    raw_tokens = expected_en.split()
    tiles = []
    for t in raw_tokens:
        cleaned = clean_token(t)
        if cleaned:
            tiles.append(cleaned)
            
    if distractors:
        for d in distractors:
            cleaned = clean_token(d)
            if cleaned and cleaned not in tiles:
                tiles.append(cleaned)
                
    # Deterministic shuffle
    rnd = random.Random(seed + len(expected_en))
    rnd.shuffle(tiles)
    return tiles

def check_target_words_in_story(target_words: list, story_lines: list) -> list:
    """Return any target words missing from story lines (case-insensitive substring/word match)."""
    full_text = " ".join(line["en"] for line in story_lines).lower()
    missing = []
    for tw in target_words:
        # Check if the word or any token of multi-word is present
        tw_clean = tw.lower().strip()
        # regex boundary search or substring
        pattern = r"\b" + re.escape(tw_clean) + r"\b"
        if not re.search(pattern, full_text):
            # check root or plural (e.g., foot / feet, eye / eyes, teeth / tooth)
            if tw_clean.endswith("s") and re.search(r"\b" + re.escape(tw_clean[:-1]) + r"\b", full_text):
                continue
            if re.search(r"\b" + re.escape(tw_clean) + r"s?\b", full_text):
                continue
            missing.append(tw)
    return missing
