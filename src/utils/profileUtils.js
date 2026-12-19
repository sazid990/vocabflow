/**
 * profileUtils.js — Shared learner name resolution & client-side 128x128 avatar compression
 * Zero external dependencies, works on Desktop and older iOS Safari (iPhone 6s).
 */

export const MAX_CUSTOM_PHOTO_BYTES = 25 * 1024; // 25 KB JPEG payload budget (Spark-tier safe)
export const MAX_CUSTOM_PHOTO_DATA_URL_LEN = 35000;

export function isPlaceholderName(name) {
  if (typeof name !== 'string') return true;
  const normalized = name.trim().toLowerCase();
  return normalized === '' || normalized === 'learner' || normalized === 'my learner';
}

export function getEmailPrefix(email) {
  if (typeof email !== 'string') return '';
  const idx = email.indexOf('@');
  if (idx <= 0) return '';
  return email.slice(0, idx).trim();
}

export function resolveLearnerDisplayName({ customName, displayName, email } = {}) {
  if (!isPlaceholderName(customName)) return customName.trim();
  if (!isPlaceholderName(displayName)) return displayName.trim();
  const prefix = getEmailPrefix(email);
  if (prefix) return prefix;
  return 'Learner';
}

export function getInitials(name = 'L') {
  return (
    String(name || 'L')
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0]?.toUpperCase())
      .slice(0, 2)
      .join('') || 'L'
  );
}

function estimateDataUrlBytes(dataUrl) {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx < 0) return dataUrl.length;
  const base64Len = dataUrl.length - commaIdx - 1;
  return Math.ceil(base64Len * 0.75);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode this image file.'));
    img.src = src;
  });
}

/**
 * Center-crops and compresses any image file into a 128x128 JPEG data URL <= 25 KB.
 * Throws a user-friendly Error on non-image files or unsupported formats.
 */
export async function compressProfileImageToDataUrl(
  file,
  { size = 128, maxBytes = MAX_CUSTOM_PHOTO_BYTES } = {}
) {
  if (!file || typeof file.type !== 'string' || !file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
  }

  const rawDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(rawDataUrl);

  const naturalW = img.naturalWidth || img.width;
  const naturalH = img.naturalHeight || img.height;
  if (!naturalW || !naturalH) {
    throw new Error('Selected image appears empty or invalid.');
  }

  const side = Math.min(naturalW, naturalH);
  const sx = Math.floor((naturalW - side) / 2);
  const sy = Math.floor((naturalH - side) / 2);

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas image processing is unavailable in this browser.');
  }

  // Fill Warm Paper backdrop so transparent PNGs convert cleanly to JPEG
  ctx.fillStyle = '#F8F7F4';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

  const qualitySteps = [0.78, 0.68, 0.58, 0.48, 0.38, 0.28, 0.2];
  for (const q of qualitySteps) {
    const dataUrl = canvas.toDataURL('image/jpeg', q);
    if (
      dataUrl.startsWith('data:image/jpeg;base64,') &&
      estimateDataUrlBytes(dataUrl) <= maxBytes &&
      dataUrl.length <= MAX_CUSTOM_PHOTO_DATA_URL_LEN
    ) {
      return dataUrl;
    }
  }

  throw new Error('Image is still too large after compression. Please try a simpler photo.');
}
