import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  User,
  Sliders,
  Volume2,
  Database,
  Download,
  Upload,
  RotateCcw,
  Play,
  Square,
  AlertCircle,
  Bell,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { CloudAccountCard } from '../components/account/CloudAccountCard';
import { ThemeSwitcher } from '../components/common/ThemeSwitcher';
import { SpeechSpeedControl } from '../components/common/SpeechSpeedControl';
import { useAuth } from '../context/useAuth';
import { useTTS } from '../hooks/useTTS';
import { storageService } from '../services/storageService';
import { ttsService } from '../services/ttsService';
import { sfxService } from '../services/sfxService';
import { goalReminderService } from '../services/goalReminderService';
import {
  DEFAULT_SPEECH_RATE,
  SPEECH_UPDATED_EVENT,
  getSpeechSpeedPreset,
  normalizeSpeechRate,
} from '../constants/speech';

export function SettingsPage() {
  const navigate = useNavigate();
  const { dataVersion, user, resetAllLearningProgress } = useAuth();
  const { isPlaying: isTTSPlaying, activeAudioId: activeTTSId, audioError: ttsError, errorAudioId: ttsErrorId, toggleSpeak } = useTTS();
  const fileInputRef = useRef(null);
  const testVoiceAudioId = 'settings_test_voice';
  const isTestingVoice = isTTSPlaying && activeTTSId === testVoiceAudioId;
  const hasTestVoiceError = Boolean(ttsError) && ttsErrorId === testVoiceAudioId;

  // States
  const [profile, setProfile] = useState({ displayName: '' });
  const [preferences, setPreferences] = useState({
    startingLevel: 'A0',
    dailyGoal: 10,
    listeningExercises: true,
    autoPlayAudio: true,
    soundEffects: true,
    bengaliAssist: true,
    motivationalCheers: true,
    goalReminderEnabled: true,
  });
  const [notifPermission, setNotifPermission] = useState(() =>
    goalReminderService.getNotificationPermissionState()
  );
  const [speech, setSpeech] = useState(() => {
    const cached = ttsService.getSettings();
    return {
      rate: normalizeSpeechRate(cached?.rate ?? DEFAULT_SPEECH_RATE),
      accent: cached?.accent === 'en-GB' ? 'en-GB' : 'en-US',
      voiceGender: cached?.accent === 'en-GB' ? 'male' : 'female',
    };
  });
  const [saveStatus, setSaveStatus] = useState('');
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [resetFeedback, setResetFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    async function loadSettings() {
      try {
        const [userProf, userPrefs, speechSettings, userStats] = await Promise.all([
          storageService.getUserProfile(),
          storageService.getUserPreferences(),
          storageService.getSpeechSettings(),
          storageService.getUserStats(),
        ]);
        if (active) {
          setProfile(userProf);
          setPreferences({
            ...userPrefs,
            bengaliAssist: userPrefs?.bengaliAssist ?? true,
            dailyGoal: userStats.dailyGoal || userPrefs.dailyGoal || 20,
          });
          setSpeech(speechSettings);
        }
      } catch {
        // Fallback defaults
      }
    }
    loadSettings();
    const handleSpeechUpdated = (event) => {
      const detail = event?.detail;
      if (active && detail && typeof detail === 'object') {
        setSpeech((prev) => ({
          ...prev,
          ...detail,
          rate: normalizeSpeechRate(detail.rate ?? prev.rate),
        }));
      }
    };
    window.addEventListener(SPEECH_UPDATED_EVENT, handleSpeechUpdated);
    return () => {
      active = false;
      window.removeEventListener(SPEECH_UPDATED_EVENT, handleSpeechUpdated);
    };
  }, [dataVersion]);

  const showSavedNotice = () => {
    setSaveStatus('Saved!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleProfileChange = async (displayName) => {
    const updated = await storageService.updateUserProfile({ displayName });
    setProfile(updated);
    showSavedNotice();
  };

  const handlePrefToggle = async (key) => {
    const newVal = !preferences[key];
    if (key === 'soundEffects') {
      sfxService.setSfxEnabled(newVal);
      if (newVal) {
        sfxService.playCorrect({ force: true });
      }
    } else {
      sfxService.playTap();
    }
    const updated = await storageService.updateUserPreferences({ [key]: newVal });
    setPreferences(updated);
    if (key === 'goalReminderEnabled' && newVal) {
      const perm = await goalReminderService.requestReminderPermission();
      setNotifPermission(perm);
    }
    showSavedNotice();
  };

  const handleRequestReminderPermission = async () => {
    sfxService.playTap();
    const perm = await goalReminderService.requestReminderPermission();
    setNotifPermission(perm);
    showSavedNotice();
  };

  const handleStartingLevelChange = async (startingLevel) => {
    sfxService.playTap();
    const updated = await storageService.updateUserPreferences({ startingLevel });
    setPreferences(updated);
    showSavedNotice();
  };

  const handleGoalChange = async (newGoal) => {
    sfxService.playTap();
    await storageService.updateUserStats({ dailyGoal: newGoal });
    const updated = await storageService.updateUserPreferences({ dailyGoal: newGoal });
    setPreferences(updated);
    showSavedNotice();
  };

  const handleSpeechChange = async (updates) => {
    sfxService.playTap();
    ttsService.setSettings(updates);
    const updated = await storageService.updateSpeechSettings(updates);
    setSpeech(updated);
    showSavedNotice();
  };

  const handleTestSpeech = () => {
    toggleSpeak('Hello! Welcome to VocabFlow. Great to practice with you!', testVoiceAudioId, {
      rate: speech.rate,
      accent: speech.accent,
      voiceGender: speech.voiceGender,
      userInitiated: true,
    });
  };

  const handleExportBackup = async () => {
    sfxService.playTap();
    try {
      const data = await storageService.exportAllData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `vocabflow-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert('Failed to export backup.');
    }
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const reader = new FileReader();
      reader.onload = async (evt) => {
        try {
          const parsed = JSON.parse(evt.target.result);
          await storageService.importBackupData(parsed);
          alert('Backup restored successfully! The page will now reload.');
          window.location.reload();
        } catch (err) {
          alert(`Invalid backup file: ${err.message}`);
        }
      };
      reader.readAsText(file);
    } catch {
      alert('Could not read file.');
    }
  };

  const handleResetConfirmed = async () => {
    if (resetting) return;
    sfxService.playTap();
    setResetting(true);
    setResetFeedback(null);

    try {
      const result = await resetAllLearningProgress();
      setShowResetModal(false);

      if (result.cloudStatus === 'synced') {
        setResetFeedback({
          type: 'success',
          text: 'All learning progress has been reset both on this device and in your Google cloud backup. Your account, display name, and theme are preserved.',
        });
      } else if (result.cloudStatus === 'guest') {
        setResetFeedback({
          type: 'success',
          text: 'All local learning progress has been reset to zero. Your display name and theme are preserved.',
        });
      } else if (result.cloudStatus === 'offline') {
        setResetFeedback({
          type: 'warning',
          text: 'Local progress was reset, but you are currently offline so cloud backup could not be updated yet. It will overwrite automatically once you reconnect and sync.',
        });
      } else {
        setResetFeedback({
          type: 'warning',
          text: `Local progress was reset, but overwriting cloud backup failed (${result.error?.code || result.error?.message || 'unknown error'}). Try again once online so old cloud progress is replaced.`,
        });
      }
    } catch (err) {
      setShowResetModal(false);
      setResetFeedback({
        type: 'warning',
        text: `Could not complete reset: ${err?.message || 'unknown error'}.`,
      });
    } finally {
      setResetting(false);
    }
  };

  return (
    <div
      data-testid="settings-page-container"
      className="space-y-6 w-full max-w-xl md:max-w-4xl xl:max-w-5xl mx-auto md:px-2 lg:px-4 pb-12"
    >
      {/* ─── Top Navigation Bar ─── */}
      <div className="flex items-center justify-between gap-4 border-b border-[var(--border-light)] pb-4">
        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            navigate('/profile');
          }}
          className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs lg:text-sm font-bold text-[var(--text)] hover:border-[var(--primary)] transition-all touch-target cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Profile</span>
        </button>

        <div className="text-center">
          <h1 className="text-lg lg:text-xl font-black text-[var(--text)] tracking-tight">
            Settings & Preferences
          </h1>
          <p className="text-xs text-[var(--text-muted)] font-bengali">
            অ্যাপ সেটিংস ও ব্যক্তিগত পছন্দ
          </p>
        </div>

        <div className="w-20 text-right">
          {saveStatus && (
            <span className="text-xs font-bold text-[#1B365D] dark:text-[#BFD7FF] sepia:text-[#8F2F27] animate-pulse">
              ✓ {saveStatus}
            </span>
          )}
        </div>
      </div>

      {/* ─── Section 1: Profile & Account ─── */}
      <Card className="p-5 md:p-6 lg:p-7 space-y-4">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center">
            <User className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm lg:text-base font-bold text-[var(--text)]">Profile & Account</h2>
            <p className="text-xs text-[var(--text-muted)]">Your learner identity and offline mode</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 items-start pt-1">
          {/* Display Name Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[var(--text)] block">
              Learner Display Name
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={profile.displayName}
                onChange={(e) => setProfile({ ...profile, displayName: e.target.value })}
                onBlur={(e) => handleProfileChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    sfxService.playTap();
                    handleProfileChange(profile.displayName);
                    e.currentTarget.blur();
                  }
                }}
                maxLength={24}
                className="flex-1 px-3.5 py-2 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-sm font-semibold text-[var(--text)] focus:border-[var(--primary)] focus:outline-hidden"
                placeholder={user?.displayName || 'Learner'}
              />
              <button
                type="button"
                onClick={() => {
                  sfxService.playTap();
                  handleProfileChange(profile.displayName);
                }}
                className="px-4 py-2 rounded-xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white text-xs font-bold touch-target transition-all cursor-pointer shrink-0"
              >
                Save
              </button>
            </div>
            <p className="text-[11px] text-[var(--text-muted)]">
              This name appears on your profile and milestone certificates.
            </p>
          </div>

          {/* Cloud Sync & Google Account Card */}
          <CloudAccountCard
            showNameEditor={false}
            onDisplayNameUpdated={(prof) => setProfile(prof)}
          />
        </div>
      </Card>

      {/* ─── Section 2: Learning & Audio Controls ─── */}
      <Card className="p-5 lg:p-6 space-y-5">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--secondary-subtle)] text-[var(--secondary)] flex items-center justify-center">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm lg:text-base font-bold text-[var(--text)]">Learning & Controls</h2>
            <p className="text-xs text-[var(--text-muted)]">Configure daily pace and exercise types</p>
          </div>
        </div>

        {/* Daily Study Goal */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <label className="text-xs font-bold text-[var(--text)] block">
                Daily Study Goal
              </label>
              <span
                data-testid="settings-active-daily-goal"
                className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-[var(--primary-subtle)] text-[var(--primary-text)]"
              >
                {preferences.dailyGoal} / day
              </span>
            </div>
            <span className="text-xs font-bengali text-[var(--text-muted)]">
              নতুন শব্দ + রিভিউ + স্টোরি গণনা হয়
            </span>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {[
              { count: 5, pace: 'Easy' },
              { count: 10, pace: 'Beginner' },
              { count: 15, pace: 'Steady' },
              { count: 20, pace: 'Dedicated' },
              { count: 30, pace: 'Intense' },
              { count: 50, pace: 'Master' },
            ].map((item) => (
              <button
                key={item.count}
                type="button"
                onClick={() => handleGoalChange(item.count)}
                className={`p-2.5 rounded-2xl border text-center transition-all touch-target select-none cursor-pointer ${
                  preferences.dailyGoal === item.count
                    ? 'bg-[var(--primary-subtle)] border-[var(--primary)] text-[var(--primary-text)] font-bold ring-1 ring-[var(--primary)]'
                    : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                <span className="block text-sm font-extrabold">{item.count}</span>
                <span className="block text-[10px] mt-0.5">{item.pace}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Starting CEFR Level */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--text)] block">
            Curriculum Starting Level
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {['A0', 'A1', 'A2', 'B1', 'B2', 'C1'].map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => handleStartingLevelChange(lvl)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all touch-target select-none cursor-pointer ${
                  preferences.startingLevel === lvl
                    ? 'bg-[var(--primary)] text-white shadow-xs'
                    : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        {/* Learning Toggles */}
        <div className="space-y-3 pt-2">
          {/* Listening Exercises */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]">
            <div className="space-y-0.5 pr-2">
              <span className="text-xs font-bold text-[var(--text)] block">Listening Exercises</span>
              <p className="text-[11px] text-[var(--text-muted)]">
                Include audio-based listening comprehension mini-games in micro-batches
              </p>
            </div>
            <button
              type="button"
              aria-label="Toggle Listening Exercises"
              onClick={() => handlePrefToggle('listeningExercises')}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                preferences.listeningExercises ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  preferences.listeningExercises ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Auto-play Audio */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]">
            <div className="space-y-0.5 pr-2">
              <span className="text-xs font-bold text-[var(--text)] block">Auto-Play Audio</span>
              <p className="text-[11px] text-[var(--text-muted)]">
                Automatically pronounce words during exercises and preview cards
              </p>
            </div>
            <button
              type="button"
              aria-label="Toggle Auto-Play Audio"
              onClick={() => handlePrefToggle('autoPlayAudio')}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                preferences.autoPlayAudio ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  preferences.autoPlayAudio ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Sound Effects (SFX) + Preview Panel */}
          <div className="p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5 pr-2">
                <span className="text-xs font-bold text-[var(--text)] block">Sound Effects (SFX)</span>
                <p className="text-[11px] text-[var(--text-muted)]">
                  Synthesized chimes for button taps, answers, matches, and completion chords
                </p>
                <p className="text-[11px] text-[var(--text-muted)] pt-0.5">
                  iPhone users: ensure the physical Silent/Ring switch on the side is OFF for sound effects.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handlePrefToggle('soundEffects')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  preferences.soundEffects ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700'
                }`}
                aria-label="Toggle Sound Effects"
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                    preferences.soundEffects ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Compact Preview Sounds Row */}
            <div className="pt-2.5 border-t border-[var(--border-light)] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)] shrink-0">
                Preview Sounds
              </span>
              <div className="grid grid-cols-4 gap-1.5 sm:flex sm:items-center">
                <button
                  type="button"
                  onClick={() => sfxService.playTap({ force: true })}
                  className="px-2.5 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] font-bold text-[var(--text)] hover:bg-[var(--surface-hover)] hover:border-[var(--primary)]/50 active:scale-95 transition-all cursor-pointer touch-target"
                >
                  Tap
                </button>
                <button
                  type="button"
                  onClick={() => sfxService.playCorrect({ force: true })}
                  className="px-2.5 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] font-bold text-[var(--text)] hover:bg-[var(--surface-hover)] hover:border-[var(--primary)]/50 active:scale-95 transition-all cursor-pointer touch-target"
                >
                  Correct
                </button>
                <button
                  type="button"
                  onClick={() => sfxService.playWrong({ force: true })}
                  className="px-2.5 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] font-bold text-[var(--text)] hover:bg-[var(--surface-hover)] hover:border-[var(--primary)]/50 active:scale-95 transition-all cursor-pointer touch-target"
                >
                  Wrong
                </button>
                <button
                  type="button"
                  onClick={() => sfxService.playComplete({ force: true })}
                  className="px-2.5 py-1.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[11px] font-bold text-[var(--text)] hover:bg-[var(--surface-hover)] hover:border-[var(--primary)]/50 active:scale-95 transition-all cursor-pointer touch-target"
                >
                  Complete
                </button>
              </div>
            </div>
          </div>

          {/* Bengali Subtitles & Assists */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]">
            <div className="space-y-0.5 pr-2">
              <span className="text-xs font-bold text-[var(--text)]">Bengali Subtitles & Assists</span>
              <p className="text-xs text-[var(--text-muted)] font-bengali">
                প্রতিটি শব্দের সাথে বাংলা অর্থ ও উদাহরণ বাক্য প্রদর্শন
              </p>
            </div>
            <button
              type="button"
              onClick={() => handlePrefToggle('bengaliAssist')}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                preferences.bengaliAssist ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  preferences.bengaliAssist ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Daily Goal Reminder (24h) */}
          <div
            data-testid="daily-goal-reminder-row"
            className="flex flex-col gap-2.5 p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-0.5 pr-2 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-[var(--primary-text)] shrink-0" />
                  <span className="text-xs font-bold text-[var(--text)]">
                    Daily Goal Reminder (24h)
                  </span>
                  <span
                    data-testid="reminder-permission-badge"
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] ${
                      preferences.goalReminderEnabled === false
                        ? 'font-bengali text-[var(--text-muted)]'
                        : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {preferences.goalReminderEnabled === false
                      ? 'বন্ধ আছে'
                      : notifPermission === 'granted'
                      ? 'Alerts On'
                      : notifPermission === 'denied'
                      ? 'Blocked (In-App Active)'
                      : notifPermission === 'unsupported'
                      ? 'In-App Only'
                      : 'In-App Active'}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] font-bengali">
                  দৈনিক লক্ষ্য অসম্পূর্ণ থাকলে পরের দিন সম্পন্ন ও বাকি সংখ্যাসহ রিমাইন্ডার দেখাবে
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={preferences.goalReminderEnabled !== false}
                aria-label="Toggle Daily Goal Reminder (24h)"
                data-testid="daily-goal-reminder-toggle"
                onClick={() => handlePrefToggle('goalReminderEnabled')}
                className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  preferences.goalReminderEnabled !== false ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700 sepia:bg-[#D4C5A8]'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white sepia:bg-[#FFFDF7] shadow-xs transition-transform ${
                    preferences.goalReminderEnabled !== false ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {preferences.goalReminderEnabled !== false && notifPermission === 'default' && (
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--border-light)]">
                <span className="text-xs text-[var(--text-muted)] font-bengali">
                  ব্রাউজার নোটিফিকেশন চালু করুন (ঐচ্ছিক)
                </span>
                <button
                  type="button"
                  data-testid="enable-reminder-permission-btn"
                  onClick={handleRequestReminderPermission}
                  className="px-3 py-1 rounded-lg bg-[var(--primary-subtle)] border border-[var(--border)] text-[11px] font-bold text-[var(--primary-text)] hover:border-[var(--primary)] transition-colors cursor-pointer shrink-0"
                >
                  Enable Alerts
                </button>
              </div>
            )}
          </div>

          {/* Motivational Cheers */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)]">
            <div className="space-y-0.5 pr-2">
              <span className="text-xs font-bold text-[var(--text)]">Motivational Cheers & Animations</span>
              <p className="text-xs text-[var(--text-muted)] font-bengali">
                মাইলফলক অর্জন ও সেশন সমাপ্তিতে উৎসাহমূলক বার্তা প্রদর্শন
              </p>
            </div>
            <button
              type="button"
              onClick={() => handlePrefToggle('motivationalCheers')}
              className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                preferences.motivationalCheers ? 'bg-[var(--primary)]' : 'bg-gray-300 dark:bg-gray-700'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                  preferences.motivationalCheers ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </Card>

      {/* ─── Sections 3 & 4: Balanced 2-Column Desktop Grid ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
      {/* ─── Section 3: Voice & Appearance ─── */}
      <Card className="p-5 md:p-6 space-y-5">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-9 h-9 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 flex items-center justify-center">
            <Volume2 className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm lg:text-base font-bold text-[var(--text)]">Voice & Appearance</h2>
            <p className="text-xs text-[var(--text-muted)]">Theme mode and speech synthesizer controls</p>
          </div>
        </div>

        {/* Theme Switcher */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--text)] block">
            Visual Reading Palette
          </label>
          <ThemeSwitcher variant="cards" testIdPrefix="settings-theme" />
        </div>

        {/* Voice Accent & Gender (2 distinct verified voices: US Female & UK Male) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-[var(--text)] block">
            Voice Accent &amp; Gender
          </label>
          <div
            data-testid="voice-options-grid"
            className="grid grid-cols-2 gap-2"
          >
            {[
              { accent: 'en-US', voiceGender: 'female', flag: '🇺🇸', title: 'US Female', sub: 'Natural American' },
              { accent: 'en-GB', voiceGender: 'male', flag: '🇬🇧', title: 'UK Male', sub: 'British / Oxford' },
            ].map((opt) => {
              const isSelected = (speech.accent === 'en-GB' ? 'en-GB' : 'en-US') === opt.accent;
              return (
                <button
                  key={`${opt.accent}_${opt.voiceGender}`}
                  type="button"
                  aria-pressed={isSelected}
                  data-testid={`voice-option-${opt.accent === 'en-GB' ? 'uk-male' : 'us-female'}`}
                  onClick={() => handleSpeechChange({ accent: opt.accent, voiceGender: opt.voiceGender })}
                  className={`p-3 rounded-2xl border text-left transition-all touch-target select-none cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--primary-subtle)] border-[var(--primary)] text-[var(--primary-text)] font-bold ring-1 ring-[var(--primary)]'
                      : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span className="block text-xs font-bold">{opt.flag} {opt.title}</span>
                  <span className="block text-[10px] text-[var(--text-muted)] mt-0.5">{opt.sub}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            {ttsService.getActiveVoiceDetails(speech.accent).note}
          </p>
        </div>

        {/* Speech Speed & Test Button (Unified 3 presets: Slow / Medium / Normal) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <label className="text-xs font-bold text-[var(--text)]">
              Pronunciation Speed
            </label>
            <span
              data-testid="settings-active-speed-label"
              className="text-xs font-bold text-[var(--primary-text)]"
            >
              {getSpeechSpeedPreset(speech.rate).label}{' '}
              <span className="font-mono">({getSpeechSpeedPreset(speech.rate).tag})</span>
            </span>
          </div>

          <SpeechSpeedControl
            variant="cards"
            rate={speech.rate}
            onChange={(rate) => handleSpeechChange({ rate })}
            testIdPrefix="settings-speed"
          />

          <button
            type="button"
            onClick={handleTestSpeech}
            aria-pressed={isTestingVoice}
            className={`w-full mt-2 py-2.5 px-4 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              isTestingVoice
                ? 'bg-[var(--primary-subtle)] border-[var(--primary)] text-[var(--primary-text)]'
                : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text)] hover:border-[var(--primary)]'
            }`}
          >
            {isTestingVoice ? (
              <>
                <Square className="w-3.5 h-3.5 fill-current text-[var(--primary-text)]" />
                <span>Stop Voice Test</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[var(--primary-text)]" />
                <span>Test Voice Pronunciation</span>
              </>
            )}
          </button>
          {hasTestVoiceError && (
            <p
              role="alert"
              className="flex items-center justify-center gap-1.5 text-xs font-bengali font-semibold text-[#8C2D2D] dark:text-[#F0A8A8] bg-[#FAF0F0] dark:bg-[#2E1B1B] border border-[#E3BCBC] dark:border-[#5C3131] px-3 py-1.5 rounded-xl"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{ttsError}</span>
            </p>
          )}
        </div>
      </Card>

      {/* ─── Section 4: Data & Storage Management ─── */}
      <Card className="p-5 md:p-6 space-y-4">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-9 h-9 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center">
            <Database className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm lg:text-base font-bold text-[var(--text)]">Data & Storage</h2>
            <p className="text-xs text-[var(--text-muted)]">Backup JSON, restore progress, or reset</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {/* Export JSON */}
          <button
            type="button"
            onClick={handleExportBackup}
            className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)] text-left flex items-center gap-3 transition-all cursor-pointer touch-target"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--text)] block">Export Backup JSON</span>
              <span className="text-[10px] text-[var(--text-muted)]">Save all progress to file</span>
            </div>
          </button>

          {/* Import JSON */}
          <button
            type="button"
            onClick={() => {
              sfxService.playTap();
              fileInputRef.current?.click();
            }}
            className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)] text-left flex items-center gap-3 transition-all cursor-pointer touch-target"
          >
            <div className="w-9 h-9 rounded-xl bg-[#EDF1F7] dark:bg-[#1E2B3D] text-[#1B365D] dark:text-[#D6E4F5] flex items-center justify-center shrink-0">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-[var(--text)] block">Import Backup JSON</span>
              <span className="text-[10px] text-[var(--text-muted)]">Restore from existing file</span>
            </div>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportFile}
            accept=".json,application/json"
            className="hidden"
          />
        </div>

        {/* Reset Progress Danger Area */}
        <div className="pt-3 border-t border-[var(--border-light)] space-y-3">
          {resetFeedback && (
            <div
              role="status"
              className={`p-3 rounded-2xl border text-xs font-medium leading-relaxed flex items-start justify-between gap-3 ${
                resetFeedback.type === 'success'
                  ? 'bg-[#EDF1F7] dark:bg-[#1E2B3D] border-[#C4D2E4] dark:border-[#384F6E] text-[#1B365D] dark:text-[#BFD7FF]'
                  : 'bg-[#FEF3E2] dark:bg-[#3D260D]/60 border-[#F0D4A8] dark:border-[#6B4416] text-[#9A5B13] dark:text-[#F3BA6A]'
              }`}
            >
              <span>{resetFeedback.text}</span>
              <button
                type="button"
                onClick={() => setResetFeedback(null)}
                className="text-[11px] font-bold underline cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          )}
          <button
            type="button"
            disabled={resetting}
            onClick={() => {
              sfxService.playTap();
              setShowResetModal(true);
            }}
            className="w-full py-3 px-4 rounded-2xl bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] border border-[#E3BCBC] dark:border-[#5C3131] sepia:border-[#D5A79C] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#F5E1E1] sepia:hover:bg-[#EBD0C7] transition-all cursor-pointer disabled:opacity-60"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset All Learning Progress</span>
          </button>
        </div>
      </Card>
      </div>

      {/* Subtle About / Privacy / Terms Footer Link */}
      <div className="pt-2 text-center">
        <Link
          to="/about"
          data-testid="settings-about-link"
          onClick={() => sfxService.playTap()}
          className="inline-flex items-center gap-1.5 text-xs font-bengali font-semibold text-[var(--text-muted)] hover:text-[var(--primary-text)] underline-offset-4 hover:underline transition-colors"
        >
          <span>আমাদের সম্পর্কে • প্রাইভেসি ও নীতিমালা</span>
        </Link>
      </div>

      {/* ─── Confirm Reset Modal ─── */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6 space-y-4 shadow-xl text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF0F0] dark:bg-[#2E1B1B] sepia:bg-[#F3DDD6] text-[#8C2D2D] dark:text-[#F0A8A8] sepia:text-[#84261E] flex items-center justify-center mx-auto">
              <RotateCcw className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-[var(--text)]">Reset All Data?</h3>
              <p className="text-xs text-[var(--text-muted)]">
                This will delete all completed batches, stories, review intervals, weak words, bookmarks, XP, and streak records{user ? ' both on this device and in your Google cloud backup' : ''}. Your sign-in, display name, and theme stay preserved.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                disabled={resetting}
                onClick={() => {
                  sfxService.playTap();
                  setShowResetModal(false);
                }}
                className="py-2.5 px-3 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--text)] cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={resetting}
                onClick={handleResetConfirmed}
                className="py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                {resetting ? 'Resetting...' : 'Yes, Reset All'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
