/** VocabFlow — App-wide constants */

export const APP_NAME = "VocabFlow";
export const APP_VERSION = "0.1.0";

/** CEFR levels in order */
export const CEFR_LEVELS = ["A0", "A1", "A2", "B1", "B2", "C1"];

/** Micro-batch size (words per learning cycle) */
export const BATCH_SIZE_MIN = 3;
export const BATCH_SIZE_MAX = 5;

/** SRS default intervals (in milliseconds) */
export const SRS_INTERVALS = [
  1 * 60 * 1000,         // 1 minute
  10 * 60 * 1000,        // 10 minutes
  1 * 24 * 60 * 60 * 1000,   // 1 day
  3 * 24 * 60 * 60 * 1000,   // 3 days
  7 * 24 * 60 * 60 * 1000,   // 7 days
  14 * 24 * 60 * 60 * 1000,  // 14 days
  30 * 24 * 60 * 60 * 1000,  // 30 days
  90 * 24 * 60 * 60 * 1000,  // 90 days
];

export const SRS_DEFAULT_EASE_FACTOR = 2.5;
export const SRS_MIN_EASE_FACTOR = 1.3;

/** Daily goal defaults */
export const DEFAULT_DAILY_GOAL = 10;

/** Minimum studied words required for Challenges */
export const MIN_WORDS_FOR_CHALLENGES = 10;

/** Challenge game durations */
export const SPEED_BLITZ_DURATION_S = 60;
export const DAILY_MIX_QUESTION_COUNT = 20;

/** Mastery thresholds */
export const MASTERY_INTERVAL_THRESHOLD = 7 * 24 * 60 * 60 * 1000; // 7 days
export const MASTERY_CORRECT_THRESHOLD = 5;

/** Session auto-save localStorage key */
export const SESSION_STORAGE_KEY = "vocabflow-session";
export const THEME_STORAGE_KEY = "vocabflow-theme";
export const PROGRESS_DB_NAME = "vocabflow-db";
