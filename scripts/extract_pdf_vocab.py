#!/usr/bin/env python3
"""
extract_pdf_vocab.py — VocabFlow PDF Vocabulary Extractor
==========================================================
Scans ALL pages of vocabflow/golpo-vocabulary.pdf.pdf using PyMuPDF (fitz).
Extracts ONLY vocabulary tables (ignoring story prose completely).
Cleans broken Bengali Unicode spacing/OCR artifacts.
Deduplicates entries while keeping the cleanest data.
Assigns CEFR levels (A0–C1), categories, and syllable breaks.
Saves the final clean dataset to vocabflow/src/data/pdf_words.json.
Prints progress every 50 pages and outputs a detailed verification report.
"""

import json
import os
import re
import sys
import unicodedata

import pymupdf  # PyMuPDF / fitz

# ───────────────────── PATH CONFIGURATION ─────────────────────
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_DIR = os.path.dirname(SCRIPT_DIR)
PDF_PATH = os.path.join(PROJECT_DIR, "golpo-vocabulary.pdf.pdf")
OUTPUT_PATH = os.path.join(PROJECT_DIR, "src", "data", "pdf_words.json")

# ───────────────────── BENGALI NUMERAL CONVERSION ─────────────────────
BN_DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")


def bn_to_int(s: str) -> int:
    """Convert Bengali numeral string (or mixed) to integer."""
    try:
        return int(s.translate(BN_DIGITS))
    except (ValueError, TypeError):
        return 1


# ───────────────────── BENGALI TEXT CLEANING ─────────────────────
# Bengali vowel signs, virama (hasanta), anusvara, visarga, candrabindu
BN_VOWEL_SIGNS = ["া", "ি", "ী", "ু", "ূ", "ৃ", "ে", "ৈ", "ো", "ৌ"]
BN_COMBINING_MARKS = r"[ািীুূৃেৈোৌ্ংঃঁ]"


def clean_bengali_text(text: str) -> str:
    """
    Clean broken Bengali Unicode spacing and OCR/PDF rendering artifacts:
    1. Normalize to Unicode NFC.
    2. Strip zero-width non-breaking characters.
    3. Collapse duplicate vowel signs (াা → া, ীী → ী, etc.).
    4. Collapse duplicate hasantas (্্ → ্).
    5. Fix separated vowel signs/marks caused by line breaks or spaces (e.g. 'ক ি' -> 'কি').
    6. Strip orphan bleeding characters from preceding table cells.
    7. Normalize whitespace and punctuation.
    """
    if not text:
        return ""

    # 1. Unicode NFC normalization
    text = unicodedata.normalize("NFC", text)

    # 2. Remove zero-width characters (ZWSP, ZWNJ, ZWJ, BOM)
    text = re.sub(r"[\u200B\u200C\u200D\uFEFF]", "", text)

    # 3. Collapse duplicate vowel signs
    for sign in BN_VOWEL_SIGNS:
        text = text.replace(sign + sign, sign)

    # 4. Collapse duplicate hasantas
    text = re.sub(r"্+", "্", text)

    # 5. Fix spaces or newlines right before vowel signs or combining marks
    # e.g., 'ফ্রি\nল্যাান্সিং\nং' -> 'ফ্রিল্যান্সিং'
    text = re.sub(r"\s+([ািীুূৃেৈোৌ্ংঃঁ])", r"\1", text)

    # 6. Normalize newlines to spaces for general text
    lines = [line.strip() for line in text.split("\n") if line.strip()]

    # Check for orphan bleeding prefix in the first line
    # Sometimes an adjacent cell boundary bleeds an isolated character (e.g. 'ু', '্প', '্ট')
    if lines and len(lines) > 1:
        first_line = lines[0]
        # If the first line is just an isolated mark or a single character without a full word
        if re.fullmatch(r"[ািীুূৃেৈোৌ্ংঃঁ]+", first_line) or (
            len(first_line) <= 4 and re.fullmatch(r"[ক-হ]?্?[ক-হ]*[ািীুূৃেৈোৌ্ংঃঁ]*", first_line) and not re.search(r"[a-zA-Z0-9]", first_line)
        ):
            # If the second line starts a real sentence or phrase, discard the bleed
            if len(lines[1]) > 5 or re.search(r"[a-zA-Z]", lines[1]):
                lines = lines[1:]

    cleaned = " ".join(lines)

    # Strip any leading combining marks at the very start of the text
    cleaned = re.sub(r"^[ািীুূৃেৈোৌ্ংঃঁ]+", "", cleaned).strip()

    # Normalize double spaces and punctuation spacing
    cleaned = re.sub(r"\s{2,}", " ", cleaned)
    cleaned = re.sub(r"\s+([।,?!;:])", r"\1", cleaned)

    return cleaned.strip()


# ───────────────────── ENGLISH WORD CLEANING ─────────────────────
def clean_english_word(raw_word: str) -> str:
    """
    Clean the extracted English vocabulary word or short phrase:
    - Handle hyphenated line breaks (e.g., 'Heart-\\nwrenching' -> 'Heart-wrenching')
    - Handle unbroken hyphenless wraps (e.g., 'Communicati\\non' -> 'Communication')
    - Handle multi-word terms wrapped with newlines (e.g., 'Interior\\ndesigner' -> 'Interior designer')
    - Normalize whitespace and casing
    """
    if not raw_word:
        return ""

    raw = raw_word.strip()

    # Case 1: Hyphenated wrap, e.g. "Heart-\nwrenching" -> "Heart-wrenching"
    raw = re.sub(r"(\w+)-\s*\n\s*(\w+)", r"\1-\2", raw)

    # Case 2: Wrapped single word without hyphen, e.g. "Communicati\non" -> "Communication"
    lines = [line.strip() for line in raw.split("\n") if line.strip()]
    if len(lines) == 2:
        p0, p1 = lines[0], lines[1]
        # If p1 is a small suffix continuation like 'on', 'ing', 'ed', 'tion'
        if p1.islower() and len(p1) <= 4 and not p1 in {"in", "on", "up", "out", "off", "at", "by", "to"}:
            raw = p0 + p1
        else:
            raw = " ".join(lines)
    else:
        raw = " ".join(lines)

    # Normalize spaces
    raw = re.sub(r"\s{2,}", " ", raw).strip()

    # Capitalize the first letter if it starts with lower
    if raw and raw[0].islower():
        raw = raw[0].upper() + raw[1:]

    return raw


# ───────────────────── ENGLISH EXAMPLE CLEANING ─────────────────────
def clean_english_example(raw_example: str) -> str:
    """Clean the extracted English example sentence."""
    if not raw_example:
        return ""

    # Replace newlines with spaces
    lines = [line.strip() for line in raw_example.split("\n") if line.strip()]
    cleaned = " ".join(lines)

    # Handle wrapped hyphens
    cleaned = re.sub(r"(\w+)-\s+(\w+)", r"\1-\2", cleaned)

    # Remove extra spaces before punctuation
    cleaned = re.sub(r"\s+([.?!,;:])", r"\1", cleaned)
    cleaned = re.sub(r"\s{2,}", " ", cleaned).strip()

    # Ensure sentence ends with appropriate punctuation
    if cleaned and not cleaned.endswith((".", "!", "?", '"', "'", "”")):
        cleaned += "."

    return cleaned


# ───────────────────── SYLLABLE SPLITTER ─────────────────────
VOWELS = set("aeiouyAEIOUY")


def syllabify_word(word: str) -> list[str]:
    """Heuristic English syllable tokenizer."""
    cleaned = re.sub(r"[^a-zA-Z]", "", word.lower())
    if len(cleaned) <= 3:
        return [cleaned] if cleaned else [word.lower()]

    syllables = []
    current = ""
    i = 0
    while i < len(cleaned):
        current += cleaned[i]
        if cleaned[i] in VOWELS:
            j = i + 1
            while j < len(cleaned) and cleaned[j] not in VOWELS:
                j += 1
            if j < len(cleaned):
                consonants_between = j - i - 1
                if consonants_between == 1:
                    # Open syllable: split before the single consonant
                    syllables.append(current)
                    current = ""
                elif consonants_between >= 2:
                    # Split between consonants
                    current += cleaned[i + 1]
                    syllables.append(current)
                    current = ""
                    i += 1
        i += 1

    if current:
        syllables.append(current)

    # Merge short single-consonant remainders with previous syllable
    merged = []
    for s in syllables:
        if merged and len(s) == 1 and s not in VOWELS:
            merged[-1] += s
        else:
            merged.append(s)

    return merged if merged else [cleaned]


def get_syllables(word_phrase: str) -> list[str]:
    """Return syllable list for a single word or multi-word term."""
    parts = word_phrase.split()
    all_syllables = []
    for p in parts:
        clean_p = re.sub(r"[^a-zA-Z]", "", p)
        if clean_p:
            all_syllables.extend(syllabify_word(clean_p))
    return all_syllables if all_syllables else [word_phrase.lower()]


# ───────────────────── CEFR LEVEL ASSIGNMENT ─────────────────────
def story_to_cefr(story_num: int) -> str:
    """Map 200 stories to CEFR progression A0 -> C1."""
    if story_num <= 40:
        return "A0"
    elif story_num <= 80:
        return "A1"
    elif story_num <= 120:
        return "A2"
    elif story_num <= 155:
        return "B1"
    elif story_num <= 180:
        return "B2"
    else:
        return "C1"


# ───────────────────── THEMATIC CATEGORIES ─────────────────────
CATEGORIES = [
    "Relationships & Feelings",       # 1–5
    "Freelancing & Career",           # 6–10
    "School & Campus Life",           # 11–15
    "Travel & Adventure",             # 16–20
    "Social Media & Online Life",     # 21–25
    "Dreams & Ambition",              # 26–30
    "Family & Home",                  # 31–35
    "Food & Lifestyle",               # 36–40
    "Friendship & Bonds",             # 41–45
    "Work & Office",                  # 46–50
    "Health & Wellness",              # 51–55
    "Sports & Competition",           # 56–60
    "Culture & Tradition",            # 61–65
    "Technology & Innovation",        # 66–70
    "Nature & Environment",           # 71–75
    "Music & Art",                    # 76–80
    "City & Urban Life",              # 81–85
    "Rural Life & Village",           # 86–90
    "History & Heritage",             # 91–95
    "Mystery & Suspense",             # 96–100
    "Love & Romance",                # 101–105
    "Learning & Education",           # 106–110
    "Money & Finance",                # 111–115
    "Justice & Law",                  # 116–120
    "Leadership & Influence",         # 121–125
    "Creativity & Imagination",       # 126–130
    "Mental Health & Self-Care",      # 131–135
    "Communication & Language",       # 136–140
    "Business & Entrepreneurship",    # 141–145
    "Science & Discovery",            # 146–150
    "Politics & Society",             # 151–155
    "Philosophy & Thought",           # 156–160
    "Media & Journalism",             # 161–165
    "Fashion & Style",                # 166–170
    "Conflict & Resolution",          # 171–175
    "Survival & Resilience",          # 176–180
    "Power & Strategy",               # 181–185
    "Ethics & Morality",              # 186–190
    "Legacy & Impact",                # 191–195
    "Transformation & Growth",        # 196–200
]


def story_to_category(story_num: int) -> str:
    """Return thematic unit category based on story number."""
    idx = (story_num - 1) // 5
    if 0 <= idx < len(CATEGORIES):
        return CATEGORIES[idx]
    return "General Vocabulary"


# ───────────────────── MAIN EXTRACTION PIPELINE ─────────────────────
def extract_all_vocabulary(pdf_path: str) -> list[dict]:
    """Scan all pages and extract vocabulary tables using table cell bounding boxes."""
    if not os.path.exists(pdf_path):
        raise FileNotFoundError(f"PDF not found at: {pdf_path}")

    doc = pymupdf.open(pdf_path)
    total_pages = len(doc)
    print(f"📖 Opened PDF: {total_pages} total pages")

    raw_entries = []
    table_pages_processed = 0

    for page_idx in range(total_pages):
        page_num = page_idx + 1

        # Print progress every 50 pages
        if page_num % 50 == 0 or page_num == total_pages:
            print(f"   ... scanned {page_num}/{total_pages} pages ({len(raw_entries)} entries found so far)")

        page = doc[page_idx]
        text_preview = page.get_text("text").strip()

        # Check if page is a vocabulary table page
        if not text_preview.startswith("Word"):
            continue

        tabs = page.find_tables()
        if not tabs.tables:
            continue

        tab = tabs.tables[0]
        if tab.col_count != 4 or tab.row_count <= 1:
            continue

        table_pages_processed += 1

        # Detect story number:
        # Check previous page text for story label (e.g. 'গল্প -১' or 'গল্প-২')
        story_num = None
        if page_idx > 0:
            prev_text = doc[page_idx - 1].get_text("text").strip()
            for line in prev_text.split("\n"):
                m = re.search(r"গল্প\s*[-–]\s*([০-৯]+|\d+)", line)
                if m:
                    story_num = bn_to_int(m.group(1))
                    break

        if story_num is None:
            # Fallback to sequential table page index
            story_num = table_pages_processed

        # Extract rows (row 0 is the header: Word, অর্থ, বাংলা উদাহরণ, ইংরেজি উদাহরণ)
        for r_idx in range(1, tab.row_count):
            cells = tab.rows[r_idx].cells
            if len(cells) < 4:
                continue

            # Inset cell clipping by 1.2px on sides to prevent bleeding from cell borders / neighbor cells
            def get_inset_text(cell_bbox):
                inset_bbox = (
                    cell_bbox[0] + 1.2,
                    cell_bbox[1] + 0.5,
                    cell_bbox[2] - 1.2,
                    cell_bbox[3] - 0.5,
                )
                return page.get_text("text", clip=inset_bbox).strip()

            raw_word = get_inset_text(cells[0])
            raw_meaning = get_inset_text(cells[1])
            raw_example_bn = get_inset_text(cells[2])
            raw_example_en = get_inset_text(cells[3])

            word = clean_english_word(raw_word)
            meaning_bn = clean_bengali_text(raw_meaning)
            example_bn = clean_bengali_text(raw_example_bn)
            example_en = clean_english_example(raw_example_en)

            # Skip empty or malformed rows
            if not word or not meaning_bn:
                continue

            raw_entries.append({
                "word": word,
                "meaning_bn": meaning_bn,
                "example_bn": example_bn,
                "example_en": example_en,
                "story_num": story_num,
                "page_num": page_num,
            })

    doc.close()
    print(f"✅ Processed {table_pages_processed} vocabulary table pages")
    print(f"🔢 Total raw entries extracted: {len(raw_entries)}")
    return raw_entries


# ───────────────────── DEDUPLICATION & FINAL ASSEMBLY ─────────────────────
def deduplicate_and_assemble(raw_entries: list[dict]) -> list[dict]:
    """
    Deduplicate entries case-insensitively, keeping the entry with the
    longest / cleanest examples and meanings, and assign all required fields.
    """
    word_groups: dict[str, list[dict]] = {}
    for entry in raw_entries:
        key = entry["word"].lower().strip()
        word_groups.setdefault(key, []).append(entry)

    cleaned_entries = []
    for key, group in word_groups.items():
        # Score each entry: prefer ones with both examples present and longer text
        best = max(
            group,
            key=lambda e: (
                1 if e["example_en"] else 0,
                1 if e["example_bn"] else 0,
                len(e["example_en"]),
                len(e["example_bn"]),
                len(e["meaning_bn"]),
            ),
        )
        cleaned_entries.append(best)

    # Sort stably by story number, then alphabetically by word
    cleaned_entries.sort(key=lambda e: (e["story_num"], e["word"].lower()))

    # Build final dataset
    final_dataset = []
    for idx, e in enumerate(cleaned_entries, start=1):
        story_num = e["story_num"]
        word = e["word"]
        final_dataset.append({
            "id": f"w{idx:04d}",
            "word": word,
            "meaning_bn": e["meaning_bn"],
            "example_en": e["example_en"],
            "example_bn": e["example_bn"],
            "syllables": get_syllables(word),
            "level": story_to_cefr(story_num),
            "category": story_to_category(story_num),
        })

    return final_dataset


# ───────────────────── VERIFICATION REPORT ─────────────────────
def print_verification_report(raw_count: int, dataset: list[dict]):
    """Print complete summary statistics and sample entries."""
    print("\n" + "=" * 65)
    print("  VocabFlow — Extraction & Cleaning Verification Report")
    print("=" * 65)
    print(f"  📥 Total raw entries found:    {raw_count}")
    print(f"  ✅ Total unique words saved:   {len(dataset)}")
    print(f"  🗑️  Duplicates removed:         {raw_count - len(dataset)}")

    # Count per CEFR Level
    level_counts = {}
    for entry in dataset:
        lvl = entry["level"]
        level_counts[lvl] = level_counts.get(lvl, 0) + 1

    print("\n  📊 Count per CEFR Level:")
    for lvl in ["A0", "A1", "A2", "B1", "B2", "C1"]:
        count = level_counts.get(lvl, 0)
        bar = "█" * (count // 25)
        print(f"     {lvl}: {bar:<30} {count:>5} words")

    # Sample Entries Verification: 3 from Start, 3 from Middle, 3 from End
    print("\n" + "-" * 65)
    print("  🔍 3 SAMPLE ENTRIES FROM START:")
    print("-" * 65)
    for e in dataset[:3]:
        print(f"  [{e['id']}] {e['word']} ({e['level']} | {e['category']})")
        print(f"     অর্থ:      {e['meaning_bn']}")
        print(f"     EN Ex:    {e['example_en']}")
        print(f"     BN Ex:    {e['example_bn']}")
        print(f"     Syllables: {e['syllables']}\n")

    mid_idx = len(dataset) // 2
    print("-" * 65)
    print("  🔍 3 SAMPLE ENTRIES FROM MIDDLE:")
    print("-" * 65)
    for e in dataset[mid_idx : mid_idx + 3]:
        print(f"  [{e['id']}] {e['word']} ({e['level']} | {e['category']})")
        print(f"     অর্থ:      {e['meaning_bn']}")
        print(f"     EN Ex:    {e['example_en']}")
        print(f"     BN Ex:    {e['example_bn']}")
        print(f"     Syllables: {e['syllables']}\n")

    print("-" * 65)
    print("  🔍 3 SAMPLE ENTRIES FROM END:")
    print("-" * 65)
    for e in dataset[-3:]:
        print(f"  [{e['id']}] {e['word']} ({e['level']} | {e['category']})")
        print(f"     অর্থ:      {e['meaning_bn']}")
        print(f"     EN Ex:    {e['example_en']}")
        print(f"     BN Ex:    {e['example_bn']}")
        print(f"     Syllables: {e['syllables']}\n")

    print("=" * 65)


# ───────────────────── MAIN ENTRYPOINT ─────────────────────
def main():
    print("🚀 Starting VocabFlow PDF Vocabulary Extraction")
    print(f"   Source PDF:  {PDF_PATH}")
    print(f"   Target JSON: {OUTPUT_PATH}\n")

    # 1. Extract raw vocabulary tables
    raw_entries = extract_all_vocabulary(PDF_PATH)
    raw_count = len(raw_entries)

    # 2. Clean and deduplicate
    print("\n🧹 Deduplicating and formatting dataset...")
    dataset = deduplicate_and_assemble(raw_entries)

    # 3. Save to JSON
    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(dataset, f, ensure_ascii=False, indent=2)

    file_size_kb = os.path.getsize(OUTPUT_PATH) / 1024
    print(f"💾 Successfully saved dataset to {OUTPUT_PATH} ({file_size_kb:.1f} KB)")

    # 4. Print verification report
    print_verification_report(raw_count, dataset)


if __name__ == "__main__":
    main()
