import React from 'react';
import { Sun, Moon, Check } from 'lucide-react';
import { useTheme } from '../../context/useTheme';
import { sfxService } from '../../services/sfxService';

const THEME_OPTIONS = [
  {
    id: 'light',
    shortLabel: 'Light',
    name: 'Warm Paper',
    subtitle: 'Clean daylight',
    title: 'Warm Paper (Light)',
    swatchBg: '#FAF8F4',
    swatchAccent: '#1E3A5F',
    swatchBorder: '#E5E7EB',
  },
  {
    id: 'sepia',
    shortLabel: 'Sepia',
    name: 'Book Paper',
    subtitle: 'Soft eye-care',
    title: 'Book Paper (Sepia)',
    swatchBg: '#F4ECD8',
    swatchAccent: '#B23F35',
    swatchBorder: '#DDD1B5',
  },
  {
    id: 'dark',
    shortLabel: 'Dark',
    name: 'Crisp Dark',
    subtitle: 'Low-light calm',
    title: 'Crisp Dark (Dark)',
    swatchBg: '#0F172A',
    swatchAccent: '#255BB5',
    swatchBorder: '#334155',
  },
];

function ThemeGlyph({ id, className = 'w-3.5 h-3.5', isActive = false }) {
  if (id === 'light') {
    return (
      <Sun
        className={`${className} shrink-0 ${
          isActive ? 'text-amber-500' : 'text-current opacity-80'
        }`}
      />
    );
  }
  if (id === 'dark') {
    return (
      <Moon
        className={`${className} shrink-0 ${
          isActive ? 'text-blue-400' : 'text-current opacity-80'
        }`}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`font-serif font-bold leading-none select-none shrink-0 flex items-center justify-center ${
        isActive ? 'text-[#B23F35] sepia:text-[#8F2F27]' : 'text-current opacity-85'
      } ${className}`}
    >
      S
    </span>
  );
}

/**
 * Reusable 3-mode theme switcher (Light | Sepia | Dark)
 * - variant="sidebar": compact 3-option segmented control for Desktop Sidebar
 * - variant="cards":   3 visual cards for ProfilePage & SettingsPage
 * - variant="reader":  ultra-compact 3-icon switcher for StoryBridgePage header
 */
export function ThemeSwitcher({ variant = 'sidebar', testIdPrefix = 'theme' }) {
  const { theme, setTheme } = useTheme();

  const handleSelect = (id) => {
    sfxService.playTap();
    setTheme(id);
  };

  if (variant === 'reader') {
    return (
      <div
        role="group"
        aria-label="Reading theme"
        data-testid={`${testIdPrefix}-switcher`}
        className="inline-flex items-center gap-0.5 p-0.5 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] shrink-0"
      >
        {THEME_OPTIONS.map((opt) => {
          const isActive = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              aria-pressed={isActive}
              aria-label={`Switch to ${opt.name}`}
              title={opt.title}
              data-testid={`${testIdPrefix}-${opt.id}`}
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
                isActive
                  ? 'bg-[var(--surface)] text-[var(--text)] shadow-2xs ring-1 ring-[var(--border)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              <ThemeGlyph id={opt.id} className="w-3.5 h-3.5 text-[13px]" isActive={isActive} />
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'cards') {
    return (
      <div
        role="group"
        aria-label="Visual reading palette"
        data-testid={`${testIdPrefix}-switcher`}
        className="grid grid-cols-3 gap-2 sm:gap-2.5"
      >
        {THEME_OPTIONS.map((opt) => {
          const isActive = theme === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt.id)}
              aria-pressed={isActive}
              title={opt.title}
              data-testid={`${testIdPrefix}-${opt.id}`}
              className={`flex flex-col items-start gap-2 p-3 rounded-2xl border text-left transition-all touch-target select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
                isActive
                  ? 'bg-[var(--surface)] border-[var(--primary)] text-[var(--text)] ring-2 ring-[var(--primary-subtle)] shadow-xs'
                  : 'bg-[var(--surface-hover)] border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--primary)]/40'
              }`}
            >
              <div className="w-full flex items-center justify-between gap-1.5">
                {/* Miniature swatch preview */}
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-lg border shadow-2xs shrink-0"
                  style={{
                    backgroundColor: opt.swatchBg,
                    borderColor: opt.swatchBorder,
                  }}
                >
                  {opt.id === 'sepia' ? (
                    <span
                      className="font-serif font-bold text-xs leading-none"
                      style={{ color: opt.swatchAccent }}
                    >
                      S
                    </span>
                  ) : (
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: opt.swatchAccent }}
                    />
                  )}
                </span>

                {isActive && (
                  <Check className="w-4 h-4 text-[var(--primary-text)] shrink-0" />
                )}
              </div>

              <div className="min-w-0 w-full">
                <span className="block text-xs font-bold text-[var(--text)] leading-tight truncate">
                  {opt.name}
                </span>
                <span className="block text-[10px] text-[var(--text-muted)] mt-0.5 truncate">
                  {opt.subtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    );
  }

  // Default: variant="sidebar"
  return (
    <div
      role="group"
      aria-label="Theme mode"
      data-testid={`${testIdPrefix}-switcher`}
      className="w-full grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[var(--surface-hover)] border border-[var(--border)]"
    >
      {THEME_OPTIONS.map((opt) => {
        const isActive = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleSelect(opt.id)}
            aria-pressed={isActive}
            title={opt.title}
            data-testid={`${testIdPrefix}-${opt.id}`}
            className={`flex items-center justify-center gap-1 py-2 px-1.5 rounded-xl text-[11px] font-bold transition-all select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40 ${
              isActive
                ? 'bg-[var(--surface)] text-[var(--text)] shadow-2xs ring-1 ring-[var(--primary)]/35'
                : 'text-[var(--text-muted)] hover:text-[var(--text)]'
            }`}
          >
            <ThemeGlyph id={opt.id} className="w-3.5 h-3.5 text-[12px]" isActive={isActive} />
            <span className="leading-none truncate">{opt.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
