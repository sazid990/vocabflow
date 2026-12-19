import React, { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';
import { ThemeContext } from './themeContextDef';

const THEME_STORAGE_KEY = 'vocabflow_theme';

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  // Apply class and meta theme-color to DOM
  const applyThemeToDOM = (activeTheme) => {
    const root = document.documentElement;
    if (activeTheme === 'dark') {
      root.classList.add('theme-dark', 'dark');
      root.classList.remove('theme-light');
      root.setAttribute('data-theme', 'dark');
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', '#0F172A');
    } else {
      root.classList.add('theme-light');
      root.classList.remove('theme-dark', 'dark');
      root.setAttribute('data-theme', 'light');
      const meta = document.querySelector('meta[name="theme-color"]');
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

  // Initial mount check from IndexedDB if localStorage was cleared
  useEffect(() => {
    get(THEME_STORAGE_KEY)
      .then((idbTheme) => {
        if (idbTheme && (idbTheme === 'dark' || idbTheme === 'light')) {
          setThemeState(idbTheme);
        }
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const setTheme = (newTheme) => {
    if (newTheme === 'light' || newTheme === 'dark') {
      setThemeState(newTheme);
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
