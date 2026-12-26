import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

type Format = 'image/jpeg' | 'image/webp';

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [quality, setQuality] = usePersistedState('image-compressor', 'quality', 0.8);
  const [format, setFormat] = usePersistedState<Format>('image-compressor', 'format', 'image/jpeg');
  const [mode, setMode] = usePersistedState<'quality' | 'target'>('image-compressor', 'mode', 'quality');
  const [targetKB, setTargetKB] = usePersistedState('image-compressor', 'targetKB', 500);

  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    if (format === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); }
    ctx.drawImage(img, 0, 0);
    let blob: Blob;
    if (mode === 'target') {
      let lo = 0.05, hi = 1, best: Blob | null = null;
      for (let i = 0; i < 8; i++) {
        const mid = (lo + hi) / 2;
        const b = await canvasToBlob(canvas, format, mid);
        if (b.size <= targetKB * 1024) { best = b; lo = mid; } else { hi = mid; }
      }
      if (!best) throw new Error(`Can't fit under ${targetKB} KB. Try a larger target or WebP.`);
      blob = best;
    } else {
      blob = await canvasToBlob(canvas, format, quality);
    }
    return { blob, width: canvas.width, height: canvas.height };
  }, [quality, format, mode, targetKB]);

  const { original, result, processing, error } = useLiveImagePreview(file, { quality, format, mode, targetKB }, process);
  const ext = format === 'image/jpeg' ? 'jpg' : 'webp';
  const base = file ? file.name.replace(/\.[^.]+$/, '') : 'image';

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={`${base}-compressed.${ext}`}
      settings={<>
        <div>
          <div className="text-sm font-medium mb-2">Mode</div>
          <div className="grid grid-cols-2 gap-1.5">
            {(['quality','target'] as const).map(m => (
              <button key={m} type="button" onClick={() => setMode(m)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${mode===m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>{m === 'quality' ? 'By quality' : 'Target size'}</button>
            ))}
          </div>
        </div>
        {mode === 'quality' ? (
          <label className="block"><span className="text-sm font-medium">Quality: {Math.round(quality * 100)}%</span>
            <input type="range" min={0.1} max={1} step={0.05} value={quality} onChange={e => setQuality(+e.target.value)} className="mt-2 w-full" />
            <div className="flex justify-between text-xs text-slate-500 mt-1"><span>Smaller</span><span>Better quality</span></div></label>
        ) : (
          <label className="block"><span className="text-sm font-medium">Target file size (KB)</span>
            <input type="number" min={10} value={targetKB} onChange={e => setTargetKB(+e.target.value || 100)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" /></label>
        )}
        <label className="block"><span className="text-sm font-medium">Format</span>
          <select value={format} onChange={e => setFormat(e.target.value as Format)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            <option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option>
          </select></label>
      </>} />
  );
}
