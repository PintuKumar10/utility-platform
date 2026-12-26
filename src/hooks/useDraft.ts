import { useEffect, useState } from 'react';

export function useDraft(toolId: string, field: string, initial: string): [string, (v: string) => void, () => void] {
  const key = `draft:${toolId}:${field}`;
  const [value, setValue] = useState<string>(() => {
    try {
      const v = localStorage.getItem(key);
      return v ?? initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        if (value === initial || value === '') localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      } catch {}
    }, 400);
    return () => clearTimeout(t);
  }, [key, value, initial]);

  const clear = () => {
    try { localStorage.removeItem(key); } catch {}
    setValue(initial);
  };

  return [value, setValue, clear];
}

export const useDraftState = useDraft;
