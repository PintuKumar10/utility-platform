import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import FullResExportButton from '../../components/FullResExportButton';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';
import { runImageWorker } from '../../utils/runImageWorker';

const MAX_DIM = 1600;

export default function ImagePosterize() {
  const [file, setFile] = useState<File | null>(null);
  const [levels, setLevels] = usePersistedState('image-posterize', 'levels', 5);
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
    const out = await runImageWorker({ type: 'posterize', data: buffer, width: w, height: h, levels });
    ctx.putImageData(out, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: w, height: h };
  }, [levels]);
  const { original, result, processing, error } = useLiveImagePreview(file, { levels }, process);
  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `posterized-${file.name.replace(/\.[^.]+$/, '')}.png` : 'posterized.png'}
      hint={`Large images are downscaled to ${MAX_DIM}px max for responsive preview. Download matches the preview; full-resolution export processes the original in tiles.`}
      settings={<>
        <label className="block"><span className="text-sm font-medium">Color levels: {levels}</span>
          <input type="range" min={2} max={16} value={levels} onChange={e => setLevels(+e.target.value)} className="mt-2 w-full" />
          <div className="text-xs text-slate-500 mt-1">Lower = more dramatic poster effect.</div></label>
        <FullResExportButton file={file} kind="posterize" settings={{ levels }} name="posterized" />
      </>} />
  );
}
