/**
 * ttsService.js — Offline Web Speech API text-to-speech pronunciation service
 * With strictly prioritized US (Female) vs UK (Male) voices and dynamic rate control.
 */
import { storageService } from './storageService';

// Keep a module-level active utterance reference so iOS Safari / WebKit
// does not garbage-collect the utterance mid-speech and silently abort playback.
let activeUtterance = null;

function normalizeLangTag(accent) {
  if (!accent) return 'en-US';
  const lower = String(accent).toLowerCase();
  if (lower === 'uk' || lower === 'en-gb' || lower === 'en_gb') return 'en-GB';
  return 'en-US';
}

class TTSService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.isSpeaking = false;
    this.listeners = new Set();
    this._ttsUnlocked = false;
    this._unlockAttached = false;
    this.cachedSettings = {
      rate: 0.85,
      pitch: 1.0,
      accent: 'en-US',
    };

    if (this.synth) {
      this.loadVoices();
      const onVoices = () => this.loadVoices();
      if (typeof this.synth.addEventListener === 'function') {
        try {
          this.synth.addEventListener('voiceschanged', onVoices);
        } catch {
          // ignore
        }
      }
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = onVoices;
      }
    }

    if (typeof window !== 'undefined') {
      this._attachUnlockListeners();
    }

    // Load initial settings from storage
    storageService.getSpeechSettings().then((settings) => {
      if (settings) {
        this.cachedSettings = { ...this.cachedSettings, ...settings };
      }
    }).catch(() => {});
  }

  _attachUnlockListeners() {
    if (this._unlockAttached || typeof window === 'undefined') return;
    this._unlockAttached = true;

    const handleGesture = () => {
      this.unlockTTS();
    };

    const opts = { capture: true, passive: true, once: true };
    window.addEventListener('touchstart', handleGesture, opts);
    window.addEventListener('pointerdown', handleGesture, opts);
    window.addEventListener('click', handleGesture, opts);
  }

  /**
   * Unlocks Web Speech API inside the first user gesture on iOS Safari.
   * Does not interrupt active speech.
   */
  unlockTTS() {
    if (this._ttsUnlocked || !this.synth) return;
    this.loadVoices();
    try {
      if (this.synth.speaking || this.synth.pending) {
        this._ttsUnlocked = true;
        return;
      }
      const silent = new SpeechSynthesisUtterance('');
      silent.volume = 0;
      silent.rate = 1;
      silent.lang = normalizeLangTag(this.cachedSettings.accent);
      activeUtterance = silent;
      silent.onend = () => {
        if (activeUtterance === silent) activeUtterance = null;
      };
      silent.onerror = () => {
        if (activeUtterance === silent) activeUtterance = null;
      };
      this.synth.speak(silent);
      this._ttsUnlocked = true;
    } catch {
      // ignore in restricted environments
    }
  }

  loadVoices() {
    if (!this.synth) return [];
    this.voices = this.synth.getVoices() || [];
    return this.voices;
  }

  setSettings(newSettings) {
    this.cachedSettings = { ...this.cachedSettings, ...newSettings };
  }

  getSettings() {
    return this.cachedSettings;
  }

  /**
   * Find the best voice for US (Female) or UK (Male)
   * @param {'en-US'|'en-GB'} preferredAccent
   * @returns {{ voice: SpeechSynthesisVoice|null, isPreferredGender: boolean }}
   */
  getBestVoice(preferredAccent = 'en-US') {
    this.loadVoices();
    const voices = this.voices;
    if (!voices || voices.length === 0) {
      return { voice: null, isPreferredGender: false };
    }

    if (preferredAccent === 'en-GB') {
      // ─── UK MALE VOICES ───
      // Priority: Google UK English Male, Microsoft Ryan, Microsoft George, Daniel, Arthur, Oliver, or name includes 'Male'
      const ukMaleKeywords = ['uk english male', 'ryan', 'george', 'daniel', 'arthur', 'oliver', 'male'];

      // 1. UK voice that matches male keywords
      const ukMaleVoice = voices.find((v) => {
        const isUkLang = v.lang === 'en-GB' || v.lang === 'en_GB' || v.lang.toLowerCase() === 'en-gb';
        const nameLower = v.name.toLowerCase();
        return isUkLang && ukMaleKeywords.some((k) => nameLower.includes(k));
      });
      if (ukMaleVoice) return { voice: ukMaleVoice, isPreferredGender: true };

      // 2. Any English voice with UK/British and Male in name
      const anyUkMale = voices.find((v) => {
        const nameLower = v.name.toLowerCase();
        const hasUk = nameLower.includes('uk') || nameLower.includes('british') || nameLower.includes('united kingdom');
        return hasUk && ukMaleKeywords.some((k) => nameLower.includes(k));
      });
      if (anyUkMale) return { voice: anyUkMale, isPreferredGender: true };

      // 3. Fallback to any en-GB voice
      const anyUk = voices.find((v) => v.lang === 'en-GB' || v.lang === 'en_GB' || v.lang.toLowerCase() === 'en-gb');
      if (anyUk) return { voice: anyUk, isPreferredGender: false };

      // 4. Any English voice with UK in name
      const anyUkName = voices.find((v) => {
        const n = v.name.toLowerCase();
        return n.includes('uk') || n.includes('british');
      });
      if (anyUkName) return { voice: anyUkName, isPreferredGender: false };
    } else {
      // ─── US FEMALE VOICES ───
      // Priority: Google US English, Microsoft Aria, Microsoft Jenny, Microsoft Zira, Samantha, Ava
      const usFemaleKeywords = [
        'google us english',
        'aria',
        'jenny',
        'zira',
        'samantha',
        'ava',
        'female',
      ];

      // 1. US voice that matches female keywords
      const usFemaleVoice = voices.find((v) => {
        const isUsLang = v.lang === 'en-US' || v.lang === 'en_US' || v.lang.toLowerCase() === 'en-us';
        const nameLower = v.name.toLowerCase();
        return isUsLang && usFemaleKeywords.some((k) => nameLower.includes(k));
      });
      if (usFemaleVoice) return { voice: usFemaleVoice, isPreferredGender: true };

      // 2. Fallback to any en-US voice
      const anyUs = voices.find((v) => v.lang === 'en-US' || v.lang === 'en_US' || v.lang.toLowerCase() === 'en-us');
      if (anyUs) return { voice: anyUs, isPreferredGender: false };
    }

    // ─── General Fallback (English voices only — never assign non-English voice) ───
    const fallbackEn = voices.find((v) => v && typeof v.lang === 'string' && /^en([-_]|$)/i.test(v.lang)) || null;
    return { voice: fallbackEn, isPreferredGender: false };
  }

  /**
   * Get active voice details for UI display in Profile
   */
  getActiveVoiceDetails(preferredAccent) {
    const accent = preferredAccent || this.cachedSettings.accent || 'en-US';
    const { voice, isPreferredGender } = this.getBestVoice(accent);
    if (!voice) {
      return {
        name: 'Default Browser Voice',
        accent,
        isPreferredGender: false,
        note: 'Browser voice synthesis ready',
      };
    }

    const isMaleTarget = accent === 'en-GB';
    let note = '';
    if (isMaleTarget) {
      note = isPreferredGender
        ? 'UK Male voice active'
        : 'Default UK voice active (no native male voice detected on device)';
    } else {
      note = isPreferredGender
        ? 'US Female voice active'
        : 'Default US voice active';
    }

    return {
      name: voice.name,
      lang: voice.lang,
      accent,
      isPreferredGender,
      note,
    };
  }

  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  notifyListeners(speakingState) {
    this.isSpeaking = speakingState;
    this.listeners.forEach((fn) => {
      try {
        fn(speakingState);
      } catch {}
    });
  }

  stop() {
    if (this._activeResolve) {
      const resolve = this._activeResolve;
      this._activeResolve = null;
      resolve();
    }
    if (this.synth) {
      if (this.synth.speaking || this.synth.pending) {
        this.synth.cancel();
      }
      activeUtterance = null;
      this.notifyListeners(false);
    }
  }

  /** Alias for stop() — used by StoryBridgePage narrator mode. */
  cancel() {
    this.stop();
  }

  /**
   * Speak text and return a Promise that resolves when utterance ends or is cancelled.
   * Used for sequential "Play Full Story" narrator mode.
   * @param {string} text
   * @param {object} options
   */
  speakAsync(text, options = {}) {
    return new Promise((resolve) => {
      if (!this.synth || !text) { resolve(); return; }

      // Settle any previous pending speakAsync promise cleanly
      if (this._activeResolve) {
        const prevResolve = this._activeResolve;
        this._activeResolve = null;
        prevResolve();
      }

      if (this.synth.speaking || this.synth.pending) {
        this.synth.cancel();
      }
      this.notifyListeners(false);

      let settled = false;
      let fallbackTimer = null;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (fallbackTimer) clearTimeout(fallbackTimer);
        if (this._activeResolve === finish) {
          this._activeResolve = null;
        }
        this.notifyListeners(false);
        resolve();
      };

      this._activeResolve = finish;

      const activeAccent = normalizeLangTag(options.accent || this.cachedSettings.accent);
      const activeRate = options.rate !== undefined && options.rate !== null
        ? options.rate
        : this.cachedSettings.rate || 0.85;
      const activePitch = options.pitch !== undefined && options.pitch !== null
        ? options.pitch
        : this.cachedSettings.pitch || 1.0;

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = activeRate;
      utterance.pitch = activePitch;
      utterance.lang = activeAccent;

      const { voice } = this.getBestVoice(activeAccent);
      if (voice && voice.lang && /^en([-_]|$)/i.test(voice.lang)) {
        utterance.voice = voice;
      }

      activeUtterance = utterance;
      utterance.onstart = () => {
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        this.notifyListeners(true);
      };
      utterance.onend = () => {
        if (activeUtterance === utterance) activeUtterance = null;
        finish();
      };
      utterance.onerror = (e) => {
        if (activeUtterance === utterance) activeUtterance = null;
        if (e.error !== 'canceled' && e.error !== 'interrupted') {
          console.warn('TTS speakAsync error:', e);
        }
        finish();
      };

      try {
        this.synth.speak(utterance);
        // Guard for environments where speechSynthesis has no engine/voices and never fires onend
        fallbackTimer = setTimeout(() => {
          if (!this.synth.speaking && !this.synth.pending) {
            if (activeUtterance === utterance) activeUtterance = null;
            finish();
          }
        }, 600);
      } catch {
        if (activeUtterance === utterance) activeUtterance = null;
        finish();
      }
    });
  }

  /**
   * Speak an English word or sentence cleanly and SYNCHRONOUSLY inside user gesture
   * @param {string} text - text to pronounce
   * @param {object} options - optional { rate, pitch, accent }
   */
  speak(text, options = {}) {
    if (!this.synth || !text) return;

    // Only cancel when actually speaking or queued (avoids iOS Safari trap)
    if (this.synth.speaking || this.synth.pending) {
      this.synth.cancel();
    }
    this.notifyListeners(false);

    // Dynamic resolution of settings
    const activeAccent = normalizeLangTag(options.accent || this.cachedSettings.accent);
    const activeRate = options.rate !== undefined && options.rate !== null
      ? options.rate
      : this.cachedSettings.rate || 0.85;
    const activePitch = options.pitch !== undefined && options.pitch !== null
      ? options.pitch
      : this.cachedSettings.pitch || 1.0;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = activeRate;
    utterance.pitch = activePitch;
    utterance.lang = activeAccent;

    const { voice } = this.getBestVoice(activeAccent);
    if (voice && voice.lang && /^en([-_]|$)/i.test(voice.lang)) {
      utterance.voice = voice;
    }

    activeUtterance = utterance;

    utterance.onstart = () => {
      this.notifyListeners(true);
    };

    utterance.onend = () => {
      if (activeUtterance === utterance) activeUtterance = null;
      this.notifyListeners(false);
    };

    utterance.onerror = (e) => {
      if (activeUtterance === utterance) activeUtterance = null;
      if (e.error !== 'canceled' && e.error !== 'interrupted') {
        console.warn('TTS pronunciation error:', e);
      }
      this.notifyListeners(false);
    };

    try {
      this.synth.speak(utterance);
      this._ttsUnlocked = true;
    } catch {
      if (activeUtterance === utterance) activeUtterance = null;
      this.notifyListeners(false);
    }
  }
}

export const ttsService = new TTSService();
