import React, { useState, useEffect } from 'react';
import { Volume2 } from 'lucide-react';
import { ttsService } from '../../services/ttsService';

export function SpeakButton({
  text = '',
  size = 'md',
  className = '',
  rate,
  accent,
  stopPropagation = true,
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    // Listen to global TTS state
    const unsubscribe = ttsService.addListener((speaking) => {
      if (!speaking) {
        setIsPlaying(false);
      }
    });
    return unsubscribe;
  }, []);

  const handleClick = (e) => {
    if (stopPropagation) {
      e.stopPropagation();
    }
    if (!text) return;

    setIsPlaying(true);
    ttsService.speak(text, { rate, accent });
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

  return (
    <button
      type="button"
      onClick={handleClick}
      title="Listen to pronunciation"
      className={`relative inline-flex items-center justify-center rounded-full transition-all duration-200 active:scale-95 touch-target ${
        isPlaying
          ? 'bg-[var(--secondary)] text-white ring-4 ring-[var(--secondary-subtle)]'
          : 'bg-[var(--primary-subtle)] text-[var(--primary-text)] hover:bg-[var(--primary)] hover:text-white dark:ring-1 dark:ring-[#255BB5]/30'
      } ${sizeClasses[size]} ${className}`}
    >
      {isPlaying ? (
        <div className="flex items-center justify-center gap-0.5">
          <span className="w-0.5 h-2.5 bg-current rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <span className="w-0.5 h-4 bg-current rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <span className="w-0.5 h-2.5 bg-current rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      ) : (
        <Volume2 className={iconSizes[size]} />
      )}
    </button>
  );
}
