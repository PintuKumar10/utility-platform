import { useState } from 'react';

export function useMultiFileList(initial: File[] = []) {
  const [files, setFiles] = useState<File[]>(initial);

  const add = (incoming: File[]) => setFiles(prev => [...prev, ...incoming]);
  const remove = (i: number) => setFiles(prev => prev.filter((_, idx) => idx !== i));
  const move = (i: number, dir: -1 | 1) => {
    setFiles(prev => {
      const j = i + dir;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };
  const clear = () => setFiles([]);

  return { files, add, remove, move, clear, setFiles };
}
