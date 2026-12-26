import { useEffect, useRef, useState } from 'react';
import { loadImage } from '../utils/image';

export interface ProcessedImage {
  blob: Blob;
  url: string;
  width: number;
  height: number;
}

export type MultiProcessFn = (
  imgs: HTMLImageElement[],
  files: File[],
  settings: any
) => Promise<{ blob: Blob; width: number; height: number }>;

export function useLiveImageMultiInput(files: File[], settings: any, process: MultiProcessFn, debounceMs = 250) {
  const [result, setResult] = useState<ProcessedImage | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processRef = useRef(process);
  useEffect(() => { processRef.current = process; });
  const settingsKey = JSON.stringify(settings);
  const filesKey = files.map(f => `${f.name}:${f.size}:${f.lastModified}`).join('|');

  useEffect(() => {
    if (files.length === 0) {
      setResult(prev => { if (prev?.url) URL.revokeObjectURL(prev.url); return null; });
      setError(null);
      setProcessing(false);
      return;
    }
    let cancelled = false;
    let pendingUrl: string | null = null;
    setProcessing(true);
    setError(null);

    const timer = setTimeout(async () => {
      try {
        const imgs = await Promise.all(files.map(loadImage));
        if (cancelled) return;
        const out = await processRef.current(imgs, files, settings);
        if (cancelled) return;
        pendingUrl = URL.createObjectURL(out.blob);
        const next = { blob: out.blob, url: pendingUrl, width: out.width, height: out.height };
        setResult(prev => {
          if (prev?.url && prev.url !== next.url) URL.revokeObjectURL(prev.url);
          return next;
        });
        pendingUrl = null;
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
  }, [filesKey, settingsKey, debounceMs]);

  // revoke on unmount
  useEffect(() => () => { setResult(prev => { if (prev?.url) URL.revokeObjectURL(prev.url); return null; }); }, []);

  return { result, processing, error };
}
