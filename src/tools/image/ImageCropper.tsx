import { useCallback, useEffect, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import ToolPresets from '../../components/ToolPresets';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { loadImage, canvasToBlob } from '../../utils/image';

interface CropBox { x: number; y: number; w: number; h: number }

const RATIO_PRESETS = [
  { label: '1:1', values: { ratio: 1 } },
  { label: '4:3', values: { ratio: 4 / 3 } },
  { label: '3:2', values: { ratio: 3 / 2 } },
  { label: '16:9', values: { ratio: 16 / 9 } },
  { label: '9:16', values: { ratio: 9 / 16 } },
];

export default function ImageCropper() {
  const [file, setFile] = useState<File | null>(null);
  const [crop, setCrop] = usePersistedState<CropBox>('image-cropper', 'crop', { x: 0, y: 0, w: 100, h: 100 });
  const [ratio, setRatio] = usePersistedState<number | null>('image-cropper', 'ratio', null);

  useEffect(() => {
    if (!file) { setCrop({ x: 0, y: 0, w: 100, h: 100 }); return; }
    let cancelled = false;
    loadImage(file).then(img => {
      if (!cancelled) setCrop({ x: 0, y: 0, w: img.width, h: img.height });
    }).catch(() => {});
    return () => { cancelled = true; };
  }, [file]);

  const process = useCallback(async (img: HTMLImageElement) => {
    const x = Math.max(0, Math.min(Math.round(crop.x), img.width - 1));
    const y = Math.max(0, Math.min(Math.round(crop.y), img.height - 1));
    const w = Math.max(1, Math.min(Math.round(crop.w), img.width - x));
    const h = Math.max(1, Math.min(Math.round(crop.h), img.height - y));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d')!.drawImage(img, x, y, w, h, 0, 0, w, h);
    return { blob: await canvasToBlob(canvas, 'image/png'), width: w, height: h };
  }, [crop]);

  const { original, result, processing, error } = useLiveImagePreview(file, crop, process);

  const applyRatio = (r: number | null) => {
    setRatio(r);
    if (!original || r === null) return;
    const { width, height } = original;
    let w = width, h = Math.round(width / r);
    if (h > height) { h = height; w = Math.round(height * r); }
    const x = Math.round((width - w) / 2);
    const y = Math.round((height - h) / 2);
    setCrop({ x, y, w, h });
  };

  const setField = (field: keyof CropBox, value: number) => {
    if (!original) return;
    const v = Math.round(value);
    setCrop(c => {
      const next = { ...c, [field]: field === 'w' || field === 'h' ? Math.max(1, v) : Math.max(0, v) };
      if (ratio && (field === 'w' || field === 'h')) {
        if (field === 'w') next.h = Math.max(1, Math.round(next.w / ratio));
        else next.w = Math.max(1, Math.round(next.h * ratio));
      }
      next.x = Math.min(next.x, Math.max(0, original.width - 1));
      next.y = Math.min(next.y, Math.max(0, original.height - 1));
      next.w = Math.min(next.w, original.width - next.x);
      next.h = Math.min(next.h, original.height - next.y);
      return next;
    });
  };

  return (
    <ImageWorkbench
      file={file}
      onFile={fs => { setFile(fs[0]); setRatio(null); }}
      onClear={() => { setFile(null); setRatio(null); }}
      original={original}
      result={result}
      processing={processing}
      error={error}
      downloadName={file ? `cropped-${file.name.replace(/\.[^.]+$/, '')}.png` : 'cropped.png'}
      settings={
        <>
          {file && original && (
            <div>
              <div className="text-xs uppercase text-slate-500 mb-1.5">Crop selection (red box)</div>
              <div className="relative inline-block rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 max-w-full">
                <img src={original.url} alt="Crop source" className="max-w-full h-auto block" />
                <div className="absolute border-2 border-red-500 bg-red-500/10 pointer-events-none"
                  style={{ left: `${(crop.x / original.width) * 100}%`, top: `${(crop.y / original.height) * 100}%`, width: `${(crop.w / original.width) * 100}%`, height: `${(crop.h / original.height) * 100}%` }} />
              </div>
            </div>
          )}

          <ToolPresets presets={RATIO_PRESETS} onSelect={v => applyRatio((v as any).ratio ?? null)} label="Aspect ratio" />
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { setRatio(null); if (original) setCrop({ x: 0, y: 0, w: original.width, h: original.height }); }} className="px-2.5 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-700">Full image</button>
            <button type="button" onClick={() => setRatio(null)} className={`px-2.5 py-1.5 text-xs rounded-lg ${ratio === null ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>Free</button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="block"><span className="text-xs font-medium uppercase">X</span><input type="number" min={0} value={crop.x} onChange={e => setField('x', +e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
            <label className="block"><span className="text-xs font-medium uppercase">Y</span><input type="number" min={0} value={crop.y} onChange={e => setField('y', +e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
            <label className="block"><span className="text-xs font-medium uppercase">Width</span><input type="number" min={1} value={crop.w} onChange={e => setField('w', +e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
            <label className="block"><span className="text-xs font-medium uppercase">Height</span><input type="number" min={1} value={crop.h} onChange={e => setField('h', +e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
          </div>
          {ratio && <div className="text-xs text-slate-500">Aspect ratio locked — changing width or height updates the other.</div>}
        </>
      }
    />
  );
}
