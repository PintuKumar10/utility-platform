import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageStretcher() {
  const [file, setFile] = useState<File | null>(null);
  const [width, setWidth] = usePersistedState('image-stretcher', 'width', 800);
  const [height, setHeight] = usePersistedState('image-stretcher', 'height', 600);

  const onFile = (files: File[]) => {
    const f = files[0]; setFile(f);
    const img = new Image(); const url = URL.createObjectURL(f);
    img.onload = () => { setWidth(img.width); setHeight(img.height); URL.revokeObjectURL(url); };
    img.src = url;
  };

  const process = useCallback(async (img: HTMLImageElement) => {
    const w = Math.max(1, Math.round(width));
    const h = Math.max(1, Math.round(height));
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    canvas.getContext('2d')!.drawImage(img, 0, 0, w, h);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: w, height: h };
  }, [width, height]);

  const { original, result, processing, error } = useLiveImagePreview(file, { width, height }, process);
  return (
    <ImageWorkbench file={file} onFile={onFile} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `stretched-${file.name.replace(/\.[^.]+$/, '')}.png` : 'stretched.png'}
      hint="Stretching ignores aspect ratio and may distort the image."
      settings={<div className="grid grid-cols-2 gap-3">
        <label className="block"><span className="text-sm font-medium">Width (px)</span>
          <input type="number" min={1} value={width} onChange={e => setWidth(+e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
        <label className="block"><span className="text-sm font-medium">Height (px)</span>
          <input type="number" min={1} value={height} onChange={e => setHeight(+e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
      </div>} />
  );
}
