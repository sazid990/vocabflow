import { createContext } from 'react';

export const ThemeContext = createContext({
  theme: 'light',
  isDark: false,
  isSepia: false,
  toggleTheme: () => {},
  setTheme: () => {},
});
