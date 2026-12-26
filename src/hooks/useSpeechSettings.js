import { useState, useEffect, useCallback } from 'react';
import { ttsService } from '../services/ttsService';
import { storageService } from '../services/storageService';
import {
  DEFAULT_SPEECH_RATE,
  SPEECH_UPDATED_EVENT,
  normalizeSpeechRate,
} from '../constants/speech';

/**
 * Shared reactive hook for reading and updating global TTS settings
 * (voice accent/gender + Slow/Medium/Normal speed) across Explore, Word Details,
 * Preview Cards, and Settings without reload lag.
 */
export function useSpeechSettings() {
  const [speech, setSpeech] = useState(() => {
    const cached = ttsService.getSettings();
    return {
      ...cached,
      rate: normalizeSpeechRate(cached?.rate ?? DEFAULT_SPEECH_RATE),
      accent: cached?.accent === 'en-GB' ? 'en-GB' : 'en-US',
      voiceGender: cached?.accent === 'en-GB' ? 'male' : 'female',
    };
  });

  useEffect(() => {
    let active = true;

    storageService
      .getSpeechSettings()
      .then((saved) => {
        if (!active || !saved) return;
        const normalized = {
          ...saved,
          rate: normalizeSpeechRate(saved.rate),
        };
        ttsService.setSettings(normalized, { emit: false });
        setSpeech(normalized);
      })
      .catch(() => {});

    const handleSpeechUpdated = (event) => {
      const detail = event?.detail;
      if (!active || !detail || typeof detail !== 'object') return;
      setSpeech((prev) => ({
        ...prev,
        ...detail,
        rate: normalizeSpeechRate(detail.rate ?? prev.rate),
      }));
    };

    window.addEventListener(SPEECH_UPDATED_EVENT, handleSpeechUpdated);
    return () => {
      active = false;
      window.removeEventListener(SPEECH_UPDATED_EVENT, handleSpeechUpdated);
    };
  }, []);

  const updateSpeech = useCallback(async (updates = {}) => {
    const normalizedUpdates =
      updates.rate !== undefined
        ? { ...updates, rate: normalizeSpeechRate(updates.rate) }
        : { ...updates };
    ttsService.setSettings(normalizedUpdates);
    setSpeech((prev) => ({
      ...prev,
      ...ttsService.getSettings(),
    }));
    const saved = await storageService.updateSpeechSettings(normalizedUpdates);
    setSpeech(saved);
    return saved;
  }, []);

  const setRate = useCallback(
    (rate) => updateSpeech({ rate: normalizeSpeechRate(rate) }),
    [updateSpeech]
  );

  return { speech, setRate, updateSpeech };
}
