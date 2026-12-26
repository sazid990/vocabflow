/**
 * sfxService.js — Bulletproof 100% Offline Web Audio API Sound Effects Engine
 * Drops-style tactile feedback: 0 external assets, 0 network requests.
 * Compatible with Desktop browsers and iOS Safari (including older WebKit / iPhone 6s).
 */

const SFX_PREF_KEY = 'vf_sfx_enabled';
const LEGACY_PREFS_KEY = 'vocabflow_user_preferences';

class SFXService {
  constructor() {
    this.ctx = null;
    this._enabled = this._readInitialPreference();
    this._bufferUnlocked = false;
    this._listenersAttached = false;
    this._tickNoiseBuffer = null;

    if (typeof window !== 'undefined') {
      this._attachUnlockListeners();
    }
  }

  _readInitialPreference() {
    if (typeof window === 'undefined') return true;
    try {
      const direct = localStorage.getItem(SFX_PREF_KEY);
      if (direct === 'false') return false;
      if (direct === 'true') return true;

      const raw = localStorage.getItem(LEGACY_PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.soundEffects === false) {
          return false;
        }
      }
    } catch {
      // default enabled
    }
    return true;
  }

  /**
   * Synchronous preference getter
   */
  isSfxEnabled() {
    return this._enabled;
  }

  /**
   * Legacy alias for backwards compatibility
   */
  isSoundEnabled() {
    return this.isSfxEnabled();
  }

  /**
   * Synchronous preference setter + localStorage mirror
   */
  setSfxEnabled(enabled) {
    const val = Boolean(enabled);
    this._enabled = val;
    try {
      localStorage.setItem(SFX_PREF_KEY, val ? 'true' : 'false');
    } catch {
      // ignore storage quota / private mode
    }
  }

  _getOrCreateContext() {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }

      this.ctx.onstatechange = () => {
        if (this.ctx && this.ctx.state !== 'running') {
          this._bufferUnlocked = false;
        }
      };
    }

    return this.ctx;
  }

  /**
   * Plays a 1-sample silent buffer for iOS Safari / WebKit hardware unlock
   */
  _playSilentBuffer(ctx) {
    if (!ctx || this._bufferUnlocked) return;
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      this._bufferUnlocked = true;
    } catch {
      // ignore if context rejects before gesture
    }
  }

  /**
   * Synchronously unlocks/resumes AudioContext on user gesture.
   * Safe to call repeatedly across desktop and iOS Safari ('suspended' & 'interrupted').
   */
  unlock() {
    const ctx = this._getOrCreateContext();
    if (!ctx) return null;

    if (ctx.state !== 'running' && typeof ctx.resume === 'function') {
      try {
        ctx.resume().catch(() => {});
      } catch {
        // ignore resume sync error
      }
    }

    if (!this._bufferUnlocked) {
      this._playSilentBuffer(ctx);
    }

    return ctx;
  }

  _attachUnlockListeners() {
    if (this._listenersAttached || typeof window === 'undefined') return;
    this._listenersAttached = true;

    const handleGesture = () => {
      if (!this.ctx || this.ctx.state !== 'running' || !this._bufferUnlocked) {
        this.unlock();
      }
    };

    const opts = { capture: true, passive: true };
    window.addEventListener('pointerdown', handleGesture, opts);
    window.addEventListener('touchstart', handleGesture, opts);
    window.addEventListener('click', handleGesture, opts);
    window.addEventListener('keydown', handleGesture, opts);
  }

  /**
   * Core scheduler: calls ctx.resume() synchronously and schedules oscillators
   * right inside the user gesture call stack (critical for iOS Safari WebKit).
   */
  _schedule(drawFn, options = {}) {
    if (!options?.force && !this.isSfxEnabled()) return;

    try {
      const ctx = this._getOrCreateContext();
      if (!ctx) return;

      if (ctx.state === 'running') {
        drawFn(ctx, ctx.currentTime);
        return;
      }

      // Synchronously resume & unlock hardware right inside the user gesture
      if (typeof ctx.resume === 'function') {
        try {
          const maybePromise = ctx.resume();
          if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch(() => {});
          }
        } catch {
          // ignore sync resume errors
        }
      }
      this._playSilentBuffer(ctx);

      // Schedule immediately inside the gesture call stack so WebKit does NOT drop it
      // after leaving the user-gesture turn in a Promise.then().
      try {
        drawFn(ctx, ctx.currentTime);
      } catch {
        // Fallback only if synchronous scheduling threw before context transitioned
        if (typeof ctx.resume === 'function') {
          const retry = ctx.resume();
          if (retry && typeof retry.then === 'function') {
            retry
              .then(() => {
                try {
                  drawFn(ctx, ctx.currentTime);
                } catch {
                  // AudioContext timing guard
                }
              })
              .catch(() => {});
          }
        }
      }
    } catch {
      // AudioContext policy guard
    }
  }

  /**
   * Helper: Play a marimba-like harmonic tone with clean ADSR envelope (never clicks, never clips)
   */
  _tone(ctx, {
    type = 'sine',
    freq = 440,
    endFreq = null,
    startTime = ctx.currentTime,
    duration = 0.12,
    attack = 0.005,
    peak = 0.22,
    lowpassFreq = null,
  }) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freq), startTime);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), startTime + duration);
    }

    const safePeak = Math.min(0.3, Math.max(0.01, peak));
    const safeAttack = Math.min(attack, duration * 0.4);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(safePeak, startTime + safeAttack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    if (lowpassFreq) {
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(lowpassFreq, startTime);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  /**
   * Cached ultra-short white-noise impulse buffer for crisp tactile UI micro-ticks
   */
  _getTickNoiseBuffer(ctx) {
    if (this._tickNoiseBuffer && this._tickNoiseBuffer.sampleRate === ctx.sampleRate) {
      return this._tickNoiseBuffer;
    }
    const sampleCount = Math.max(64, Math.floor(ctx.sampleRate * 0.016));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i += 1) {
      const env = Math.pow(1 - i / sampleCount, 3.2);
      data[i] = (Math.random() * 2 - 1) * env;
    }
    this._tickNoiseBuffer = buffer;
    return buffer;
  }

  /**
   * 1. Ultra-short crisp tactile micro-tick (~14ms, high-passed ~2000Hz impulse at low gain)
   * Used for buttons, tabs, option cards, modal triggers (zero low-end drum thump)
   */
  playTap(options = {}) {
    this._schedule((ctx, now) => {
      // Soft damped high-pass filtered impulse (crisp micro-tick)
      try {
        const noise = ctx.createBufferSource();
        noise.buffer = this._getTickNoiseBuffer(ctx);

        const highpass = ctx.createBiquadFilter();
        highpass.type = 'highpass';
        highpass.frequency.setValueAtTime(2100, now);
        highpass.Q.setValueAtTime(0.8, now);

        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.035, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);

        noise.connect(highpass);
        highpass.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noise.start(now);
        noise.stop(now + 0.016);
      } catch {
        // Noise buffer optional fallback
      }

      // Delicate high-frequency crystalline transient (~2150Hz, 12ms, flat pitch)
      this._tone(ctx, {
        type: 'sine',
        freq: 2150,
        startTime: now,
        duration: 0.012,
        attack: 0.001,
        peak: 0.025,
      });
    }, options);
  }

  /**
   * 2. Bright warm ascending marimba chime (C5 -> E5 -> G5 sparkle, ~220ms)
   * Used for correct answers
   */
  playCorrect(options = {}) {
    this._schedule((ctx, now) => {
      const notes = [
        { freq: 523.25, offset: 0, dur: 0.11, peak: 0.2 },     // C5
        { freq: 659.25, offset: 0.065, dur: 0.14, peak: 0.22 }, // E5
        { freq: 783.99, offset: 0.13, dur: 0.18, peak: 0.19 },  // G5 sparkle
      ];

      notes.forEach(({ freq, offset, dur, peak }) => {
        const t = now + offset;
        this._tone(ctx, {
          type: 'sine',
          freq,
          startTime: t,
          duration: dur,
          attack: 0.006,
          peak,
        });
        // Warm wooden marimba overtone
        this._tone(ctx, {
          type: 'triangle',
          freq: freq * 2,
          startTime: t,
          duration: dur * 0.45,
          attack: 0.004,
          peak: peak * 0.22,
          lowpassFreq: 2600,
        });
      });
    }, options);
  }

  /**
   * 3. Clear gentle low descending muted thud (~210Hz -> 145Hz triangle wave, ~240ms)
   * Audible on laptop & phone speakers without being harsh
   */
  playWrong(options = {}) {
    this._schedule((ctx, now) => {
      this._tone(ctx, {
        type: 'triangle',
        freq: 210,
        endFreq: 145,
        startTime: now,
        duration: 0.24,
        attack: 0.008,
        peak: 0.27,
        lowpassFreq: 560,
      });
      // Subtle soft low reinforcement body
      this._tone(ctx, {
        type: 'sine',
        freq: 195,
        endFreq: 130,
        startTime: now + 0.015,
        duration: 0.2,
        attack: 0.008,
        peak: 0.14,
      });
    }, options);
  }

  /**
   * 4. Satisfying rising pop (~440Hz -> 660Hz, ~130ms)
   * Used when matching pairs in QuickPairMatchGame or snapping a tile in SyllableBuilderGame
   */
  playMatch(options = {}) {
    this._schedule((ctx, now) => {
      this._tone(ctx, {
        type: 'sine',
        freq: 440,
        endFreq: 660,
        startTime: now,
        duration: 0.13,
        attack: 0.005,
        peak: 0.22,
      });
      this._tone(ctx, {
        type: 'sine',
        freq: 880,
        endFreq: 1320,
        startTime: now + 0.02,
        duration: 0.09,
        attack: 0.004,
        peak: 0.07,
      });
    }, options);
  }

  /**
   * 5. Subtle pitch-escalating chime for consecutive correct answers (2x, 3x+)
   */
  playCombo(streakCount = 2, options = {}) {
    const semitoneScale = [0, 2, 4, 5, 7, 9, 12];
    const stepIndex = Math.min(Math.max(0, (Number(streakCount) || 2) - 2), semitoneScale.length - 1);
    const ratio = Math.pow(2, semitoneScale[stepIndex] / 12);

    this._schedule((ctx, now) => {
      const notes = [
        { freq: 523.25 * ratio, offset: 0, dur: 0.11, peak: 0.2 },
        { freq: 659.25 * ratio, offset: 0.06, dur: 0.14, peak: 0.22 },
        { freq: 783.99 * ratio, offset: 0.12, dur: 0.2, peak: 0.23 },
      ];

      notes.forEach(({ freq, offset, dur, peak }) => {
        const t = now + offset;
        this._tone(ctx, {
          type: 'sine',
          freq,
          startTime: t,
          duration: dur,
          attack: 0.005,
          peak,
        });
        this._tone(ctx, {
          type: 'triangle',
          freq: freq * 2,
          startTime: t,
          duration: dur * 0.4,
          attack: 0.004,
          peak: peak * 0.22,
          lowpassFreq: 3200,
        });
      });
    }, options);
  }

  /**
   * 6. Warm celebratory 4-note ascending major arpeggio fanfare (C5 -> E5 -> G5 -> C6, ~550ms)
   * Used when finishing a micro-batch, review session, challenge, or unlocking a milestone
   */
  playComplete(options = {}) {
    this._schedule((ctx, now) => {
      const notes = [
        { freq: 523.25, offset: 0, dur: 0.18, peak: 0.19 },     // C5
        { freq: 659.25, offset: 0.095, dur: 0.18, peak: 0.2 },  // E5
        { freq: 783.99, offset: 0.19, dur: 0.2, peak: 0.22 },   // G5
        { freq: 1046.5, offset: 0.285, dur: 0.28, peak: 0.24 }, // C6
      ];

      notes.forEach(({ freq, offset, dur, peak }) => {
        const t = now + offset;
        this._tone(ctx, {
          type: 'sine',
          freq,
          startTime: t,
          duration: dur,
          attack: 0.007,
          peak,
        });
        this._tone(ctx, {
          type: 'triangle',
          freq: freq * 2,
          startTime: t,
          duration: dur * 0.45,
          attack: 0.005,
          peak: peak * 0.18,
          lowpassFreq: 3200,
        });
      });

      // Subtle warm chord pad on the final C6 peak
      this._tone(ctx, {
        type: 'sine',
        freq: 659.25,
        startTime: now + 0.285,
        duration: 0.26,
        attack: 0.015,
        peak: 0.09,
      });
    }, options);
  }

  /**
   * Backwards-compatible settings test chime
   */
  playTestChime() {
    this.playCorrect({ force: true });
  }
}

export const sfxService = new SFXService();
