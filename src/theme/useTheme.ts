import { useEffect, useState } from 'react';
import { getInitialTheme, saveTheme, type Theme } from './theme';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() =>
    getInitialTheme(
      window.localStorage,
      window.matchMedia('(prefers-color-scheme: light)').matches,
    ),
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';

    saveTheme(window.localStorage, next);
    setTheme(next);
  }

  return { theme, toggleTheme };
}
