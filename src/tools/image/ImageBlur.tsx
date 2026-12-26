import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageBlur() {
  const [file, setFile] = useState<File | null>(null);
  const [radius, setRadius] = usePersistedState('image-blur', 'radius', 6);
  const process = useCallback(async (img: HTMLImageElement) => {
    const pad = radius * 2;
    const canvas = document.createElement('canvas');
    canvas.width = img.width + pad * 2; canvas.height = img.height + pad * 2;
    const ctx = canvas.getContext('2d')!;
    ctx.filter = `blur(${radius}px)`;
    ctx.drawImage(img, pad, pad);
    // crop back to original size
    const out = document.createElement('canvas');
    out.width = img.width; out.height = img.height;
    out.getContext('2d')!.drawImage(canvas, pad, pad, img.width, img.height, 0, 0, img.width, img.height);
    const blob = await canvasToBlob(out, 'image/png');
    return { blob, width: out.width, height: out.height };
  }, [radius]);
  const { original, result, processing, error } = useLiveImagePreview(file, { radius }, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `blurred-${file.name.replace(/\.[^.]+$/, '')}.png` : 'blurred.png'}
      settings={<label className="block"><span className="text-sm font-medium">Blur radius: {radius}px</span>
        <input type="range" min={1} max={30} value={radius} onChange={e => setRadius(+e.target.value)} className="mt-2 w-full" /></label>} />
  );
}
