import React from 'react';

const LEVEL_STYLES = {
  A0: {
    bg: 'bg-[#EFF4EE] dark:bg-[#1A2E22]',
    text: 'text-[#2D543C] dark:text-[#A3D6B8]',
    border: 'border-[#CFE0D3] dark:border-[#2B4E38]',
    label: 'A0 • Absolute Beginner',
  },
  A1: {
    bg: 'bg-[#EDF2F8] dark:bg-[#1B293B]',
    text: 'text-[#22446B] dark:text-[#99BFE8]',
    border: 'border-[#C8D7E8] dark:border-[#2C4566]',
    label: 'A1 • Beginner',
  },
  A2: {
    bg: 'bg-[#EEF2F5] dark:bg-[#1B2733]',
    text: 'text-[#284962] dark:text-[#92BAD4]',
    border: 'border-[#CAD8E3] dark:border-[#2D455A]',
    label: 'A2 • Elementary',
  },
  B1: {
    bg: 'bg-[#F8F3E6] dark:bg-[#332512]',
    text: 'text-[#7A5418] dark:text-[#E8C482]',
    border: 'border-[#EADAB8] dark:border-[#5E3F15]',
    label: 'B1 • Intermediate',
  },
  B2: {
    bg: 'bg-[#F7EEF0] dark:bg-[#331821]',
    text: 'text-[#733246] dark:text-[#ECA5BC]',
    border: 'border-[#E5CED4] dark:border-[#5C2434]',
    label: 'B2 • Upper Intermediate',
  },
  C1: {
    bg: 'bg-[#EFF1F8] dark:bg-[#20223F]',
    text: 'text-[#363A6E] dark:text-[#A9ACE4]',
    border: 'border-[#D3D6EC] dark:border-[#393D6E]',
    label: 'C1 • Advanced Spoken',
  },
};

export function CEFRBadge({ level = 'A0', size = 'sm', fullLabel = false, className = '' }) {
  const config = LEVEL_STYLES[level] || LEVEL_STYLES.A0;

  const sizeClasses = {
    xs: 'text-[10px] px-1.5 py-0.5 rounded-md font-bold',
    sm: 'text-xs px-2.5 py-0.5 rounded-lg font-bold',
    md: 'text-sm px-3 py-1 rounded-xl font-bold',
  };

  return (
    <span
      className={`inline-flex items-center justify-center border font-mono tracking-tight select-none ${
        config.bg
      } ${config.text} ${config.border} ${sizeClasses[size]} ${className}`}
    >
      {fullLabel ? config.label : level}
    </span>
  );
}
