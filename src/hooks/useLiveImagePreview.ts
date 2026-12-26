import { useEffect, useRef, useState } from 'react';
import { loadImage } from '../utils/image';

export interface OriginalImage {
  url: string;
  width: number;
  height: number;
  size: number;
}

export interface ProcessedImage {
  blob: Blob;
  url: string;
  width: number;
  height: number;
}

export type ProcessFn = (
  img: HTMLImageElement,
  file: File,
  settings: any
) => Promise<{ blob: Blob; width: number; height: number }>;

export function useLiveImagePreview(file: File | null, settings: any, process: ProcessFn, debounceMs = 200) {
  const [original, setOriginal] = useState<OriginalImage | null>(null);
  const [result, setResult] = useState<ProcessedImage | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processRef = useRef(process);
  useEffect(() => { processRef.current = process; });
  const settingsKey = JSON.stringify(settings);

  useEffect(() => {
    if (!file) {
      setOriginal(null);
      setResult(prev => { if (prev?.url) URL.revokeObjectURL(prev.url); return null; });
      setError(null);
      setProcessing(false);
      return;
    }
    let cancelled = false;
    let url: string | null = null;
    setError(null);
    loadImage(file)
      .then(img => {
        if (cancelled) return;
        url = URL.createObjectURL(file);
        setOriginal({ url, width: img.width, height: img.height, size: file.size });
      })
      .catch(e => {
        if (!cancelled) { setError((e as Error).message); setOriginal(null); }
      });
    return () => {
      cancelled = true;
      if (url) URL.revokeObjectURL(url);
    };
  }, [file]);

  useEffect(() => {
    if (!file || !original) return;
    let cancelled = false;
    let pendingUrl: string | null = null;
    setProcessing(true);
    setError(null);
    const timer = setTimeout(async () => {
      try {
        const img = await loadImage(file);
        if (cancelled) return;
        const out = await processRef.current(img, file, settings);
        if (cancelled) return;
        pendingUrl = URL.createObjectURL(out.blob);
        const next = { blob: out.blob, url: pendingUrl, width: out.width, height: out.height };
        setResult(prev => {
          if (prev?.url && prev.url !== next.url) URL.revokeObjectURL(prev.url);
          return next;
        });
        pendingUrl = null; // committed
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      } finally {
        if (!cancelled) setProcessing(false);
        if (pendingUrl) { URL.revokeObjectURL(pendingUrl); pendingUrl = null; }
      }
    }, debounceMs);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      if (pendingUrl) { URL.revokeObjectURL(pendingUrl); pendingUrl = null; }
    };
  }, [file, original?.url, settingsKey, debounceMs]);

  useEffect(() => {
    return () => {
      setResult(prev => { if (prev?.url) URL.revokeObjectURL(prev.url); return null; });
    };
  }, [file]);

  return { original, result, processing, error };
}
