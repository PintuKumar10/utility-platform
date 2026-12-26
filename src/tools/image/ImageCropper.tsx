import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageCropper() {
  const [file, setFile] = useState<File | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [w, setW] = useState(100);
  const [h, setH] = useState(100);

  const onFile = (files: File[]) => {
    const f = files[0]; setFile(f);
    const img = new Image(); const url = URL.createObjectURL(f);
    img.onload = () => { setX(0); setY(0); setW(img.width); setH(img.height); URL.revokeObjectURL(url); };
    img.src = url;
  };

  const process = useCallback(async (img: HTMLImageElement) => {
    const sx = Math.max(0, Math.min(Math.round(x), img.width - 1));
    const sy = Math.max(0, Math.min(Math.round(y), img.height - 1));
    const sw = Math.max(1, Math.min(Math.round(w), img.width - sx));
    const sh = Math.max(1, Math.min(Math.round(h), img.height - sy));
    const canvas = document.createElement('canvas');
    canvas.width = sw; canvas.height = sh;
    canvas.getContext('2d')!.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: sw, height: sh };
  }, [x, y, w, h]);

  const { original, result, processing, error } = useLiveImagePreview(file, { x, y, w, h }, process);
  return (
    <ImageWorkbench file={file} onFile={onFile} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `cropped-${file.name.replace(/\.[^.]+$/, '')}.png` : 'cropped.png'}
      hint="Set crop area (pixels). The result preview updates live."
      settings={<>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="text-sm font-medium">X</span><input type="number" min={0} value={x} onChange={e => setX(+e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
          <label className="block"><span className="text-sm font-medium">Y</span><input type="number" min={0} value={y} onChange={e => setY(+e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
          <label className="block"><span className="text-sm font-medium">Width</span><input type="number" min={1} value={w} onChange={e => setW(+e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
          <label className="block"><span className="text-sm font-medium">Height</span><input type="number" min={1} value={h} onChange={e => setH(+e.target.value)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
        </div>
        {original && <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { setX(0); setY(0); setW(original.width); setH(original.height); }} className="px-2 py-1 text-xs rounded bg-slate-100 dark:bg-slate-700">Full image</button>
          <button type="button" onClick={() => { const s = Math.min(original.width, original.height); setX(Math.floor((original.width-s)/2)); setY(Math.floor((original.height-s)/2)); setW(s); setH(s); }} className="px-2 py-1 text-xs rounded bg-slate-100 dark:bg-slate-700">Center square</button>
        </div>}
      </>} />
  );
}
