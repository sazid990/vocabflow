/**
 * milestones.js — Exact 26-Stage Milestone Ladder for VocabFlow
 * Single source of truth for Milestones 1 to 26 (0 to 4,000 words).
 */

export const MILESTONES_26 = [
  { number: 1, target: 0, title: 'Milestone 1', titleBn: 'মাইলফলক ১', tier: 'foundation' },
  { number: 2, target: 10, title: 'Milestone 2', titleBn: 'মাইলফলক ২', tier: 'foundation' },
  { number: 3, target: 25, title: 'Milestone 3', titleBn: 'মাইলফলক ৩', tier: 'foundation' },
  { number: 4, target: 50, title: 'Milestone 4', titleBn: 'মাইলফলক ৪', tier: 'foundation' },
  { number: 5, target: 75, title: 'Milestone 5', titleBn: 'মাইলফলক ৫', tier: 'foundation' },
  { number: 6, target: 100, title: 'Milestone 6', titleBn: 'মাইলফলক ৬', tier: 'foundation' },
  { number: 7, target: 150, title: 'Milestone 7', titleBn: 'মাইলফলক ৭', tier: 'explorer' },
  { number: 8, target: 200, title: 'Milestone 8', titleBn: 'মাইলফলক ৮', tier: 'explorer' },
  { number: 9, target: 250, title: 'Milestone 9', titleBn: 'মাইলফলক ৯', tier: 'explorer' },
  { number: 10, target: 300, title: 'Milestone 10', titleBn: 'মাইলফলক ১০', tier: 'explorer' },
  { number: 11, target: 350, title: 'Milestone 11', titleBn: 'মাইলফলক ১১', tier: 'explorer' },
  { number: 12, target: 400, title: 'Milestone 12', titleBn: 'মাইলফলক ১২', tier: 'explorer' },
  { number: 13, target: 450, title: 'Milestone 13', titleBn: 'মাইলফলক ১৩', tier: 'builder' },
  { number: 14, target: 500, title: 'Milestone 14', titleBn: 'মাইলফলক ১৪', tier: 'builder' },
  { number: 15, target: 600, title: 'Milestone 15', titleBn: 'মাইলফলক ১৫', tier: 'builder' },
  { number: 16, target: 700, title: 'Milestone 16', titleBn: 'মাইলফলক ১৬', tier: 'builder' },
  { number: 17, target: 800, title: 'Milestone 17', titleBn: 'মাইলফলক ১৭', tier: 'builder' },
  { number: 18, target: 900, title: 'Milestone 18', titleBn: 'মাইলফলক ১৮', tier: 'scholar' },
  { number: 19, target: 1000, title: 'Milestone 19', titleBn: 'মাইলফলক ১৯', tier: 'scholar' },
  { number: 20, target: 1250, title: 'Milestone 20', titleBn: 'মাইলফলক ২০', tier: 'scholar' },
  { number: 21, target: 1500, title: 'Milestone 21', titleBn: 'মাইলফলক ২১', tier: 'fluent' },
  { number: 22, target: 1750, title: 'Milestone 22', titleBn: 'মাইলফলক ২২', tier: 'fluent' },
  { number: 23, target: 2000, title: 'Milestone 23', titleBn: 'মাইলফলক ২৩', tier: 'fluent' },
  { number: 24, target: 2500, title: 'Milestone 24', titleBn: 'মাইলফলক ২৪', tier: 'fluent' },
  { number: 25, target: 3000, title: 'Milestone 25', titleBn: 'মাইলফলক ২৫', tier: 'fluent' },
  { number: 26, target: 4000, title: 'Milestone 26', titleBn: 'মাইলফলক ২৬', tier: 'master' },
];

/**
 * Calculates current milestone, next milestone, and progress percentage.
 * Guarantees reliable numeric values (never undefined or NaN).
 *
 * @param {number} termsCollected - Number of terms/words learned so far
 * @returns {{ current: object, next: object|null, termsCollected: number, percentToNext: number, wordsRemaining: number }}
 */
export function getMilestoneProgress(termsCollected = 0) {
  const count = Math.max(0, Math.floor(Number(termsCollected) || 0));
  let current = MILESTONES_26[0];
  let next = MILESTONES_26[1];

  for (let i = MILESTONES_26.length - 1; i >= 0; i--) {
    if (count >= MILESTONES_26[i].target) {
      current = MILESTONES_26[i];
      next = MILESTONES_26[i + 1] || null;
      break;
    }
  }

  let percentToNext = 100;
  let wordsRemaining = 0;

  if (next) {
    const prevTarget = current.target;
    const span = Math.max(1, next.target - prevTarget);
    const completedInSpan = Math.max(0, count - prevTarget);
    percentToNext = Math.min(100, Math.max(0, Math.round((completedInSpan / span) * 100)));
    wordsRemaining = Math.max(0, next.target - count);
  }

  return {
    current,
    next,
    termsCollected: count,
    percentToNext,
    wordsRemaining,
  };
}
