import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageResizer() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = usePersistedState('image-resizer', 'width', 800);
  const [height, setHeight] = usePersistedState('image-resizer', 'height', 600);
  const [keepAspect, setKeepAspect] = usePersistedState('image-resizer', 'keepAspect', true);
  const [aspect, setAspect] = usePersistedState('image-resizer', 'aspect', 4 / 3);

  const onFile = (files: File[]) => {
    const f = files[0];
    setFile(f);
    const img = new Image();
    const url = URL.createObjectURL(f);
    img.onload = () => { setWidth(img.width); setHeight(img.height); setAspect(img.width / img.height || 1); URL.revokeObjectURL(url); };
    img.src = url;
  };

  const process = useCallback(async (img: HTMLImageElement) => {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, w, h);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: w, height: h };
  }, [width, height]);

  const { original, result, processing, error } = useLiveImagePreview(file, { width, height }, process);

  return (
    <ImageWorkbench file={file} onFile={onFile} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `resized-${file.name.replace(/\.[^.]+$/, '')}.png` : 'resized.png'}
      settings={<>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="text-sm font-medium">Width (px)</span>
            <input type="number" min={1} aria-label="Width in pixels" value={width} onChange={e => { const w = +e.target.value; setWidth(w); if (keepAspect) setHeight(Math.max(1, Math.round(w / (aspect || 1)))); }}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
          <label className="block"><span className="text-sm font-medium">Height (px)</span>
            <input type="number" min={1} aria-label="Height in pixels" value={height} onChange={e => { const h = +e.target.value; setHeight(h); if (keepAspect) setWidth(Math.max(1, Math.round(h * (aspect || 1)))); }}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={keepAspect} onChange={e => setKeepAspect(e.target.checked)} /> Keep aspect ratio</label>
        {original && <div className="flex flex-wrap gap-2">{[[0.25,'25%'],[0.5,'50%'],[1,'100%'],[2,'200%']].map(([m,label]) => (
          <button key={String(label)} type="button" onClick={() => { const w = Math.round(original.width * (m as number)); const h = Math.round(original.height * (m as number)); setWidth(w); setHeight(h); setAspect(original.width/original.height||1); }}
            className="px-2 py-1 text-xs rounded bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600">{label}</button>
        ))}</div>}
      </>} />
  );
}
