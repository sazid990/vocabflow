import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Info,
  ShieldCheck,
  FileText,
  Mail,
  ExternalLink,
  BookOpen,
  Smartphone,
  Bell,
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { sfxService } from '../services/sfxService';

const SECTIONS = [
  { id: 'about', label: 'About', labelBn: 'আমাদের সম্পর্কে', icon: Info },
  { id: 'privacy', label: 'Privacy & Data', labelBn: 'প্রাইভেসি ও ডেটা', icon: ShieldCheck },
  { id: 'terms', label: 'Terms', labelBn: 'শর্তাবলি', icon: FileText },
  { id: 'contact', label: 'Contact', labelBn: 'যোগাযোগ', icon: Mail },
];

export function AboutPage() {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('about');

  const scrollToSection = (id) => {
    sfxService.playTap();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      data-testid="about-page"
      className="space-y-6 w-full max-w-xl md:max-w-4xl xl:max-w-5xl mx-auto md:px-2 lg:px-4 pb-12"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4">
        <button
          type="button"
          onClick={() => {
            sfxService.playTap();
            navigate(-1);
          }}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs sm:text-sm font-bold text-[var(--text)] hover:border-[var(--primary)] transition-all touch-target cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Back</span>
        </button>

        <div className="text-center min-w-0">
          <h1 className="text-lg sm:text-xl font-black text-[var(--text)] tracking-tight">
            About, Privacy &amp; Terms
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-muted)] font-bengali">
            আমাদের সম্পর্কে, প্রাইভেসি ও নীতিমালা
          </p>
        </div>

        <Link
          to="/home"
          onClick={() => sfxService.playTap()}
          className="px-3 py-2 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] text-xs sm:text-sm font-bold text-[var(--primary-text)] hover:border-[var(--primary)] transition-all touch-target inline-flex items-center"
        >
          Home
        </Link>
      </div>

      {/* Section Jump Tabs */}
      <nav
        aria-label="About page sections"
        className="flex flex-wrap items-center gap-2"
      >
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[var(--primary)] border-[var(--primary)] text-white sepia:text-[#FFFDF7] shadow-xs'
                  : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--primary)]/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </nav>

      {/* 1. About VocabFlow */}
      <Card id="about" data-testid="about-section" className="p-5 sm:p-6 lg:p-7 space-y-4 scroll-mt-20">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">
              About VocabFlow <span className="font-bengali text-sm font-semibold text-[var(--text-muted)]">• আমাদের সম্পর্কে</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">Free offline-first Spoken English PWA</p>
          </div>
        </div>

        <p className="text-sm sm:text-[15px] font-bengali text-[var(--text)] leading-relaxed">
          <strong>VocabFlow</strong> হলো বাংলা ভাষাভাষী শিক্ষার্থীদের জন্য তৈরি একটি সম্পূর্ণ ফ্রি ও অফলাইন-ফার্স্ট স্পোকেন ইংলিশ শেখার অ্যাপ (PWA)। ধাপে ধাপে সহজ মাইক্রো-ব্যাচ, স্পেসড রিপিটেশন (SRS), ও বাস্তব গল্পের মাধ্যমে এখানে <strong>A0 থেকে C1</strong> পর্যন্ত ইংরেজি শব্দভাণ্ডার ও বাক্য গঠন অনুশীলন করা যায়।
        </p>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 pt-1">
          <div className="rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] p-3 sm:p-4 text-center">
            <span className="block text-lg sm:text-2xl font-black font-mono text-[var(--primary-text)]">4,000</span>
            <span className="text-xs font-bengali text-[var(--text-muted)]">ইংরেজি শব্দ</span>
          </div>
          <div className="rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] p-3 sm:p-4 text-center">
            <span className="block text-lg sm:text-2xl font-black font-mono text-[var(--primary-text)]">200</span>
            <span className="text-xs font-bengali text-[var(--text-muted)]">শেখার ইউনিট</span>
          </div>
          <div className="rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] p-3 sm:p-4 text-center">
            <span className="block text-lg sm:text-2xl font-black font-mono text-[var(--primary-text)]">1,200</span>
            <span className="text-xs font-bengali text-[var(--text-muted)]">বাস্তব গল্প</span>
          </div>
        </div>
      </Card>

      {/* 2. Privacy & Data Transparency */}
      <Card id="privacy" data-testid="privacy-section" className="p-5 sm:p-6 lg:p-7 space-y-4 scroll-mt-20">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">
              Privacy &amp; Data Transparency <span className="font-bengali text-sm font-semibold text-[var(--text-muted)]">• প্রাইভেসি ও ডেটা</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">No ads, no trackers, no third-party data sales</p>
          </div>
        </div>

        <div className="space-y-3 text-sm font-bengali text-[var(--text)] leading-relaxed">
          <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] flex items-start gap-2.5">
            <Smartphone className="w-4 h-4 text-[var(--primary-text)] shrink-0 mt-1" />
            <div>
              <p className="font-bold text-[var(--text)]">ডিভাইসে যা সংরক্ষিত থাকে (On-Device Storage)</p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                গেস্ট মোডে আপনার শেখা শব্দ, রিভিউ সময়সূচি (SRS), বুকমার্ক, দুর্বল শব্দ, XP, স্ট্রিক, দৈনিক লক্ষ্য, থিম (Light/Sepia/Dark), ভয়েস ও স্পিড পছন্দ সম্পূর্ণ আপনার ব্রাউজারের <span className="font-mono">localStorage</span> ও <span className="font-mono">IndexedDB</span>-এ জমা থাকে।
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[var(--primary-text)] shrink-0 mt-1" />
            <div>
              <p className="font-bold text-[var(--text)]">Google সাইন-ইন ও ক্লাউড সিঙ্ক</p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                আপনি স্বেচ্ছায় Google দিয়ে সাইন-ইন করলে শুধুমাত্র আপনার নাম, ইমেইল, প্রোফাইল ছবি, শেখার অগ্রগতি, XP, দৈনিক লক্ষ্য, থিম ও ভয়েস সেটিংস ক্লাউড ব্যাকআপের জন্য নিরাপদে সিঙ্ক হয়। আপনার ডেটা কখনো কোনো বিজ্ঞাপনদাতা বা তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না।
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border-light)] flex items-start gap-2.5">
            <Bell className="w-4 h-4 text-[var(--primary-text)] shrink-0 mt-1" />
            <div>
              <p className="font-bold text-[var(--text)]">২৪ ঘণ্টার গোল রিমাইন্ডার নোটিফিকেশন</p>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                দৈনিক লক্ষ্য অসম্পূর্ণ থাকলে রিমাইন্ডার হিসাব ও নোটিফিকেশন সরাসরি আপনার নিজের ডিভাইসেই তৈরি হয় — কোনো বহিরাগত ট্র্যাকিং সার্ভারে পাঠানো হয় না। Settings থেকে যেকোনো সময় এটি বন্ধ বা JSON ব্যাকআপ এক্সপোর্ট/রিসেট করা যায়।
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* 3. Terms of Use */}
      <Card id="terms" data-testid="terms-section" className="p-5 sm:p-6 lg:p-7 space-y-3 scroll-mt-20">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">
              Terms of Use <span className="font-bengali text-sm font-semibold text-[var(--text-muted)]">• ব্যবহারের শর্তাবলি</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">Simple fair-use educational guidelines</p>
          </div>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm font-bengali text-[var(--text-muted)] list-disc list-inside leading-relaxed">
          <li>VocabFlow ব্যক্তিগত ও শিক্ষামূলক ব্যবহারের জন্য বিনামূল্যে প্রদান করা হয়।</li>
          <li>অ্যাপের অডিও উচ্চারণ ও মাইক্রোফোন সুবিধা আপনার ব্রাউজার/ডিভাইসের বিল্ট-ইন Speech API-এর ওপর নির্ভর করে।</li>
          <li>আপনার ডেটার নিরাপত্তা বজায় রাখতে সময়মতো Settings থেকে JSON ব্যাকআপ সংরক্ষণ করার পরামর্শ দেওয়া হচ্ছে।</li>
          <li>অ্যাপের কারিকুলাম ও ইন্টারফেস নিয়মিত উন্নত করা হয়, যাতে শেখার অভিজ্ঞতা আরও সহজ ও নির্ভুল হয়।</li>
        </ul>
      </Card>

      {/* 4. Contact & Feedback */}
      <Card id="contact" data-testid="contact-section" className="p-5 sm:p-6 lg:p-7 space-y-4 scroll-mt-20">
        <div className="flex items-center gap-3 border-b border-[var(--border-light)] pb-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--primary-subtle)] text-[var(--primary-text)] flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--text)]">
              Contact &amp; Feedback <span className="font-bengali text-sm font-semibold text-[var(--text-muted)]">• যোগাযোগ ও মতামত</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)]">Report bugs or suggest improvements</p>
          </div>
        </div>

        <p className="text-xs sm:text-sm font-bengali text-[var(--text-muted)] leading-relaxed">
          কোনো বাগ, বানান ভুল বা নতুন ফিচারের পরামর্শ দিতে নিচের অফিসিয়াল GitHub রিপোজিটরিতে একটি Issue খুলুন।
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/sazid990/vocabflow/issues"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white sepia:text-[#FFFDF7] text-xs sm:text-sm font-bold transition-all shadow-xs"
          >
            <span>Open GitHub Issue</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
          <a
            href="https://github.com/sazid990/vocabflow"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)] hover:border-[var(--primary)]/50 text-[var(--text)] text-xs sm:text-sm font-bold transition-all"
          >
            <span>View Project Repository</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </Card>
    </div>
  );
}
