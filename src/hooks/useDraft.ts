import { useEffect, useState } from 'react';

export function useDraft<T extends string>(toolId: string, field: string, initial: T): [T, (v: T) => void] {
  const key = `draft:${toolId}:${field}`;
  const [value, setValue] = useState<T>(() => {
    try { return (localStorage.getItem(key) as T) ?? initial; } catch { return initial; }
  });
  useEffect(() => {
    try {
      if (value === initial) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {}
  }, [key, value, initial]);
  return [value, setValue];
}
