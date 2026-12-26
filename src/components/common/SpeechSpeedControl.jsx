import React from 'react';
import { SPEECH_SPEED_PRESETS, normalizeSpeechRate } from '../../constants/speech';
import { sfxService } from '../../services/sfxService';

/**
 * Compact, theme-aware 3-pill Speech Speed Selector (Slow | Medium | Normal).
 * Supports Light (Warm Paper), Sepia (Book Paper), and Dark (Crisp Dark).
 */
export function SpeechSpeedControl({
  rate,
  onChange,
  variant = 'compact',
  testIdPrefix = 'speech-speed',
  className = '',
}) {
  const activeRate = normalizeSpeechRate(rate);

  const handleSelect = (nextRate) => {
    sfxService.playTap();
    if (typeof onChange === 'function') {
      onChange(nextRate);
    }
  };

  if (variant === 'cards') {
    return (
      <div
        role="group"
        aria-label="Pronunciation speed"
        data-testid={`${testIdPrefix}-group`}
        className={`grid grid-cols-3 gap-2 ${className}`}
      >
        {SPEECH_SPEED_PRESETS.map((preset) => {
          const isActive = activeRate === preset.rate;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isActive}
              data-testid={`${testIdPrefix}-${preset.id}`}
              onClick={() => handleSelect(preset.rate)}
              className={`py-2.5 px-2.5 rounded-xl border text-center transition-all touch-target select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
                isActive
                  ? 'bg-[var(--primary)] border-[var(--primary)] text-white shadow-xs'
                  : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--primary)]/40'
              }`}
            >
              <span className="block text-xs font-bold leading-tight">{preset.label}</span>
              <span
                className={`block text-[10px] font-bengali leading-tight mt-0.5 ${
                  isActive ? 'text-white/90' : 'text-[var(--text-muted)]'
                }`}
              >
                {preset.labelBn} • <span className="font-mono">{preset.tag}</span>
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Speech speed"
      data-testid={`${testIdPrefix}-group`}
      className={`inline-flex items-center p-0.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] shrink-0 ${className}`}
    >
      {SPEECH_SPEED_PRESETS.map((preset) => {
        const isActive = activeRate === preset.rate;
        return (
          <button
            key={preset.id}
            type="button"
            aria-pressed={isActive}
            title={`${preset.label} (${preset.labelBn} • ${preset.tag})`}
            data-testid={`${testIdPrefix}-${preset.id}`}
            onClick={() => handleSelect(preset.rate)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
              isActive
                ? 'bg-[var(--primary)] text-white shadow-2xs'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            {preset.label}
          </button>
        );
      })}
    </div>
  );
}
