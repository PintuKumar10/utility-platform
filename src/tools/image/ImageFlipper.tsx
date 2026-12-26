import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageFlipper() {
  const [file, setFile] = useState<File | null>(null);
  const [flipH, setFlipH] = usePersistedState('image-flipper', 'flipH', true);
  const [flipV, setFlipV] = usePersistedState('image-flipper', 'flipV', false);

  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.translate(flipH ? canvas.width : 0, flipV ? canvas.height : 0);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, 0, 0);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [flipH, flipV]);

  const { original, result, processing, error } = useLiveImagePreview(file, { flipH, flipV }, process);

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => { setFile(null); setFlipH(true); setFlipV(false); }}
      original={original} result={result} processing={processing} error={error}
      downloadName={file ? `flipped-${file.name.replace(/\.[^.]+$/, '')}.png` : 'flipped.png'}
      settings={<>
        <div>
          <div className="text-sm font-medium mb-2">Flip</div>
          <div className="grid grid-cols-2 gap-1.5">
            <button type="button" onClick={() => setFlipH(v => !v)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${flipH ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>Horizontal</button>
            <button type="button" onClick={() => setFlipV(v => !v)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${flipV ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>Vertical</button>
          </div>
        </div>
        <button type="button" onClick={() => { setFlipH(false); setFlipV(false); }} className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm">Reset</button>
      </>} />
  );
}
