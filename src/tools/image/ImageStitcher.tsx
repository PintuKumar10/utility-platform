import { useCallback } from 'react';
import { X, ArrowUp, ArrowDown } from 'lucide-react';
import FileDropzone from '../../components/FileDropzone';
import ImagePreviewCard from '../../components/ImagePreviewCard';
import { useLiveImageMultiInput } from '../../hooks/useLiveImageMultiInput';
import { useMultiFileList } from '../../hooks/useMultiFileList';
import { usePersistedState } from '../../hooks/usePersistedState';
import { canvasToBlob } from '../../utils/image';
import { formatBytes } from '../../utils/file';

export default function ImageStitcher() {
  const { files, add, remove, move, clear } = useMultiFileList();
  const [direction, setDirection] = usePersistedState<'h' | 'v'>('image-stitcher', 'direction', 'h');

  const process = useCallback(async (imgs: HTMLImageElement[]) => {
    if (imgs.length === 0) throw new Error('Add at least one image');
    const canvas = document.createElement('canvas');
    if (direction === 'h') {
      canvas.width = imgs.reduce((s, i) => s + i.width, 0);
      canvas.height = Math.max(...imgs.map(i => i.height));
    } else {
      canvas.width = Math.max(...imgs.map(i => i.width));
      canvas.height = imgs.reduce((s, i) => s + i.height, 0);
    }
    const ctx = canvas.getContext('2d')!;
    let x = 0, y = 0;
    for (const img of imgs) {
      ctx.drawImage(img, x, y);
      if (direction === 'h') x += img.width; else y += img.height;
    }
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [direction]);

  const { result, processing, error } = useLiveImageMultiInput(files, { direction }, process);

  if (files.length === 0) return <FileDropzone accept="image/*" multiple onFiles={add} label="Drop images to stitch" />;

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-2 space-y-4">
        <div>
          <div className="text-sm font-medium mb-2">{files.length} image{files.length !== 1 ? 's' : ''} · {formatBytes(files.reduce((s, f) => s + f.size, 0))}</div>
          <ul className="space-y-1.5">
            {files.map((f, i) => (
              <li key={`${f.name}-${f.size}-${i}`} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm">
                <span className="text-xs text-slate-500 w-5 shrink-0">{i + 1}</span>
                <span className="flex-1 truncate">{f.name}</span>
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up" className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"><ArrowUp className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === files.length - 1} aria-label="Move down" className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"><ArrowDown className="w-3.5 h-3.5" /></button>
                <button type="button" onClick={() => remove(i)} aria-label="Remove" className="p-1 text-slate-400 hover:text-red-600"><X className="w-3.5 h-3.5" /></button>
              </li>
            ))}
          </ul>
        </div>
        <FileDropzone accept="image/*" multiple onFiles={add} label="Add more images" />
        <div>
          <div className="text-sm font-medium mb-2">Stitch direction</div>
          <div className="grid grid-cols-2 gap-1.5">
            <button type="button" onClick={() => setDirection('h')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${direction === 'h' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>Horizontal →</button>
            <button type="button" onClick={() => setDirection('v')} className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${direction === 'v' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>Vertical ↓</button>
          </div>
        </div>
        <button type="button" onClick={clear} className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm">Clear all</button>
      </div>
      <div className="lg:col-span-3">
        <ImagePreviewCard original={null} result={result} processing={processing} error={error} downloadName="stitched.png" hint="Images are stitched in the order shown. Use arrows to reorder." />
      </div>
    </div>
  );
}
