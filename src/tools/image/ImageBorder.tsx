import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageBorder() {
  const [file, setFile] = useState<File | null>(null);
  const [size, setSize] = usePersistedState('image-border', 'size', 20);
  const [color, setColor] = usePersistedState('image-border', 'color', '#ffffff');

  const process = useCallback(async (img: HTMLImageElement) => {
    const s = Math.max(0, Math.round(size));
    const canvas = document.createElement('canvas');
    canvas.width = img.width + s * 2; canvas.height = img.height + s * 2;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, s, s);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [size, color]);

  const { original, result, processing, error } = useLiveImagePreview(file, { size, color }, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `border-${file.name.replace(/\.[^.]+$/, '')}.png` : 'border.png'}
      settings={<>
        <label className="block"><span className="text-sm font-medium">Border size: {size}px</span>
          <input type="range" min={0} max={200} value={size} onChange={e => setSize(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Border color</span>
          <div className="mt-1 flex items-center gap-2">
            <input type="color" value={color} onChange={e => setColor(e.target.value)} className="h-10 w-14 rounded border border-slate-300 dark:border-slate-700" />
            <input type="text" value={color} onChange={e => setColor(e.target.value)} className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono" />
          </div></label>
      </>} />
  );
}
