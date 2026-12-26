import React, { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';
import { ThemeContext } from './themeContextDef';

const THEME_STORAGE_KEY = 'vocabflow_theme';
const VALID_THEMES = new Set(['light', 'sepia', 'dark']);
const THEME_CYCLE = { light: 'sepia', sepia: 'dark', dark: 'light' };

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (VALID_THEMES.has(saved)) return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Apply class and meta theme-color to DOM
  const applyThemeToDOM = (activeTheme) => {
    const root = document.documentElement;
    const meta = document.querySelector('meta[name="theme-color"]');
    root.classList.remove('theme-light', 'theme-sepia', 'theme-dark', 'dark');

    if (activeTheme === 'dark') {
      root.classList.add('theme-dark', 'dark');
      root.setAttribute('data-theme', 'dark');
      if (meta) meta.setAttribute('content', '#0F172A');
    } else if (activeTheme === 'sepia') {
      root.classList.add('theme-sepia');
      root.setAttribute('data-theme', 'sepia');
      if (meta) meta.setAttribute('content', '#F4ECD8');
    } else {
      root.classList.add('theme-light');
      root.setAttribute('data-theme', 'light');
      if (meta) meta.setAttribute('content', '#1E3A5F');
    }
  };

  useEffect(() => {
    applyThemeToDOM(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
    // Sync with IndexedDB
    set(THEME_STORAGE_KEY, theme).catch(() => {});
  }, [theme]);

  // Initial mount check from IndexedDB only if localStorage has no valid theme yet
  useEffect(() => {
    try {
      const lsTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (VALID_THEMES.has(lsTheme)) return;
    } catch {}

    get(THEME_STORAGE_KEY)
      .then((idbTheme) => {
        if (idbTheme && VALID_THEMES.has(idbTheme)) {
          setThemeState(idbTheme);
        }
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    setThemeState((prev) => THEME_CYCLE[prev] || 'light');
  };

  const setTheme = (newTheme) => {
    if (VALID_THEMES.has(newTheme)) {
      setThemeState(newTheme);
    }
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isDark: theme === 'dark',
        isSepia: theme === 'sepia',
        toggleTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
