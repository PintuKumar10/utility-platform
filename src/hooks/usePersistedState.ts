import { useEffect, useState } from 'react';

export function usePersistedState<T>(namespace: string, key: string, initial: T): [T, (v: T | ((prev: T) => T)) => void] {
  const storageKey = `ps:${namespace}:${key}`;
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw != null ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(value)); } catch {}
  }, [storageKey, value]);

  return [value, setValue];
}
