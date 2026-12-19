import React from 'react';

/**
 * MilestoneMedal — Tiered SVG Medallion for 26-Stage Drops Layout
 * Scales through 6 aesthetic tiers based on milestone number:
 * - Tier 1 (1–6): Foundation — Warm gold-rimmed medallion with shine highlight
 * - Tier 2 (7–12): Explorer — Brushed silver-slate medallion with warm gold rim & top star
 * - Tier 3 (13–17): Builder — Burnished bronze-amber medallion with side laurel leaves
 * - Tier 4 (18–20): Scholar — Classic Oxford Royal Blue medallion with gold wreath & ribbon tails
 * - Tier 5 (21–25): Fluent — Deep royal indigo medallion with ornate gold laurels & badge
 * - Tier 6 (26): Master — Grand crimson-gold crest with full laurel crown & ribbon
 */

export function MilestoneMedal({
  number = 1,
  unlocked = true,
  size = 'md',
  className = '',
}) {
  const num = Math.max(1, Math.min(26, Number(number) || 1));

  // Determine Tier (1 to 6)
  let tier = 1;
  if (num >= 26) tier = 6;
  else if (num >= 21) tier = 5;
  else if (num >= 18) tier = 4;
  else if (num >= 13) tier = 3;
  else if (num >= 7) tier = 2;
  else tier = 1;

  // Size mappings (in Tailwind dimensions)
  const sizeClasses = {
    sm: 'w-6 h-6 shrink-0',
    md: 'w-11 h-11 shrink-0',
    lg: 'w-24 h-24 lg:w-28 lg:h-28 shrink-0',
  }[size] || 'w-11 h-11 shrink-0';

  const lockedClasses = unlocked
    ? 'drop-shadow-xs transition-transform duration-200'
    : 'opacity-40 grayscale-[40%] contrast-90';

  // Unique gradient IDs to prevent SVG gradient collisions across multiple instances
  const idSuffix = `t${tier}-n${num}-${size}`;

  return (
    <div className={`inline-flex items-center justify-center select-none ${sizeClasses} ${lockedClasses} ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Gold Rim Gradient */}
          <linearGradient id={`gold-rim-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>

          {/* Gold Shine Linear */}
          <linearGradient id={`gold-shine-${idSuffix}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.1" />
          </linearGradient>

          {/* Silver Disc Gradient (Tier 2) */}
          <linearGradient id={`silver-disc-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          {/* Bronze Disc Gradient (Tier 3) */}
          <linearGradient id={`bronze-disc-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="50%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>

          {/* Oxford Navy Disc (Tier 4) */}
          <linearGradient id={`navy-disc-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#255BB5" />
            <stop offset="50%" stopColor="#1B365D" />
            <stop offset="100%" stopColor="#0F1F38" />
          </linearGradient>

          {/* Deep Royal Indigo Disc (Tier 5) */}
          <linearGradient id={`indigo-disc-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#312E81" />
            <stop offset="50%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>

          {/* Crimson Master Disc (Tier 6) */}
          <linearGradient id={`crimson-disc-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BE123C" />
            <stop offset="50%" stopColor="#881337" />
            <stop offset="100%" stopColor="#4C0519" />
          </linearGradient>
        </defs>

        {/* ─── TIER 4, 5, 6: Ribbon Tails at Bottom ─── */}
        {(tier === 4 || tier === 5 || tier === 6) && (
          <g>
            {/* Left ribbon tail */}
            <path
              d="M32 70 L22 96 L36 90 L42 76 Z"
              fill={tier === 6 ? '#9F1239' : tier === 5 ? '#312E81' : '#1E3A8A'}
              stroke="#D97706"
              strokeWidth="1.5"
            />
            {/* Right ribbon tail */}
            <path
              d="M68 70 L78 96 L64 90 L58 76 Z"
              fill={tier === 6 ? '#9F1239' : tier === 5 ? '#312E81' : '#1E3A8A'}
              stroke="#D97706"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* ─── TIER 3, 4, 5, 6: Side Laurels ─── */}
        {(tier === 3 || tier === 4 || tier === 5 || tier === 6) && (
          <g stroke={`url(#gold-rim-${idSuffix})`} strokeWidth="1.8" fill="#F59E0B" fillOpacity="0.85">
            {/* Left laurel branch */}
            <path d="M16 48 C 14 38, 22 26, 32 18" strokeLinecap="round" />
            <circle cx="16" cy="44" r="2.5" />
            <circle cx="18" cy="34" r="2.5" />
            <circle cx="23" cy="25" r="2.5" />
            <circle cx="30" cy="19" r="2.5" />

            {/* Right laurel branch */}
            <path d="M84 48 C 86 38, 78 26, 68 18" strokeLinecap="round" />
            <circle cx="84" cy="44" r="2.5" />
            <circle cx="82" cy="34" r="2.5" />
            <circle cx="77" cy="25" r="2.5" />
            <circle cx="70" cy="19" r="2.5" />
          </g>
        )}

        {/* ─── TIER 6: Master Laurel Crown at Top ─── */}
        {tier === 6 && (
          <g fill="#F59E0B">
            <path d="M38 15 L50 6 L62 15 L56 18 L50 12 L44 18 Z" stroke="#B45309" strokeWidth="1" />
            <circle cx="50" cy="5" r="2.5" fill="#FEF08A" />
            <circle cx="38" cy="14" r="2" fill="#FEF08A" />
            <circle cx="62" cy="14" r="2" fill="#FEF08A" />
          </g>
        )}

        {/* ─── TIER 2: Explorer Top Accent Star ─── */}
        {tier === 2 && (
          <path
            d="M50 10 L52 16 L58 17 L53.5 21 L55 27 L50 24 L45 27 L46.5 21 L42 17 L48 16 Z"
            fill="#F59E0B"
            stroke="#B45309"
            strokeWidth="0.8"
          />
        )}

        {/* ─── Main Medallion Outer Bevel & Rim ─── */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill={`url(#gold-rim-${idSuffix})`}
          stroke="#78350F"
          strokeWidth="1.5"
        />

        {/* Inner Bevel Ring */}
        <circle
          cx="50"
          cy="50"
          r="36.5"
          fill="none"
          stroke="#FEF3C7"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />

        {/* ─── Main Center Disc Fill ─── */}
        <circle
          cx="50"
          cy="50"
          r="34"
          fill={
            tier === 6
              ? `url(#crimson-disc-${idSuffix})`
              : tier === 5
              ? `url(#indigo-disc-${idSuffix})`
              : tier === 4
              ? `url(#navy-disc-${idSuffix})`
              : tier === 3
              ? `url(#bronze-disc-${idSuffix})`
              : tier === 2
              ? `url(#silver-disc-${idSuffix})`
              : '#FFFBEB' // Tier 1 Warm Ivory/Gold
          }
        />

        {/* Inner dotted or dashed accent track */}
        <circle
          cx="50"
          cy="50"
          r="31"
          fill="none"
          stroke={tier <= 2 ? '#D97706' : '#FDE68A'}
          strokeWidth="0.9"
          strokeDasharray="2.5 2"
          strokeOpacity="0.6"
        />

        {/* Subtle Top Arc Highlight / Glass Shine */}
        <path
          d="M24 42 C 28 28, 40 20, 50 20 C 60 20, 72 28, 76 42 C 68 33, 58 30, 50 30 C 42 30, 32 33, 24 42 Z"
          fill="white"
          fillOpacity={tier <= 2 ? 0.35 : 0.18}
        />

        {/* ─── Medallion Numeral ─── */}
        <text
          x="50"
          y="57"
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontWeight="900"
          fontSize={num >= 10 ? '24' : '28'}
          letterSpacing="-0.03em"
          fill={
            tier === 1
              ? '#78350F' // Deep warm bronze
              : tier === 2
              ? '#0F172A' // Crisp slate
              : '#FFFFFF' // Bright contrast white for dark/jewel discs
          }
        >
          {num}
        </text>
      </svg>
    </div>
  );
}
