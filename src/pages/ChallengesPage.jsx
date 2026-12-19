import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Volume2, Puzzle, Calendar, Trophy, Play, Star } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { storageService } from '../services/storageService';
import { sfxService } from '../services/sfxService';

export function ChallengesPage() {
  const navigate = useNavigate();
  const [scores, setScores] = useState({});

  useEffect(() => {
    let active = true;
    storageService.getChallengeScores().then((s) => {
      if (active) setScores(s || {});
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, []);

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
      color: 'bg-[#EDF1F7] dark:bg-[#1E2B3D] text-[#1B365D] dark:text-[#9CB3CC]',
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
        <p className="text-xs text-[var(--text-muted)] max-w-xs mx-auto">
          Unlimited practice mini-games. No paywalls, no daily timers, 100% free offline learning.
        </p>
      </div>

      {/* ─── 4 Game Cards ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {challenges.map((c) => {
          const Icon = c.icon;
          const highScore = scores[c.id] || 0;

          return (
            <Card key={c.id} className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${c.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-[var(--text)]">{c.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-md font-bold bg-[var(--surface-hover)] border border-[var(--border)] text-[var(--text-muted)]">
                        {c.badge}
                      </span>
                    </div>
                    <p className="text-xs font-bengali text-[var(--text-muted)] mt-0.5">
                      {c.title_bn}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-[var(--text)] flex items-center gap-1 justify-end">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {highScore}
                  </span>
                  <p className="text-[10px] text-[var(--text-muted)]">High Score</p>
                </div>
              </div>

              <p className="text-xs text-[var(--text-muted)] leading-relaxed">{c.desc}</p>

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
            </Card>
          );
        })}
      </div>
    </div>
  );
}
