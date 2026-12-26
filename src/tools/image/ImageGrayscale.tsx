import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageGrayscale() {
  const [file, setFile] = useState<File | null>(null);
  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.filter = 'grayscale(100%)';
    ctx.drawImage(img, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, []);
  const { original, result, processing, error } = useLiveImagePreview(file, {}, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `grayscale-${file.name.replace(/\.[^.]+$/, '')}.png` : 'grayscale.png'}
      settings={<p className="text-sm text-slate-600 dark:text-slate-400">The image is converted to grayscale automatically. Download when ready.</p>} />
  );
}
