import { useSyncExternalStore } from 'react';
import { ttsService } from '../services/ttsService';

const subscribe = (onStoreChange) => ttsService.subscribe(onStoreChange);
const getSnapshot = () => ttsService.getState();

/**
 * Reactive hook subscribed to global ttsService playback state.
 * Returns { isPlaying, activeAudioId, audioError, errorAudioId, toggleSpeak, speak, stop, clearError }.
 */
export function useTTS() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  return {
    ...state,
    toggleSpeak: (text, audioId, options = {}) =>
      ttsService.toggleSpeak(text, audioId, { userInitiated: true, ...options }),
    speak: (text, options = {}) =>
      ttsService.speak(text, { userInitiated: true, ...options }),
    stop: () => ttsService.stop(),
    clearError: () => ttsService.clearError(),
  };
}
