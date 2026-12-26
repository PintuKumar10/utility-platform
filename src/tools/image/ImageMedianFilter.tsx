import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';
import { runImageWorker } from '../../utils/runImageWorker';
import FullResExportButton from '../../components/FullResExportButton';

const MAX_DIM = 1200;

export default function ImageMedianFilter() {
  const [file, setFile] = useState<File | null>(null);

  const process = useCallback(async (img: HTMLImageElement) => {
    const scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, w, h);
    const src = ctx.getImageData(0, 0, w, h);
    const buffer = src.data.buffer.slice(0);
    const out = await runImageWorker({ type: 'median', data: buffer, width: w, height: h });
    ctx.putImageData(out, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: w, height: h };
  }, []);

  const { original, result, processing, error } = useLiveImagePreview(file, {}, process);

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `denoised-${file.name.replace(/\.[^.]+$/, '')}.png` : 'denoised.png'}
      hint={`3×3 median filter (salt-and-pepper noise). Large images are downscaled to ${MAX_DIM}px max for responsiveness. Download matches the preview.`}
      settings={
        <>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 text-sm text-slate-600 dark:text-slate-400">No settings — the denoised result appears automatically.</div>
          <FullResExportButton file={file} kind="median" name="denoised" />
        </>
      } />
  );
}
