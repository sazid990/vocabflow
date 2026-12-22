import React, { useId } from 'react';
import { Volume2, Square, AlertCircle } from 'lucide-react';
import { useTTS } from '../../hooks/useTTS';

export function SpeakButton({
  text = '',
  size = 'md',
  className = '',
  rate,
  accent,
  audioId,
  stopPropagation = true,
  showErrorInline = false,
}) {
  const generatedId = useId();
  const resolvedId = audioId || `speak_${generatedId}`;
  const { isPlaying, activeAudioId, audioError, errorAudioId, toggleSpeak } = useTTS();

  const isThisPlaying = isPlaying && activeAudioId === resolvedId;
  const hasThisError = Boolean(audioError) && errorAudioId === resolvedId;

  const handleClick = (e) => {
    if (stopPropagation) {
      e.stopPropagation();
    }
    if (!text) return;
    toggleSpeak(text, resolvedId, { rate, accent, userInitiated: true });
  };

  const sizeClasses = {
    sm: 'w-8 h-8 p-1.5',
    md: 'w-10 h-10 p-2',
    lg: 'w-12 h-12 p-2.5',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const stopSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  return (
    <span className="inline-flex flex-col items-center">
      <button
        type="button"
        onClick={handleClick}
        aria-label={isThisPlaying ? 'Stop audio' : 'Listen to pronunciation'}
        aria-pressed={isThisPlaying}
        data-playing={isThisPlaying ? 'true' : 'false'}
        title={
          hasThisError
            ? audioError
            : isThisPlaying
            ? 'Stop audio'
            : 'Listen to pronunciation'
        }
        className={`relative inline-flex items-center justify-center rounded-full transition-all duration-200 active:scale-95 touch-target cursor-pointer ${
          isThisPlaying
            ? 'bg-[var(--secondary)] text-white ring-4 ring-[var(--secondary-subtle)]'
            : hasThisError
            ? 'bg-[#FAF0F0] dark:bg-[#2E1B1B] text-[#8C2D2D] dark:text-[#F0A8A8] border border-[#E3BCBC] dark:border-[#5C3131]'
            : 'bg-[var(--primary-subtle)] text-[var(--primary-text)] hover:bg-[var(--primary)] hover:text-white dark:ring-1 dark:ring-[#255BB5]/30'
        } ${sizeClasses[size]} ${className}`}
      >
        {isThisPlaying ? (
          <Square className={`${stopSizes[size]} fill-current`} />
        ) : hasThisError ? (
          <AlertCircle className={iconSizes[size]} />
        ) : (
          <Volume2 className={iconSizes[size]} />
        )}
      </button>
      {showErrorInline && hasThisError && (
        <span
          role="alert"
          className="mt-1.5 text-[11px] font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] px-2.5 py-1 rounded-lg max-w-[260px] text-center"
        >
          {audioError}
        </span>
      )}
    </span>
  );
}
