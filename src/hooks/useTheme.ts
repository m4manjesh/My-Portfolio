import { useEffect } from 'react';
import { useStoredState } from './useStoredState';

type Theme = 'light' | 'dark' | '';

/** Light/dark toggle. '' follows the visitor's system setting. */
export function useTheme() {
  const [theme, setTheme] = useStoredState<Theme>('portfolio-theme', '');

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute('data-theme', theme);
    else root.removeAttribute('data-theme');
  }, [theme]);

  const toggle = () => {
    const current = theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(current === 'dark' ? 'light' : 'dark');
  };

  return { theme, toggle };
}
