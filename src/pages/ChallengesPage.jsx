import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Volume2, Puzzle, Calendar, Trophy, Play, Star, CheckCircle2, Gift } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';

export function ChallengesPage() {
  const navigate = useNavigate();
  const [scores, setScores] = useState({});
  const [daily, setDaily] = useState({
    date: '',
    target: 5,
    progress: 0,
    completed: false,
    claimed: false,
    rewardXP: 30,
  });
  const [isClaiming, setIsClaiming] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      storageService.getChallengeScores(),
      storageService.getDailyChallengeState(),
    ])
      .then(([s, dailyState]) => {
        if (active) {
          setScores(s || {});
          if (dailyState) setDaily(dailyState);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleClaimDaily = async () => {
    if (isClaiming || !daily.completed || daily.claimed) return;
    sfxService.playTap();
    setIsClaiming(true);
    try {
      const res = await storageService.claimDailyChallengeReward();
      if (res?.state) setDaily(res.state);
      if (res?.claimed) sfxService.playComplete();
    } finally {
      setIsClaiming(false);
    }
  };

  const challenges = [
    {
      id: 'speed-blitz',
      title: '60s Speed Blitz',
      title_bn: '৬০ সেকেন্ড স্পিড ব্লিটজ',
      desc: 'Rapid-fire multiple choice! Test how many spoken words you can match before the timer runs out.',
      icon: Zap,
      color: 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400',
      badge: 'Speed Drill',
    },
    {
      id: 'audio-survival',
      title: 'Audio-Only Survival',
      title_bn: 'অডিও সারভাইভাল',
      desc: 'Pure ear-training! Listen to native spoken pronunciation with NO English text displayed. 3 lives.',
      icon: Volume2,
      color: 'bg-[#EDF1F7] dark:bg-[#1E2B3D] sepia:bg-[#EFE0B9] text-[#1B365D] dark:text-[#9CB3CC] sepia:text-[#8F2F27]',
      badge: 'Listening Drill',
    },
    {
      id: 'syllable-master',
      title: 'Syllable Master',
      title_bn: 'সিলেবল মাস্টার',
      desc: 'Assemble English syllables in proper phonetic order (e.g. re • li • a • ble). Perfect for pronunciation.',
      icon: Puzzle,
      color: 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400',
      badge: 'Phonics Drill',
    },
    {
      id: 'daily-20-mix',
      title: 'Daily 20 Mix',
      title_bn: 'ডেইলি ২০ মিক্স',
      desc: 'A quick 20-word mixed review spanning all CEFR levels to keep your daily memory sharp.',
      icon: Calendar,
      color: 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400',
      badge: 'Daily Challenge',
    },
  ];

  return (
    <div className="space-y-6">
      {/* ─── Top Header ─── */}
      <div className="text-center py-4 space-y-1">
        <div className="w-14 h-14 rounded-3xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center mx-auto mb-2 shadow-xs">
          <Trophy className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-extrabold text-[var(--text)] tracking-tight">
          Challenges
        </h2>
        <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto leading-relaxed">
          Unlimited practice mini-games. No paywalls, no daily timers, 100% free offline learning.
        </p>
      </div>

      {/* ─── Daily Challenge Progress & Claim Card (Resets cleanly every calendar day) ─── */}
      <Card
        data-testid="daily-challenge-card"
        highlighted={!daily.claimed}
        className="p-5 lg:p-6 bg-gradient-to-br from-[var(--surface)] via-[var(--surface)] to-[var(--primary-subtle)]/50 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
              {daily.claimed ? <CheckCircle2 className="w-5 h-5" /> : <Gift className="w-5 h-5" />}
            </div>
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm lg:text-base font-extrabold text-[var(--text)]">
                  Daily Challenge
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[var(--surface)] border border-[var(--border)] text-[var(--primary-text)]">
                  +{daily.rewardXP} XP
                </span>
              </div>
              <p className="text-xs font-bengali text-[var(--text-muted)] leading-relaxed">
                আজকের লক্ষ্য: ৫টি শব্দ শিখুন, রিভিউ করুন বা ১টি স্টোরি শেষ করুন
              </p>
            </div>
          </div>

          <span className="text-sm font-mono font-bold text-[var(--primary-text)] shrink-0">
            {daily.progress} / {daily.target}
          </span>
        </div>

        <ProgressBar
          value={daily.progress}
          max={daily.target}
          color={daily.completed ? 'success' : 'primary'}
          height="h-2.5"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bengali text-[var(--text-muted)]">
            {daily.claimed
              ? 'আজকের বোনাস XP সংগ্রহ করা হয়েছে ✓'
              : daily.completed
              ? 'অভিনন্দন! আপনার আজকের পুরস্কার প্রস্তুত।'
              : 'প্রতিদিন নতুন লক্ষ্য স্বয়ংক্রিয়ভাবে রিসেট হয়।'}
          </span>

          {daily.claimed ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs font-bold text-[var(--primary-text)]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Claimed</span>
            </span>
          ) : daily.completed ? (
            <Button
              variant="primary"
              size="sm"
              icon={Gift}
              disabled={isClaiming}
              onClick={handleClaimDaily}
            >
              {isClaiming ? 'Claiming...' : `Claim +${daily.rewardXP} XP`}
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              icon={Play}
              onClick={() => {
                sfxService.playTap();
                navigate('/challenge/daily-20-mix');
              }}
            >
              Play Daily Mix
            </Button>
          )}
        </div>
      </Card>

      {/* ─── 4 Mini-Game Cards (No clipping / fixed heights) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challenges.map((c) => {
          const Icon = c.icon;
          const highScore = scores[c.id] || 0;

          return (
            <Card key={c.id} className="flex flex-col justify-between gap-3 h-auto">
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${c.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="text-sm font-bold text-[var(--text)]">{c.title}</h3>
                        <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)] whitespace-nowrap">
                          {c.badge}
                        </span>
                      </div>
                      <p className="text-xs font-bengali text-[var(--text-muted)] mt-0.5">
                        {c.title_bn}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-mono font-bold text-[var(--text)] flex items-center gap-1 justify-end">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {highScore}
                    </span>
                    <p className="text-[10px] text-[var(--text-muted)] whitespace-nowrap">High Score</p>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-muted)] leading-relaxed break-words">
                  {c.desc}
                </p>
              </div>

              <div className="pt-1 mt-auto">
                <Button
                  fullWidth
                  variant="primary"
                  size="sm"
                  icon={Play}
                  onClick={() => {
                    sfxService.playTap();
                    navigate(`/challenge/${c.id}`);
                  }}
                >
                  Play Challenge
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
