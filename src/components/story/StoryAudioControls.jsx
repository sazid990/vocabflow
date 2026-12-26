import React from 'react';
import { SpeechSpeedControl } from '../common/SpeechSpeedControl';
import { useSpeechSettings } from '../../hooks/useSpeechSettings';
import { sfxService } from '../../services/sfxService';

/**
 * Compact, theme-aware US | UK accent + Slow | Medium | Normal speed bar
 * shared across Batch Stories, Full-Unit Capstone Stories, and Speaking Bridge.
 */
export function StoryAudioControls({
  testIdPrefix = 'story-audio',
  onSettingChange,
  className = '',
}) {
  const { speech, updateSpeech } = useSpeechSettings();

  const handleUpdate = async (updates) => {
    const savePromise = updateSpeech(updates);
    if (typeof onSettingChange === 'function') {
      onSettingChange(updates);
    }
    await savePromise;
  };

  return (
    <div
      data-testid={`${testIdPrefix}-controls`}
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
    >
      <div
        role="group"
        aria-label="Voice accent"
        data-testid={`${testIdPrefix}-accent-group`}
        className="inline-flex items-center p-0.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] shrink-0"
      >
        {[
          { accent: 'en-US', label: 'US' },
          { accent: 'en-GB', label: 'UK' },
        ].map((item) => {
          const isActive = speech.accent === item.accent;
          return (
            <button
              key={item.accent}
              type="button"
              aria-pressed={isActive}
              data-testid={`${testIdPrefix}-accent-${item.label.toLowerCase()}`}
              onClick={() => {
                sfxService.playTap();
                handleUpdate({
                  accent: item.accent,
                  voiceGender: item.accent === 'en-GB' ? 'male' : 'female',
                });
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
                isActive
                  ? 'bg-[var(--primary)] text-white shadow-2xs'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <SpeechSpeedControl
        rate={speech.rate}
        onChange={(rate) => handleUpdate({ rate })}
        testIdPrefix={`${testIdPrefix}-speed`}
      />
    </div>
  );
}
