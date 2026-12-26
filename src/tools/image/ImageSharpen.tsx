import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';
import { runImageWorker } from '../../utils/runImageWorker';
import FullResExportButton from '../../components/FullResExportButton';

const MAX_DIM = 1600;

export default function ImageSharpen() {
  const [file, setFile] = useState<File | null>(null);
  const [amount, setAmount] = usePersistedState('image-sharpen', 'amount', 1);

  const process = useCallback(async (img: HTMLImageElement) => {
    const scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height));
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, w, h);
    const src = ctx.getImageData(0, 0, w, h);
    // copy buffer because worker transfer detaches it
    const buffer = src.data.buffer.slice(0);
    const out = await runImageWorker({ type: 'sharpen', data: buffer, width: w, height: h, amount });
    ctx.putImageData(out, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: w, height: h };
  }, [amount]);

  const { original, result, processing, error } = useLiveImagePreview(file, { amount }, process);

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `sharpened-${file.name.replace(/\.[^.]+$/, '')}.png` : 'sharpened.png'}
      hint={`Large images are downscaled to ${MAX_DIM}px max for responsive preview/processing. Download matches the preview.`}
      settings={
        <>
          <label className="block">
            <span className="text-sm font-medium">Sharpening: {amount.toFixed(1)}</span>
            <input type="range" min={0.1} max={3} step={0.1} value={amount} onChange={e => setAmount(+e.target.value)} className="mt-2 w-full" />
            <div className="flex justify-between text-xs text-slate-500 mt-1"><span>Subtle</span><span>Aggressive</span></div>
          </label>
          <FullResExportButton file={file} kind="sharpen" settings={{ amount }} name="sharpened" />
        </>
      } />
  );
}
