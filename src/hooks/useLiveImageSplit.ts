import { useEffect, useRef, useState } from 'react';
import { loadImage } from '../utils/image';

export interface ResultTile {
  blob: Blob;
  url: string;
  label: string;
  width: number;
  height: number;
}

export type SplitFn = (
  img: HTMLImageElement,
  file: File,
  settings: any
) => Promise<{ blob: Blob; label: string; width: number; height: number }[]>;

export function useLiveImageSplit(file: File | null, settings: any, split: SplitFn, debounceMs = 300) {
  const [source, setSource] = useState<{ url: string; width: number; height: number; size: number } | null>(null);
  const [results, setResults] = useState<ResultTile[]>([]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const splitRef = useRef(split);
  useEffect(() => { splitRef.current = split; });
  const settingsKey = JSON.stringify(settings);

  useEffect(() => {
    if (!file) {
      setSource(prev => { if (prev?.url) URL.revokeObjectURL(prev.url); return null; });
      setResults(prev => { prev.forEach(t => URL.revokeObjectURL(t.url)); return []; });
      setError(null);
      setProcessing(false);
      return;
    }
    let cancelled = false;
    let url: string | null = null;
    setSource(prev => { if (prev?.url) URL.revokeObjectURL(prev.url); return null; });
    setResults(prev => { prev.forEach(t => URL.revokeObjectURL(t.url)); return []; });
    setError(null);

    loadImage(file)
      .then(img => {
        if (cancelled) return;
        url = URL.createObjectURL(file);
        setSource({ url, width: img.width, height: img.height, size: file.size });
      })
      .catch(e => { if (!cancelled) setError((e as Error).message); });

    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);

  useEffect(() => {
    if (!file || !source) return;
    let cancelled = false;
    let pending: string[] = [];
    setProcessing(true);
    setError(null);

    const timer = setTimeout(async () => {
      try {
        const img = await loadImage(file);
        if (cancelled) return;
        const out = await splitRef.current(img, file, settings);
        if (cancelled) return;
        const tiles: ResultTile[] = out.map(t => {
          const url = URL.createObjectURL(t.blob);
          pending.push(url);
          return { blob: t.blob, url, label: t.label, width: t.width, height: t.height };
        });
        setResults(prev => {
          prev.forEach(t => { if (!tiles.some(n => n.url === t.url)) URL.revokeObjectURL(t.url); });
          return tiles;
        });
        pending = []; // committed
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      } finally {
        if (!cancelled) setProcessing(false);
        pending.forEach(URL.revokeObjectURL);
      }
    }, debounceMs);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      pending.forEach(URL.revokeObjectURL);
    };
  }, [file, source?.url, settingsKey, debounceMs]);

  return { source, results, processing, error };
}
