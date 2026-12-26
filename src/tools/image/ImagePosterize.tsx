import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImagePosterize() {
  const [file, setFile] = useState<File | null>(null);
  const [levels, setLevels] = usePersistedState('image-posterize', 'levels', 5);
  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const d = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const step = 255 / Math.max(1, levels - 1);
    for (let i = 0; i < d.data.length; i += 4) {
      d.data[i] = Math.round(Math.round(d.data[i] / step) * step);
      d.data[i + 1] = Math.round(Math.round(d.data[i + 1] / step) * step);
      d.data[i + 2] = Math.round(Math.round(d.data[i + 2] / step) * step);
    }
    ctx.putImageData(d, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [levels]);
  const { original, result, processing, error } = useLiveImagePreview(file, { levels }, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `posterized-${file.name.replace(/\.[^.]+$/, '')}.png` : 'posterized.png'}
      settings={<label className="block"><span className="text-sm font-medium">Color levels: {levels}</span>
        <input type="range" min={2} max={16} value={levels} onChange={e => setLevels(+e.target.value)} className="mt-2 w-full" />
        <div className="text-xs text-slate-500 mt-1">Lower = more dramatic poster effect.</div></label>} />
  );
}
