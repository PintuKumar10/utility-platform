import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImagePixelator() {
  const [file, setFile] = useState<File | null>(null);
  const [pixelSize, setPixelSize] = usePersistedState('image-pixelator', 'pixelSize', 12);
  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    // downscale then upscale for pixelation
    const w = Math.max(1, Math.floor(img.width / pixelSize));
    const h = Math.max(1, Math.floor(img.height / pixelSize));
    const tmp = document.createElement('canvas');
    tmp.width = w; tmp.height = h;
    const tctx = tmp.getContext('2d')!;
    tctx.imageSmoothingEnabled = false;
    tctx.drawImage(img, 0, 0, w, h);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(tmp, 0, 0, w, h, 0, 0, canvas.width, canvas.height);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [pixelSize]);
  const { original, result, processing, error } = useLiveImagePreview(file, { pixelSize }, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `pixelated-${file.name.replace(/\.[^.]+$/, '')}.png` : 'pixelated.png'}
      settings={<label className="block"><span className="text-sm font-medium">Pixel size: {pixelSize}px</span>
        <input type="range" min={2} max={60} value={pixelSize} onChange={e => setPixelSize(+e.target.value)} className="mt-2 w-full" /></label>} />
  );
}
