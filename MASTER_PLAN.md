# VocabFlow — Master Plan

> **A 100% free, offline-first PWA for Bengali speakers learning spoken English from A0 → C1.**
> Superior to Drops: unlimited practice, no paywall, no ads, audio + text + mini-games only.

---

## 0 · Core Philosophy

| Principle | Detail |
|---|---|
| **Modality** | Audio + Text + Mini-games ONLY — NO images required |
| **Cost** | 100% free forever — no 5-minute paywall, no ads, no premium tier |
| **Offline-first** | Fully functional PWA; all data stored in IndexedDB / localStorage |
| **Cross-platform** | Responsive UI for PC, Android (Chrome), and iOS (Safari) |
| **Target Learner** | Bengali (বাংলা) speaker, absolute beginner to advanced (A0 → C1) |

---

## 1 · Visual Theme & Colors

### 1.1 Default Theme — Classic Off-White (Warm Paper Edition)

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#FAF8F4` | Page background |
| `--surface` | `#FFFFFF` | Cards, modals, bottom sheet |
| `--primary` | `#1E3A5F` | Classic Navy — buttons, active tab, links |
| `--secondary` | `#0F766E` | Deep Teal — progress bars, badges, success |
| `--text` | `#1F2937` | Primary body text |
| `--text-muted` | `#6B7280` | Captions, placeholders |
| `--border` | `#E5E7EB` | Dividers, card outlines |
| `--error` | `#DC2626` | Wrong answer flash, destructive actions |
| `--success` | `#16A34A` | Correct answer, mastery badges |

### 1.2 Dark Mode

| Token | Hex | Usage |
|---|---|---|
| `--bg` | `#0F172A` | Page background |
| `--surface` | `#1E293B` | Cards |
| `--primary` | `#60A5FA` | Buttons, active tab |
| `--secondary` | `#2DD4BF` | Progress bars, badges |
| `--text` | `#F1F5F9` | Primary body text |
| `--text-muted` | `#94A3B8` | Captions |
| `--border` | `#334155` | Dividers |
| `--error` | `#F87171` | Wrong answer |
| `--success` | `#4ADE80` | Correct answer |

### 1.3 Theme Switcher

- Located in **Profile / Settings** tab.
- Two modes: `Classic Off-White` (default) and `Dark Mode`.
- Persisted in `localStorage` key `vocabflow-theme`.
- Applied via a CSS class on `<html>` (`theme-light` / `theme-dark`) with CSS custom properties.

---

## 2 · App Structure — 5 Main Tabs

**Navigation:**
- Mobile (< 768 px): Fixed bottom navigation bar with 5 icon+label items.
- Desktop (≥ 768 px): Horizontal top navigation bar.

### Tab 1 — 🏠 Home (Structured Learning Roadmap)

| Element | Description |
|---|---|
| **Continue Card** | Hero card at the top showing the user's current unit, batch progress, and a "Continue" button that resumes from the exact saved position. |
| **Daily Goal Tracker** | Configurable daily word goal (default: 10 words/day). Visual ring/bar showing today's progress. Resets at midnight local time. |
| **Roadmap** | Vertically-scrollable list of **CEFR Levels → Units → Batches**. Each unit shows: title, Bengali subtitle, word count, completion %. Locked units are visually dimmed until prerequisites are met. |
| **Checkpoints** | After every 3–4 units, a Checkpoint mini-quiz (10 mixed questions from covered units). Must score ≥ 70% to unlock the next section. |

**Data structure (conceptual):**
```
Level A0 (Absolute Beginner)
  ├─ Unit 1: Greetings (অভিবাদন) — 15 words
  │    ├─ Batch 1 (5 words): hello, hi, good morning, good night, bye
  │    ├─ Batch 2 (5 words): please, thank you, sorry, excuse me, welcome
  │    └─ Batch 3 (5 words): yes, no, okay, see you, take care
  ├─ Unit 2: Numbers (সংখ্যা) — 20 words
  ├─ ...
  └─ ✅ Checkpoint 1 (Units 1–4)
Level A1 (Beginner)
  ├─ ...
```

### Tab 2 — 🔍 Explore (Dictionary & Custom Words)

| Feature | Description |
|---|---|
| **Search** | Real-time fuzzy search across English word, Bengali meaning, and phonetic transcription. |
| **Filters** | CEFR Level (`A0`–`C1`), Category (thematic tag), Mastery Status (`New`, `Learning`, `Mastered`). |
| **Word Card** | Tapping a word opens a detail card: English word, IPA, Bengali meaning, example sentence (EN + BN), audio play button, mastery status indicator. |
| **Custom Words** | "Add Word" FAB → user enters: English word, Bengali meaning, optional example. Added to a `Custom` category. Custom words participate in Review SRS and Challenges. |
| **Word Count** | 4,000+ built-in words across all CEFR levels. |

### Tab 3 — 🔄 Review (Spaced Repetition System)

> [!CAUTION]
> **CRITICAL RULE:** On a fresh install, due reviews MUST be `0`. Only words the user has actually studied (completed at least one learning session for) enter the SRS queue.

| Feature | Description |
|---|---|
| **Due Count Badge** | Tab icon shows the number of due reviews. `0` on fresh install. |
| **SRS Algorithm** | SM-2 variant with intervals: 1 min → 10 min → 1 day → 3 days → 7 days → 14 days → 30 days → 90 days. |
| **Review Session** | Presents due words as mini-game cards (randomized from the 6 game types). User rates difficulty: `Again` (reset) / `Hard` (same interval) / `Good` (next interval) / `Easy` (skip one interval). |
| **Card Navigation** | Previous/Next buttons available during review to revisit cards within the current session. |
| **Empty State** | Friendly message: "No reviews due! 🎉 Learn new words from the Home tab to build your review queue." |

### Tab 4 — 🎮 Challenges (4 Game Modes)

| Game | Description |
|---|---|
| **60s Speed Blitz** | 60-second timer. Rapid-fire multiple-choice (EN→BN or BN→EN, random). Score = correct answers. |
| **Audio-Only Survival** | Audio plays, user picks the correct word from 4 options. 3 strikes = game over. No text shown for the prompt. |
| **Syllable Master** | Word's syllables are scrambled tiles. User arranges them in correct order. Timed per word. |
| **Daily 20 Mix** | Exactly 20 questions, mixed game types, drawn from the user's studied words. Daily leaderboard against self (track best score per day). |

**Rules:**
- All games pull from the user's **studied word pool** only.
- If the user hasn't studied enough words (< 10), show a nudge to study more.
- Games are **unlimited** — play as many times as desired.

### Tab 5 — 👤 Profile (Stats & Settings)

| Section | Contents |
|---|---|
| **Learning Stats** | Total words learned, mastery breakdown by CEFR level, total study time, average accuracy. |
| **Streak** | Current streak (consecutive days with ≥ 1 session), longest streak, calendar heat-map. |
| **CEFR Mastery** | Visual bar per level (A0–C1) showing % of words mastered in that level. |
| **Theme Switcher** | Toggle between `Classic Off-White` and `Dark Mode`. |
| **Speech Settings** | TTS speed slider (0.5x – 2.0x), accent preference (US / UK — if supported by browser `speechSynthesis`). |
| **Backup** | **Export**: Download all user data as a `.json` file. **Import**: Upload a `.json` file to restore progress. Includes confirmation modal with data preview. |
| **About** | App version, credits, link to source. |

---

## 3 · Learning Engine

### 3.1 Micro-Batching (Drops-style)

- Each learning session presents **3–5 new words** (a "batch").
- The user progresses through the batch via a sequence of escalating mini-games (see §3.3).
- A batch is considered "complete" when all words have been drilled through the full scaffold.

### 3.2 Progressive Scaffolding (per batch)

Each batch follows this exact drill sequence:

```
Step 1 → Intro Cards (all words in batch, one-by-one)
         Audio auto-plays. User sees: English word, IPA, Bengali meaning.
         Navigation: Previous / Next / "I know this" skip.

Step 2 → True/False (each word, random order)
         "Does 'apple' mean 'আপেল'?" → Yes / No

Step 3 → Multiple Choice EN→BN (each word)
         Show English word + audio → pick correct Bengali from 4 options.

Step 4 → Multiple Choice BN→EN (each word)
         Show Bengali word → pick correct English from 4 options.

Step 5 → Pair Matching (all batch words)
         Match English words to Bengali meanings by tapping pairs.

Step 6 → Syllable Builder (each word)
         Scrambled syllable tiles → arrange in order.

Step 7 → Audio-Only Recall (each word)
         Play audio only → type or pick the correct English word.
```

### 3.3 The 6 Mini-Game Types

| # | Game | Input | Prompt | Expected |
|---|---|---|---|---|
| 1 | **Intro Card** | Passive (view + listen) | EN word + IPA + BN + audio | Swipe/tap to continue |
| 2 | **True/False** | Tap Yes/No | "Does X mean Y?" | Binary answer |
| 3 | **Multiple Choice** | Tap 1 of 4 | Word (EN or BN) + audio | Select correct translation |
| 4 | **Pair Matching** | Tap pairs | Grid of EN + BN tiles | Match all pairs |
| 5 | **Syllable Builder** | Drag/tap tiles | Scrambled syllables | Arrange in correct order |
| 6 | **Audio-Only Recall** | Tap 1 of 4 or type | Audio plays (no text) | Identify the word |

### 3.4 Immediate Mistake Loop

- If the user answers **incorrectly**, the correct answer is shown with a brief animation.
- The missed word is **re-queued** and will appear again before the batch completes.
- A word must be answered correctly **at least once** to proceed.

### 3.5 Bi-Directional Drilling

- Every word is tested in both directions: `EN → BN` and `BN → EN`.
- Multiple Choice specifically alternates directions within a batch.

### 3.6 Session Auto-Save & Resume

> [!IMPORTANT]
> If the user exits mid-session (closes tab, navigates away, phone call interrupts), save the **exact** progress to `localStorage`:

```json
{
  "sessionState": {
    "unitId": "a0-unit1",
    "batchIndex": 1,
    "stepIndex": 3,
    "cardIndex": 2,
    "queue": ["word-id-3", "word-id-1"],
    "results": { "word-id-1": { "correct": 2, "wrong": 1 }, ... },
    "timestamp": 1700000000000
  }
}
```

- On return, the **Continue Card** on the Home tab offers to resume from the exact card.
- Sessions older than 24 hours show a "Start Fresh" option alongside resume.

### 3.7 Post-Session Real-Life Story & BN → EN Speaking Bridge (Option 1)

> Runs **automatically** immediately after completing every 5-word micro-batch drill.

#### Stage 1: Interlinear Real-Life Story
- **Connected Narrative**: A natural, realistic 5-line English mini-scene using ALL 5 target words from that micro-batch. Across an entire unit, the 4 micro-batches form a connected 4-part real-life episodic story (Episodes 1–4).
- **Inline Highlighting**: Target words are highlighted inline in the story text and are interactive (tap/click to inspect pronunciation, IPA, Bengali meaning, and listen).
- **Interlinear Bengali**: Directly beneath each English line, display its natural, contextually accurate Bengali translation in smaller muted typography (`text-muted`).
- **Audio Controls**: Individual line-by-line audio button (`Web Speech API` TTS) plus a "Play Full Story" continuous narrator mode.

#### Stage 2: BN → EN Active Conversion
- **Real-Life Challenges**: 3 practical spoken Bengali prompts constructed around that batch's 5 target vocabulary words.
- **3 Flexible Input Modes**:
  1. **Voice (`Web Speech Recognition`)**: Tap mic and speak the English translation aloud.
  2. **Typing**: Type the English sentence into an input field.
  3. **Word Tiles (100% Offline-Friendly)**: Tap scrambled word tiles to assemble the English sentence without needing a keyboard or network access.
- **Offline Validation Engine**:
  - Target Keyword Check (ensures core vocabulary is used).
  - Normalized Levenshtein / Fuzzy Matching (tolerates minor punctuation or article slips).
  - Reveals the authentic spoken English sentence with audio (`TTS`) and accepted alternative variants.

---

## 4 · Data Architecture

### 4.1 Word Data Schema

```typescript
interface Word {
  id: string;              // e.g. "w0001"
  word: string;            // "hello"
  meaning_bn: string;      // "হ্যালো"
  syllables: string[];     // ["hel", "lo"]
  example_en: string;      // "Hello, how are you?"
  example_bn: string;      // "হ্যালো, তুমি কেমন আছো?"
  level: "A0"|"A1"|"A2"|"B1"|"B2"|"C1";
  category: string;        // "Greetings & Basics"
}

interface StoryLine {
  en: string;
  bn: string;
  used_words: string[];    // Target words appearing in this line
}

interface ConversionPrompt {
  prompt_bn: string;
  expected_en: string;
  accepted_variants: string[];
  required_keywords: string[];
  word_tiles: string[];    // Scrambled tiles for 100% offline input
}

interface BatchStory {
  unit_id: string;            // e.g. "u001"
  batch_index: number;        // 0 to 3
  episode_title_en: string;   // e.g. "Morning in the Green Meadow"
  episode_title_bn: string;   // e.g. "সবুজ মাঠে সকালের সূচনা"
  target_words: string[];     // ["Bird", "Cloud", "Cow", "Crow", "Duck"]
  story_lines: StoryLine[];   // 5 natural lines using all 5 words
  conversions: ConversionPrompt[]; // 3 practical spoken conversions
}
```

### 4.2 User Progress Schema

```typescript
interface UserProgress {
  studiedWords: {
    [wordId: string]: {
      firstSeen: number;        // timestamp
      lastReviewed: number;     // timestamp
      correctCount: number;
      wrongCount: number;
      srsInterval: number;      // current interval in ms
      srsDueDate: number;       // next review timestamp
      srsEaseFactor: number;    // SM-2 ease factor (default 2.5)
      mastery: "new" | "learning" | "mastered";
    };
  };
  completedBatches: string[];   // ["a0-unit1-batch0", ...]
  completedUnits: string[];     // ["a0-unit1", ...]
  checkpoints: { [id: string]: { score: number; passed: boolean } };
  dailyGoal: number;            // default 10
  dailyProgress: { date: string; wordsStudied: number }[];
  streak: { current: number; longest: number; lastActiveDate: string };
  settings: {
    theme: "light" | "dark";
    ttsSpeed: number;           // 0.5 – 2.0
    ttsAccent: "en-US" | "en-GB";
  };
  challengeScores: {
    speedBlitz: { date: string; score: number }[];
    audioSurvival: { date: string; score: number }[];
    syllableMaster: { date: string; score: number }[];
    daily20: { date: string; score: number }[];
  };
  customWords: Word[];          // user-added words
}
```

### 4.3 Storage Strategy

| Store | Technology | Contents |
|---|---|---|
| **Word Database** | Static JSON bundled with app (`vocab_master.json`) | 4,000 unique words across A0–C1 |
| **Curriculum Structure** | Static JSON (`curriculum.json`) | 200 thematic units, 4 micro-batches of 5 words each |
| **Stories & Conversions** | Static JSON chunked per level (`src/data/stories/*.json`) | 4-part episodic stories + active BN→EN conversion challenges |
| **User Progress** | IndexedDB (via `idb` or `idb-keyval`) | All user progress, mastery status, SRS intervals |
| **Session State** | `localStorage` | Active session auto-save (§3.6) |
| **Settings** | `localStorage` | Theme, TTS prefs |
| **Backup** | File download/upload | Full JSON export/import |

---

## 5 · Audio Strategy

### 5.1 Text-to-Speech (Primary)

- Use the browser's built-in `window.speechSynthesis` API.
- Voice selection: prefer `en-US` or `en-GB` voices (user-configurable).
- Speed: configurable via slider (0.5x – 2.0x).
- Fallback: if no voices available, show a "🔇 TTS not available" indicator and skip audio-dependent games.

### 5.2 Audio Caching

- No pre-recorded audio files needed — TTS is generated on-the-fly.
- This keeps the app bundle small and avoids audio hosting costs.

---

## 6 · SRS Algorithm (SM-2 Variant)

```
On review:
  if answer == "Again":
    interval = 1 minute
    easeFactor = max(1.3, easeFactor - 0.2)
  if answer == "Hard":
    interval = currentInterval * 1.0  (no change)
    easeFactor = max(1.3, easeFactor - 0.15)
  if answer == "Good":
    interval = currentInterval * easeFactor
  if answer == "Easy":
    interval = currentInterval * easeFactor * 1.3

Initial intervals: 1m → 10m → 1d → 3d → 7d → 14d → 30d → 90d
Default easeFactor: 2.5

Mastery thresholds:
  - "new": never studied
  - "learning": interval < 7 days
  - "mastered": interval ≥ 7 days AND correctCount ≥ 5
```

---

## 7 · PWA Configuration

| Setting | Value |
|---|---|
| **Plugin** | `vite-plugin-pwa` with `generateSW` strategy |
| **Manifest name** | VocabFlow |
| **Short name** | VocabFlow |
| **Theme color** | `#1E3A5F` |
| **Background color** | `#FAF8F4` |
| **Display** | `standalone` |
| **Orientation** | `portrait` (allow `any`) |
| **Icons** | 192×192 and 512×512 PNG (generated later) |
| **Start URL** | `/` |
| **Scope** | `/` |
| **Offline** | Full offline support — all assets cached by service worker |
| **Update** | `autoUpdate` — prompt user when new version is available |

---

## 8 · Tech Stack

| Layer | Technology |
|---|---|
| **Build** | Vite 6.x |
| **UI** | React 19.x |
| **Styling** | Tailwind CSS 4.x |
| **PWA** | `vite-plugin-pwa` |
| **Storage** | IndexedDB (`idb-keyval`), `localStorage` |
| **Audio** | Web Speech API (`speechSynthesis`) |
| **Routing** | `react-router-dom` v7 |
| **State** | React Context + `useReducer` (no external state lib) |
| **Icons** | `lucide-react` |
| **Animations** | CSS transitions + `framer-motion` (lightweight) |

---

## 9 · Folder Structure

```
vocabflow/
├── public/
│   ├── icons/                 # PWA icons (192, 512)
│   └── favicon.svg
├── src/
│   ├── main.jsx               # Entry point
│   ├── App.jsx                # Root component + router
│   ├── index.css              # Tailwind directives + theme vars
│   ├── components/
│   │   ├── layout/
│   │   │   ├── BottomNav.jsx
│   │   │   ├── TopNav.jsx
│   │   │   └── AppShell.jsx
│   │   ├── common/            # Shared UI: Button, Card, Modal, Badge...
│   │   ├── home/              # ContinueCard, Roadmap, DailyGoal...
│   │   ├── explore/           # SearchBar, WordCard, FilterPanel...
│   │   ├── review/            # ReviewSession, SRSCard...
│   │   ├── challenges/        # SpeedBlitz, AudioSurvival, SyllableMaster, Daily20...
│   │   ├── profile/           # Stats, ThemeSwitcher, BackupPanel...
│   │   └── games/             # IntroCard, TrueFalse, MultipleChoice, PairMatch, SyllableBuilder, AudioRecall
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── ExplorePage.jsx
│   │   ├── ReviewPage.jsx
│   │   ├── ChallengesPage.jsx
│   │   └── ProfilePage.jsx
│   ├── data/
│   │   ├── vocab_master.json  # 4,000 unique words (A0–C1)
│   │   ├── curriculum.json    # 200 thematic units, 20w/unit
│   │   ├── pdf_words.json     # Cleaned PDF base extraction
│   │   └── stories/           # Level-chunked lazy-loaded stories
│   │       ├── A0.json        # 27 units / 108 micro-batch stories & conversions
│   │       ├── A1.json
│   │       ├── A2.json
│   │       ├── B1.json
│   │       ├── B2.json
│   │       └── C1.json
│   ├── hooks/
│   │   ├── useAudio.js        # TTS wrapper
│   │   ├── useSRS.js          # Spaced repetition logic
│   │   ├── useProgress.js     # IndexedDB read/write
│   │   ├── useSession.js      # Session auto-save/resume
│   │   └── useTheme.js        # Theme switching
│   ├── context/
│   │   ├── ProgressContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── SessionContext.jsx
│   ├── utils/
│   │   ├── srs.js             # SM-2 algorithm
│   │   ├── shuffle.js         # Fisher-Yates
│   │   ├── streak.js          # Streak calculations
│   │   └── backup.js          # JSON export/import
│   └── constants/
│       ├── theme.js           # Color tokens
│       └── config.js          # App-wide constants
├── index.html
├── vite.config.js
├── tailwind.config.js         # (if needed beyond CSS)
├── postcss.config.js
├── package.json
├── MASTER_PLAN.md             # ← This file
└── README.md
```

---

## 10 · Build Checklist

### Phase 0 — Project Setup ✅
- [x] Initialize Vite + React project
- [x] Install & configure Tailwind CSS 4
- [x] Install & configure `vite-plugin-pwa`
- [x] Install `react-router-dom`, `lucide-react`, `idb-keyval`, `framer-motion`
- [x] Set up folder structure
- [x] Create `MASTER_PLAN.md`

### Phase 1 — Foundation
- [ ] Implement CSS theme system (light/dark custom properties)
- [ ] Build `AppShell` with responsive navigation (BottomNav / TopNav)
- [ ] Set up React Router with 5 tab routes
- [ ] Create `ThemeContext` + `useTheme` hook
- [ ] Create placeholder pages for all 5 tabs

### Phase 2 — Data Layer & Dataset Preparation
- [x] Extract vocabulary table from PDF (`golpo-vocabulary.pdf.pdf`)
- [x] Repair incomplete Bengali sentences & normalize Unicode
- [x] Calibrate authentic CEFR levels (A0–C1) using Zipf frequency metrics
- [x] Curate exactly 1,401 high-frequency spoken English words to reach 4,000 total
- [x] Build `vocab_master.json` (4,000 unique words, 0 duplicates)
- [x] Build `curriculum.json` (200 units, 20w/unit, 4 micro-batches of 5 words)
- [ ] Generate level-chunked stories & conversions (`src/data/stories/*.json`)
- [ ] Implement IndexedDB storage with `idb-keyval`
- [ ] Build `ProgressContext` + `useProgress` hook
- [ ] Build `useSession` hook for session auto-save

### Phase 3 — Learning Engine & Post-Session Bridge
- [ ] Build all 6 mini-game components (IntroCard, TrueFalse, MultipleChoice, PairMatch, SyllableBuilder, AudioRecall)
- [ ] Implement Progressive Scaffolding (batch drill sequence)
- [ ] Implement Immediate Mistake Loop (re-queue wrong answers)
- [ ] Implement Bi-Directional Drilling
- [ ] Build `useAudio` hook (TTS wrapper)
- [ ] Add Previous/Next card navigation
- [ ] Build Post-Session Story Reader (Interlinear lines, audio playback, word highlight)
- [ ] Build Post-Session BN → EN Conversion Bridge (Voice, Typing, Word Tiles)

### Phase 4 — Home Tab
- [ ] Build Roadmap component (levels → units → batches)
- [ ] Build Continue Card with session resume
- [ ] Build Daily Goal Tracker (ring/bar)
- [ ] Implement Checkpoint quizzes
- [ ] Implement unit locking/unlocking logic

### Phase 5 — Explore Tab
- [ ] Build searchable word list with fuzzy search
- [ ] Build filter panel (CEFR, Category, Mastery)
- [ ] Build Word detail card with audio
- [ ] Build "Add Custom Word" form

### Phase 6 — Review Tab
- [ ] Implement SM-2 SRS algorithm
- [ ] Build Review session UI
- [ ] Implement empty state (0 reviews on fresh install)
- [ ] Build review cards with difficulty rating buttons
- [ ] Add card navigation (Previous/Next)

### Phase 7 — Challenges Tab
- [ ] Build 60s Speed Blitz game
- [ ] Build Audio-Only Survival game
- [ ] Build Syllable Master game
- [ ] Build Daily 20 Mix game
- [ ] Implement score tracking and personal bests

### Phase 8 — Profile Tab
- [ ] Build learning stats dashboard
- [ ] Build streak tracker with calendar heat-map
- [ ] Build CEFR mastery breakdown bars
- [ ] Build Theme Switcher UI
- [ ] Build Speech settings (speed slider, accent picker)
- [ ] Build JSON Backup Export/Import with confirmation modal

### Phase 9 — Polish & PWA
- [ ] Generate PWA icons (192, 512)
- [ ] Test offline functionality
- [ ] Test on Android Chrome, iOS Safari, Desktop browsers
- [ ] Add update prompt for new SW versions
- [ ] Performance audit (Lighthouse)
- [ ] Final responsive design pass

---

## 11 · Phase 4: Optional Firebase Cloud Sync Architecture

> [!NOTE]
> VocabFlow remains 100% offline-first. Cloud Sync is strictly an optional value-add for learners who want seamless cross-device progress between PC, Android, and iOS.

### 11.1 Sync Philosophy & Privacy
- **Zero Lock-In:** Unauthenticated users have 100% access to all 4,000 words, all 200 units, SRS reviews, challenges, and audio offline via IndexedDB (`idb-keyval`).
- **Optional Sign-In:** One-click Google Sign-In via Firebase Authentication.
- **Sync Triggers:**
  1. On session completion (micro-batch, SRS review, or arcade challenge).
  2. On app launch / reconnect when online.
  3. Manual "Sync Now" button in Profile settings.

### 11.2 Compact Firestore Document Schema (Sub-150 KB for 4,000 Words)
Firestore limits individual documents to 1 MB. VocabFlow compresses user state into a single root document under `users/{userId}`:

```typescript
interface VocabFlowCloudDoc {
  updatedAt: number; // Unix timestamp in ms for conflict resolution (last-write-wins)
  version: 2;
  stats: {
    xp: number;
    streak: number;
    lastActiveDate: string; // "YYYY-MM-DD"
    dailyGoal: number;
    todayWordsCount: number;
    todayDate: string;
  };
  completedBatches: string[]; // e.g. ["u001_b0", "u001_b1", ...]
  bookmarks: string[]; // array of word IDs e.g. ["w0012", "w0450"]
  weakWords?: string[]; // array of word IDs
  challengeScores?: Record<string, number>; // e.g. { "speed-blitz": 18, "audio-survival": 12 }
  // Compact Per-Word SM-2 SRS Map
  srs: Record<string, CompactSRSEntry>;
}

// Compact 5-byte-key SRS format:
interface CompactSRSEntry {
  r: number; // repetitions count (0, 1, 2, ...)
  i: number; // current interval in days (1, 6, 15, ...)
  e: number; // ease factor (e.g. 2.50)
  d: number; // due timestamp in ms
  m: number; // total mistake count
}
```

**Size Analysis:**
- 4,000 words $\times$ ~35 bytes per entry = ~140 KB total payload.
- Fits comfortably inside Firestore's 1 MB limit (under 15% capacity).
- Negligible data usage over mobile networks.

---

## 12 · Key UX Constraints (Non-Negotiable)

1. **Fresh install = 0 reviews.** Never pre-populate the SRS queue.
2. **No images.** The entire app works with text, audio, and color only.
3. **No network required.** After first load, everything works offline.
4. **No paywalls, no ads, no premium features.** Everything is free.
5. **Session resume must be exact.** Same card, same position, same queue state.
6. **Bengali script must render correctly.** Use system fonts with Bengali fallbacks.
7. **TTS must be gracefully degraded.** If `speechSynthesis` is unavailable, audio games are skipped with a clear message.
8. **Touch-friendly.** All interactive elements ≥ 44×44 px tap targets.
9. **Accessible.** ARIA labels, keyboard navigation, sufficient color contrast.
10. **Fast.** First contentful paint < 1.5s. Word data lazy-loaded per level.

---

*Last updated: 2026-11-23*
