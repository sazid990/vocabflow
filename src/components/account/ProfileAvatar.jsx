import React, { useRef, useState } from 'react';
import { Camera, RotateCcw, Loader2 } from 'lucide-react';
import { sfxService } from '../../services/sfxService';
import { storageService } from '../../services/storageService';
import { compressProfileImageToDataUrl, getInitials } from '../../utils/profileUtils';

export function ProfileAvatar({
  customPhotoURL = null,
  googlePhotoURL = null,
  displayName = 'Learner',
  size = 'md', // 'md' | 'lg'
  editable = true,
  showResetButton = false,
  onPhotoUpdated,
}) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const effectiveSrc = customPhotoURL || googlePhotoURL || null;
  const initials = getInitials(displayName);
  const isLarge = size === 'lg';

  const boxClass = isLarge
    ? 'w-16 h-16 lg:w-20 lg:h-20 rounded-3xl text-xl lg:text-2xl shadow-md'
    : 'w-12 h-12 rounded-full text-sm shadow-2xs';

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMsg('');
    setBusy(true);
    try {
      const dataUrl = await compressProfileImageToDataUrl(file);
      const updated = await storageService.setCustomPhotoURL(dataUrl);
      if (typeof onPhotoUpdated === 'function') {
        onPhotoUpdated(updated);
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Could not update photo.');
    } finally {
      setBusy(false);
    }
  };

  const handleResetPhoto = async () => {
    sfxService.playTap();
    setErrorMsg('');
    setBusy(true);
    try {
      const updated = await storageService.setCustomPhotoURL(null);
      if (typeof onPhotoUpdated === 'function') {
        onPhotoUpdated(updated);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1.5 shrink-0">
      <div className="relative inline-block">
        {effectiveSrc ? (
          <img
            src={effectiveSrc}
            alt={displayName || 'Learner'}
            referrerPolicy="no-referrer"
            className={`${boxClass} aspect-square shrink-0 object-cover border border-[var(--border)] select-none`}
          />
        ) : (
          <div
            className={`${boxClass} aspect-square shrink-0 bg-[var(--primary)] text-white flex items-center justify-center font-black select-none`}
          >
            {initials}
          </div>
        )}

        {editable && (
          <>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
              aria-label="Upload profile photo"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                sfxService.playTap();
                inputRef.current?.click();
              }}
              title="Upload custom photo"
              aria-label="Upload custom photo"
              className={`absolute -bottom-1 -right-1 ${
                isLarge ? 'w-7 h-7' : 'w-6 h-6'
              } rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)] shadow-sm flex items-center justify-center hover:border-[var(--primary)] transition-colors cursor-pointer disabled:opacity-60`}
            >
              {busy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Camera className={isLarge ? 'w-3.5 h-3.5' : 'w-3 h-3'} />
              )}
            </button>
          </>
        )}
      </div>

      {showResetButton && customPhotoURL && (
        <button
          type="button"
          onClick={handleResetPhoto}
          disabled={busy}
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--text-muted)] hover:text-[#8C2D2D] dark:hover:text-[#F0A8A8] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>{googlePhotoURL ? 'Reset Photo' : 'Remove Photo'}</span>
        </button>
      )}

      {errorMsg && (
        <p className="text-[11px] text-[#8C2D2D] dark:text-[#F0A8A8] max-w-[180px] leading-snug">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
