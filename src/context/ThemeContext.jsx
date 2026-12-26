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

  // Apply class, root/body background, theme-color, and iOS status bar style to DOM
  const applyThemeToDOM = (activeTheme) => {
    const root = document.documentElement;
    const body = document.body;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const statusBarMeta = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    root.classList.remove('theme-light', 'theme-sepia', 'theme-dark', 'dark');

    if (activeTheme === 'dark') {
      root.classList.add('theme-dark', 'dark');
      root.setAttribute('data-theme', 'dark');
      root.style.backgroundColor = '#0F172A';
      if (body) body.style.backgroundColor = '#0F172A';
      if (themeMeta) themeMeta.setAttribute('content', '#0F172A');
      if (statusBarMeta) statusBarMeta.setAttribute('content', 'black-translucent');
    } else if (activeTheme === 'sepia') {
      root.classList.add('theme-sepia');
      root.setAttribute('data-theme', 'sepia');
      root.style.backgroundColor = '#F4ECD8';
      if (body) body.style.backgroundColor = '#F4ECD8';
      if (themeMeta) themeMeta.setAttribute('content', '#F4ECD8');
      if (statusBarMeta) statusBarMeta.setAttribute('content', 'default');
    } else {
      root.classList.add('theme-light');
      root.setAttribute('data-theme', 'light');
      root.style.backgroundColor = '#FAF8F4';
      if (body) body.style.backgroundColor = '#FAF8F4';
      if (themeMeta) themeMeta.setAttribute('content', '#FAF8F4');
      if (statusBarMeta) statusBarMeta.setAttribute('content', 'default');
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
