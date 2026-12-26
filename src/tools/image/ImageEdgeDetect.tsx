import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';
import { runImageWorker } from '../../utils/runImageWorker';
import FullResExportButton from '../../components/FullResExportButton';

const MAX_DIM = 1400;

export default function ImageEdgeDetect() {
  const [file, setFile] = useState<File | null>(null);
  const [threshold, setThreshold] = usePersistedState('image-edge-detect', 'threshold', 100);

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
    const out = await runImageWorker({ type: 'edge', data: buffer, width: w, height: h, threshold });
    ctx.putImageData(out, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: w, height: h };
  }, [threshold]);

  const { original, result, processing, error } = useLiveImagePreview(file, { threshold }, process);

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={file ? `edges-${file.name.replace(/\.[^.]+$/, '')}.png` : 'edges.png'}
      hint={`Sobel edge detection. Large images are downscaled to ${MAX_DIM}px max for responsiveness. Download matches the preview.`}
      settings={
        <>
          <label className="block">
            <span className="text-sm font-medium">Threshold: {threshold}</span>
            <input type="range" min={20} max={400} value={threshold} onChange={e => setThreshold(+e.target.value)} className="mt-2 w-full" />
            <div className="flex justify-between text-xs text-slate-500 mt-1"><span>More edges</span><span>Fewer edges</span></div>
          </label>
          <FullResExportButton file={file} kind="edge" settings={{ threshold }} name="edges" />
        </>
      } />
  );
}
