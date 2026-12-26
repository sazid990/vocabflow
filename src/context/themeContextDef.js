import { createContext } from 'react';

export const ThemeContext = createContext({
  theme: 'sepia',
  isDark: false,
  isSepia: true,
  toggleTheme: () => {},
  setTheme: () => {},
});
