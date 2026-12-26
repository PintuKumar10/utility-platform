import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

export default function ImageRotator() {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = usePersistedState('image-rotator', 'angle', 0);
  const [flipH, setFlipH] = usePersistedState('image-rotator', 'flipH', false);
  const [flipV, setFlipV] = usePersistedState('image-rotator', 'flipV', false);

  const process = useCallback(async (img: HTMLImageElement) => {
    const swap = angle === 90 || angle === 270;
    const canvas = document.createElement('canvas');
    canvas.width = swap ? img.height : img.width;
    canvas.height = swap ? img.width : img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [angle, flipH, flipV]);

  const { original, result, processing, error } = useLiveImagePreview(file, { angle, flipH, flipV }, process);

  return (
    <ImageWorkbench
      file={file}
      onFile={fs => { setFile(fs[0]); }}
      onClear={() => { setFile(null); setAngle(0); setFlipH(false); setFlipV(false); }}
      original={original}
      result={result}
      processing={processing}
      error={error}
      downloadName={file ? `rotated-${file.name.replace(/\.[^.]+$/, '')}.png` : 'rotated.png'}
      settings={
        <>
          <div>
            <div className="text-sm font-medium mb-2">Rotation</div>
            <div className="grid grid-cols-4 gap-1.5">
              {[0, 90, 180, 270].map(a => (
                <button key={a} type="button" onClick={() => setAngle(a)}
                  className={`px-2 py-2 rounded-lg text-sm font-medium transition-colors ${angle === a ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>
                  {a}°
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-sm font-medium mb-2">Flip</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button type="button" onClick={() => setFlipH(v => !v)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${flipH ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>Horizontal</button>
              <button type="button" onClick={() => setFlipV(v => !v)} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${flipV ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'}`}>Vertical</button>
            </div>
          </div>
          {(angle !== 0 || flipH || flipV) && (
            <button type="button" onClick={() => { setAngle(0); setFlipH(false); setFlipV(false); }} className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm">Reset settings</button>
          )}
        </>
      }
    />
  );
}
