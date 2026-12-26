/**
 * ttsService.js — Offline Web Speech API text-to-speech pronunciation service
 * With strictly prioritized US (Female) vs UK (Male) voices, dynamic rate control,
 * reactive playback state ({ isPlaying, activeAudioId, audioError }), toggle-to-stop,
 * and clear error surfacing when browser TTS fails or has no English voice.
 */
import { storageService } from './storageService';
import {
  DEFAULT_SPEECH_RATE,
  SPEECH_UPDATED_EVENT,
  normalizeSpeechRate,
} from '../constants/speech';

// Keep a module-level active utterance reference so iOS Safari / WebKit
// does not garbage-collect the utterance mid-speech and silently abort playback.
let activeUtterance = null;

function isIntentionalCancelError(errorCode) {
  return errorCode === 'canceled' || errorCode === 'interrupted';
}

function normalizeLangTag(accent) {
  if (!accent) return 'en-US';
  const lower = String(accent).toLowerCase();
  if (lower === 'uk' || lower === 'en-gb' || lower === 'en_gb' || lower === 'uk_male' || lower === 'uk_female') {
    return 'en-GB';
  }
  return 'en-US';
}

/**
 * Enforces the 2 genuinely distinct supported voices:
 *   • US Female (en-US / female)
 *   • UK Male   (en-GB / male)
 * Silently migrates legacy us_male → us_female and uk_female → uk_male.
 */
export function normalizeVoiceSettings(raw = {}) {
  const accentSource = raw?.accent || raw?.voiceId || raw?.voice || 'en-US';
  const accent = normalizeLangTag(accentSource);
  const voiceGender = accent === 'en-GB' ? 'male' : 'female';
  const rate = normalizeSpeechRate(raw?.rate);
  return {
    ...raw,
    accent,
    voiceGender,
    rate,
  };
}

function readInitialSpeechSettingsSync() {
  const fallback = {
    rate: DEFAULT_SPEECH_RATE,
    pitch: 1.0,
    accent: 'en-US',
    voiceGender: 'female',
  };
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const rawStr = localStorage.getItem('vocabflow_speech_settings');
    if (!rawStr) return fallback;
    const parsed = JSON.parse(rawStr);
    if (!parsed || typeof parsed !== 'object') return fallback;
    return normalizeVoiceSettings({ ...fallback, ...parsed });
  } catch {
    return fallback;
  }
}

class TTSService {
  constructor() {
    this.synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
    this.voices = [];
    this.isSpeaking = false;
    this.activeAudioId = null;
    this.audioError = null;
    this.errorAudioId = null;
    this._errorTimer = null;
    this.listeners = new Set();
    this.stateListeners = new Set();
    this._snapshot = {
      isPlaying: false,
      activeAudioId: null,
      audioError: null,
      errorAudioId: null,
    };
    this._ttsUnlocked = false;
    this._unlockAttached = false;
    this._utteranceSeq = 0;
    this.cachedSettings = readInitialSpeechSettingsSync();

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

    // Load initial settings from storage (auto-migrating legacy voice pairs & speeds)
    storageService.getSpeechSettings().then((settings) => {
      if (settings) {
        this.cachedSettings = normalizeVoiceSettings({ ...this.cachedSettings, ...settings });
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent(SPEECH_UPDATED_EVENT, { detail: this.cachedSettings })
          );
        }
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

  setSettings(newSettings, { emit = true } = {}) {
    this.cachedSettings = normalizeVoiceSettings({ ...this.cachedSettings, ...newSettings });
    if (emit && typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent(SPEECH_UPDATED_EVENT, { detail: this.cachedSettings })
      );
    }
  }

  getSettings() {
    return this.cachedSettings;
  }

  getState() {
    return this._snapshot;
  }

  getBestVoice(preferredAccent = 'en-US') {
    this.loadVoices();
    const voices = this.voices;
    if (!voices || voices.length === 0) {
      return { voice: null, isPreferredGender: false };
    }

    const accent = normalizeLangTag(preferredAccent);
    const gender = accent === 'en-GB' ? 'male' : 'female';
    const isUk = accent === 'en-GB';
    const maleKeywords = ['male', 'ryan', 'george', 'daniel', 'arthur', 'oliver', 'guy', 'davis', 'david', 'mark', 'andrew', 'brian', 'eric'];
    const femaleKeywords = ['female', 'google us english', 'aria', 'jenny', 'zira', 'samantha', 'ava', 'sonia', 'libby', 'serena', 'martha', 'emma', 'michelle'];
    const genderKeywords = gender === 'male' ? maleKeywords : femaleKeywords;

    const matchesLocale = (v) => {
      const lang = String(v?.lang || '').toLowerCase().replace('_', '-');
      return isUk ? lang === 'en-gb' : lang === 'en-us';
    };

    const exactMatch = voices.find((v) => matchesLocale(v) && genderKeywords.some((k) => v.name.toLowerCase().includes(k)));
    if (exactMatch) return { voice: exactMatch, isPreferredGender: true };

    const regionKeywords = isUk ? ['uk', 'british', 'united kingdom'] : ['us', 'american', 'united states'];
    const regionGenderMatch = voices.find((v) => {
      const n = v.name.toLowerCase();
      return regionKeywords.some((r) => n.includes(r)) && genderKeywords.some((k) => n.includes(k));
    });
    if (regionGenderMatch) return { voice: regionGenderMatch, isPreferredGender: true };

    const localeFallback = voices.find(matchesLocale);
    if (localeFallback) return { voice: localeFallback, isPreferredGender: false };

    const fallbackEn = voices.find((v) => v && typeof v.lang === 'string' && /^en([-_]|$)/i.test(v.lang)) || null;
    return { voice: fallbackEn, isPreferredGender: false };
  }

  getActiveVoiceDetails(preferredAccent) {
    const accent = normalizeLangTag(preferredAccent || this.cachedSettings.accent || 'en-US');
    const gender = accent === 'en-GB' ? 'male' : 'female';
    const { voice, isPreferredGender } = this.getBestVoice(accent, gender);
    if (!voice) {
      return {
        name: 'Default Browser Voice',
        accent,
        gender,
        isPreferredGender: false,
        note: 'No native English browser voice detected yet',
      };
    }

    const regionLabel = accent === 'en-GB' ? 'UK' : 'US';
    const genderLabel = gender === 'male' ? 'Male' : 'Female';
    const note = isPreferredGender
      ? `${regionLabel} ${genderLabel} voice active`
      : `Fallback ${regionLabel} voice active (${voice.name})`;

    return {
      name: voice.name,
      lang: voice.lang,
      accent,
      gender,
      isPreferredGender,
      note,
    };
  }

  /**
   * Legacy boolean listener kept for backwards compatibility.
   * Calls callback(isPlaying, fullState).
   */
  addListener(callback) {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  /**
   * Reactive state subscription returning unsubscribe function.
   * Immediately emits current state snapshot? No, callers read getState() for initial state.
   */
  subscribe(callback) {
    this.stateListeners.add(callback);
    return () => this.stateListeners.delete(callback);
  }

  _emitState() {
    this._snapshot = {
      isPlaying: this.isSpeaking,
      activeAudioId: this.activeAudioId,
      audioError: this.audioError,
      errorAudioId: this.errorAudioId,
    };
    const snapshot = this._snapshot;
    this.listeners.forEach((fn) => {
      try {
        fn(snapshot.isPlaying, snapshot);
      } catch {
        // ignore listener errors
      }
    });
    this.stateListeners.forEach((fn) => {
      try {
        fn(snapshot);
      } catch {
        // ignore listener errors
      }
    });
  }

  notifyListeners(speakingState, activeAudioId = null) {
    this.isSpeaking = Boolean(speakingState);
    this.activeAudioId = this.isSpeaking ? activeAudioId : null;
    this._emitState();
  }

  setError(message, audioId = null) {
    if (this._errorTimer) {
      clearTimeout(this._errorTimer);
      this._errorTimer = null;
    }
    this.audioError = message || null;
    this.errorAudioId = message ? audioId : null;
    this._emitState();
    if (message) {
      this._errorTimer = setTimeout(() => {
        this.audioError = null;
        this.errorAudioId = null;
        this._errorTimer = null;
        this._emitState();
      }, 5000);
    }
  }

  clearError() {
    if (this._errorTimer) {
      clearTimeout(this._errorTimer);
      this._errorTimer = null;
    }
    if (this.audioError || this.errorAudioId) {
      this.audioError = null;
      this.errorAudioId = null;
      this._emitState();
    }
  }

  stop() {
    this._utteranceSeq += 1;
    if (this._speakStartTimer) {
      clearTimeout(this._speakStartTimer);
      this._speakStartTimer = null;
    }
    if (this._activeResolve) {
      const resolve = this._activeResolve;
      this._activeResolve = null;
      resolve();
    }
    if (this.synth) {
      try {
        if (this.synth.speaking || this.synth.pending || this.synth.paused) {
          this.synth.cancel();
        }
      } catch {
        // ignore cancel failures on restricted browsers
      }
      activeUtterance = null;
    }
    this.notifyListeners(false, null);
  }

  /** Safely pauses active speech when supported by the browser. */
  pause() {
    if (!this.synth || typeof this.synth.pause !== 'function') return false;
    try {
      if (this.synth.speaking && !this.synth.paused) {
        this.synth.pause();
        return true;
      }
    } catch {
      // Some mobile OSes do not support pause reliably
    }
    return false;
  }

  /** Safely resumes paused speech when supported by the browser. */
  resume() {
    if (!this.synth || typeof this.synth.resume !== 'function') return false;
    try {
      if (this.synth.paused) {
        this.synth.resume();
        return true;
      }
    } catch {
      // ignore resume errors and let caller restart current sentence
    }
    return false;
  }

  /** Alias for stop() — used by StoryBridgePage narrator mode. */
  cancel() {
    this.stop();
  }

  /**
   * Toggle playback for a specific audio trigger button:
   * - If the same audioId is currently playing, stop playback cleanly.
   * - Otherwise speak the text associated with audioId.
   */
  toggleSpeak(text, audioId = null, options = {}) {
    const resolvedId = audioId || text || null;
    if (this.isSpeaking && this.activeAudioId === resolvedId) {
      this.stop();
      return false;
    }
    this.speak(text, { ...options, audioId: resolvedId });
    return true;
  }

  /**
   * Speak text and return a Promise that resolves when utterance ends or is cancelled.
   * Retries once with default system voice (voice = null, lang = 'en-US') before failing.
   * Used for sequential "Play Full Story" narrator mode.
   */
  speakAsync(text, options = {}) {
    return new Promise((resolve) => {
      if (!text) {
        resolve();
        return;
      }
      const audioId = options.audioId || 'full_story';
      if (!this.synth) {
        this.setError('এই ব্রাউজারে অডিও (TTS) চালু নেই।', audioId);
        resolve();
        return;
      }

      this.clearError();
      const seq = ++this._utteranceSeq;

      if (this._activeResolve) {
        const prevResolve = this._activeResolve;
        this._activeResolve = null;
        prevResolve();
      }

      try {
        if (this.synth.speaking || this.synth.pending || this.synth.paused) {
          this.synth.cancel();
        }
      } catch {
        // ignore cancel failures
      }
      this.notifyListeners(false, null);

      let settled = false;
      let fallbackTimer = null;
      const finish = () => {
        if (settled) return;
        settled = true;
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        if (this._activeResolve === finish) {
          this._activeResolve = null;
        }
        if (this._utteranceSeq === seq) {
          this.notifyListeners(false, null);
        }
        resolve();
      };

      this._activeResolve = finish;

      const activeAccent = normalizeLangTag(options.accent || this.cachedSettings.accent);
      const activeRate = options.rate !== undefined && options.rate !== null
        ? normalizeSpeechRate(options.rate)
        : normalizeSpeechRate(this.cachedSettings.rate);
      const activePitch = options.pitch !== undefined && options.pitch !== null
        ? options.pitch
        : this.cachedSettings.pitch || 1.0;
      const activeGender = options.voiceGender || this.cachedSettings.voiceGender;

      const runAttempt = (isFallbackRetry) => {
        if (settled || this._utteranceSeq !== seq) {
          finish();
          return;
        }
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }

        const utterance = new SpeechSynthesisUtterance(text);
        if (isFallbackRetry) {
          utterance.lang = 'en-US';
          utterance.voice = null;
        } else {
          utterance.lang = activeAccent;
          const { voice } = this.getBestVoice(activeAccent, activeGender);
          if (voice && voice.lang && /^en([-_]|$)/i.test(voice.lang)) {
            utterance.voice = voice;
          }
        }
        // Assign rate & pitch AFTER voice and lang so OS voices cannot reset rate to 1.0
        utterance.rate = activeRate;
        utterance.pitch = activePitch;

        activeUtterance = utterance;
        let started = false;
        this.notifyListeners(true, audioId);

        utterance.onstart = () => {
          if (this._utteranceSeq !== seq) return;
          started = true;
          if (fallbackTimer) {
            clearTimeout(fallbackTimer);
            fallbackTimer = null;
          }
          this.notifyListeners(true, audioId);
        };
        utterance.onend = () => {
          if (activeUtterance === utterance) activeUtterance = null;
          if (this._utteranceSeq !== seq) return;
          finish();
        };
        utterance.onerror = (e) => {
          if (activeUtterance === utterance) activeUtterance = null;
          if (this._utteranceSeq !== seq || isIntentionalCancelError(e?.error)) {
            finish();
            return;
          }
          if (!isFallbackRetry) {
            runAttempt(true);
            return;
          }
          this.setError('অডিও চালাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।', audioId);
          finish();
        };

        try {
          this.synth.speak(utterance);
          fallbackTimer = setTimeout(() => {
            if (settled || this._utteranceSeq !== seq || this.synth.paused) return;
            if (!started && !this.synth.speaking && !this.synth.pending) {
              if (activeUtterance === utterance) activeUtterance = null;
              if (!isFallbackRetry) {
                runAttempt(true);
                return;
              }
              this.setError('এই ডিভাইসে ইংরেজি ভয়েস পাওয়া যায়নি।', audioId);
              finish();
            }
          }, 700);
        } catch {
          if (activeUtterance === utterance) activeUtterance = null;
          if (!isFallbackRetry) {
            runAttempt(true);
            return;
          }
          this.setError('অডিও চালাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।', audioId);
          finish();
        }
      };

      runAttempt(false);
    });
  }

  /**
   * Speak an English word or sentence cleanly and SYNCHRONOUSLY inside user gesture.
   * Retries once with default system voice (voice = null, lang = 'en-US') before surfacing error.
   * @param {string} text - text to pronounce
   * @param {object} options - optional { rate, pitch, accent, audioId, userInitiated }
   */
  speak(text, options = {}) {
    if (!text) return false;
    const audioId = options.audioId || text;

    if (!this.synth) {
      if (options.userInitiated !== false) {
        this.setError('এই ব্রাউজারে অডিও (TTS) চালু নেই।', audioId);
      }
      return false;
    }

    this.clearError();
    const seq = ++this._utteranceSeq;

    if (this._speakStartTimer) {
      clearTimeout(this._speakStartTimer);
      this._speakStartTimer = null;
    }
    try {
      if (this.synth.speaking || this.synth.pending || this.synth.paused) {
        this.synth.cancel();
      }
    } catch {
      // ignore cancel failures
    }

    const activeAccent = normalizeLangTag(options.accent || this.cachedSettings.accent);
    const activeRate = options.rate !== undefined && options.rate !== null
      ? normalizeSpeechRate(options.rate)
      : normalizeSpeechRate(this.cachedSettings.rate);
    const activePitch = options.pitch !== undefined && options.pitch !== null
      ? options.pitch
      : this.cachedSettings.pitch || 1.0;
    const activeGender = options.voiceGender || this.cachedSettings.voiceGender;

    const runAttempt = (isFallbackRetry) => {
      if (this._utteranceSeq !== seq) return false;
      if (this._speakStartTimer) {
        clearTimeout(this._speakStartTimer);
        this._speakStartTimer = null;
      }

      const utterance = new SpeechSynthesisUtterance(text);
      if (isFallbackRetry) {
        utterance.lang = 'en-US';
        utterance.voice = null;
      } else {
        utterance.lang = activeAccent;
        const { voice } = this.getBestVoice(activeAccent, activeGender);
        if (voice && voice.lang && /^en([-_]|$)/i.test(voice.lang)) {
          utterance.voice = voice;
        }
      }
      // Assign rate & pitch AFTER voice and lang so OS voices cannot reset rate to 1.0
      utterance.rate = activeRate;
      utterance.pitch = activePitch;

      activeUtterance = utterance;
      let started = false;

      // Reflect playing immediately for responsive button toggle
      this.notifyListeners(true, audioId);

      utterance.onstart = () => {
        if (this._utteranceSeq !== seq) return;
        started = true;
        if (this._speakStartTimer) {
          clearTimeout(this._speakStartTimer);
          this._speakStartTimer = null;
        }
        this.notifyListeners(true, audioId);
      };

      utterance.onend = () => {
        if (this._speakStartTimer) {
          clearTimeout(this._speakStartTimer);
          this._speakStartTimer = null;
        }
        if (activeUtterance === utterance) activeUtterance = null;
        if (this._utteranceSeq !== seq) return;
        this.notifyListeners(false, null);
      };

      utterance.onerror = (e) => {
        if (this._speakStartTimer) {
          clearTimeout(this._speakStartTimer);
          this._speakStartTimer = null;
        }
        if (activeUtterance === utterance) activeUtterance = null;
        if (this._utteranceSeq !== seq || isIntentionalCancelError(e?.error)) {
          if (this._utteranceSeq === seq) {
            this.notifyListeners(false, null);
          }
          return;
        }
        if (!isFallbackRetry) {
          runAttempt(true);
          return;
        }
        if (options.userInitiated !== false) {
          this.setError('অডিও চালাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।', audioId);
        }
        this.notifyListeners(false, null);
      };

      try {
        this.synth.speak(utterance);
        this._ttsUnlocked = true;
        // Detect silent failure when browser has no TTS engine/voice available
        this._speakStartTimer = setTimeout(() => {
          if (this._utteranceSeq !== seq || this.synth.paused) return;
          if (!started && activeUtterance === utterance && !this.synth.speaking && !this.synth.pending) {
            activeUtterance = null;
            if (!isFallbackRetry) {
              runAttempt(true);
              return;
            }
            this.notifyListeners(false, null);
            if (options.userInitiated !== false) {
              this.setError('এই ডিভাইসে ইংরেজি ভয়েস পাওয়া যায়নি।', audioId);
            }
          }
        }, 900);
        return true;
      } catch {
        if (activeUtterance === utterance) activeUtterance = null;
        if (!isFallbackRetry) {
          return runAttempt(true);
        }
        this.notifyListeners(false, null);
        if (options.userInitiated !== false) {
          this.setError('অডিও চালাতে সমস্যা হয়েছে। আবার চেষ্টা করুন।', audioId);
        }
        return false;
      }
    };

    return runAttempt(false);
  }
}

export const ttsService = new TTSService();
