import React, { useState } from 'react';
import { Megaphone, X } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import { sfxService } from '../../services/sfxService';

const DISMISS_STORAGE_KEY = 'vf_dismissed_announcement';

function getDismissKey(announcement) {
  return `${announcement?.updatedAt || ''}:${announcement?.announcementText || ''}`;
}

export function AnnouncementBanner() {
  const { announcement } = useAuth();
  const [dismissedKey, setDismissedKey] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  if (!announcement?.announcementActive || !announcement?.announcementText?.trim()) {
    return null;
  }

  const currentKey = getDismissKey(announcement);
  if (dismissedKey === currentKey) {
    return null;
  }

  const handleDismiss = () => {
    sfxService.playTap();
    setDismissedKey(currentKey);
    try {
      sessionStorage.setItem(DISMISS_STORAGE_KEY, currentKey);
    } catch {}
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-[var(--primary-subtle)] border-b border-[var(--border)] px-3 sm:px-4 py-2 text-[var(--primary-text)] transition-colors"
    >
      <div className="max-w-md lg:max-w-[1520px] mx-auto flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <Megaphone className="w-4 h-4 shrink-0" />
          <p className="text-xs sm:text-sm font-medium leading-snug break-words">
            {announcement.announcementText}
          </p>
        </div>
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement"
          className="p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
