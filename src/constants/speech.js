/**
 * speech.js — Unified 3-speed TTS calibration presets & legacy migration helper.
 * Presets are deliberately spaced so every OS voice produces clearly distinct pacing:
 *   • Slow   (স্লো):     0.55x
 *   • Medium (মিডিয়াম): 0.78x  (default)
 *   • Normal (নরমাল):   1.00x
 */

export const DEFAULT_SPEECH_RATE = 0.78;

export const SPEECH_SPEED_PRESETS = [
  { id: 'slow', rate: 0.55, label: 'Slow', labelBn: 'স্লো', tag: '0.55x' },
  { id: 'medium', rate: 0.78, label: 'Medium', labelBn: 'মিডিয়াম', tag: '0.78x' },
  { id: 'normal', rate: 1.0, label: 'Normal', labelBn: 'নরমাল', tag: '1.00x' },
];

export const SPEECH_UPDATED_EVENT = 'vocabflow:speech-updated';

/**
 * Maps any raw or legacy speech rate to the nearest valid preset:
 *   <= 0.70       → 0.55 (Slow)
 *   0.71 – 0.90   → 0.78 (Medium)
 *   > 0.90        → 1.0  (Normal)
 */
export function normalizeSpeechRate(rawRate) {
  const num = Number(rawRate);
  if (!Number.isFinite(num) || num <= 0) {
    return DEFAULT_SPEECH_RATE;
  }
  if (num <= 0.70) return 0.55;
  if (num <= 0.90) return 0.78;
  return 1.0;
}

export function getSpeechSpeedPreset(rawRate) {
  const rate = normalizeSpeechRate(rawRate);
  return (
    SPEECH_SPEED_PRESETS.find((preset) => preset.rate === rate) ||
    SPEECH_SPEED_PRESETS[1]
  );
}
