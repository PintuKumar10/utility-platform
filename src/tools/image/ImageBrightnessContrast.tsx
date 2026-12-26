import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageBrightnessContrast() {
  const [file, setFile] = useState<File | null>(null);
  const [brightness, setBrightness] = usePersistedState('image-brightness', 'brightness', 100);
  const [contrast, setContrast] = usePersistedState('image-brightness', 'contrast', 100);
  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%)`;
    ctx.drawImage(img, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [brightness, contrast]);
  const { original, result, processing, error } = useLiveImagePreview(file, { brightness, contrast }, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => { setFile(null); setBrightness(100); setContrast(100); }}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `adjusted-${file.name.replace(/\.[^.]+$/, '')}.png` : 'adjusted.png'}
      settings={<>
        <label className="block"><span className="text-sm font-medium">Brightness: {brightness}%</span>
          <input type="range" min={20} max={200} value={brightness} onChange={e => setBrightness(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Contrast: {contrast}%</span>
          <input type="range" min={20} max={200} value={contrast} onChange={e => setContrast(+e.target.value)} className="mt-2 w-full" /></label>
        <button type="button" onClick={() => { setBrightness(100); setContrast(100); }} className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm">Reset</button>
      </>} />
  );
}
