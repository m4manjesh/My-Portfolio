import { useEffect, useState } from 'react';

/** useState that remembers its value in localStorage, and copes when storage is blocked. */
export function useStoredState<T extends string>(key: string, initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      return (localStorage.getItem(key) as T | null) ?? initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* storage unavailable: keep the value for this visit only */
    }
  }, [key, value]);

  return [value, setValue];
}
