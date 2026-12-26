import { useCallback } from 'react';
import { X, ArrowUp, ArrowDown } from 'lucide-react';
import FileDropzone from '../../components/FileDropzone';
import ImagePreviewCard from '../../components/ImagePreviewCard';
import { useLiveImageMultiInput } from '../../hooks/useLiveImageMultiInput';
import { useMultiFileList } from '../../hooks/useMultiFileList';
import { usePersistedState } from '../../hooks/usePersistedState';
import { canvasToBlob } from '../../utils/image';
import { formatBytes } from '../../utils/file';

export default function CollageMaker() {
  const { files, add, remove, move, clear } = useMultiFileList();
  const [cols, setCols] = usePersistedState<number>('collage-maker', 'cols', 2);
  const [gap, setGap] = usePersistedState<number>('collage-maker', 'gap', 8);
  const [bg, setBg] = usePersistedState<string>('collage-maker', 'bg', '#ffffff');

  const process = useCallback(async (imgs: HTMLImageElement[]) => {
    if (imgs.length === 0) throw new Error('Add at least one image');
    const cellW = Math.max(...imgs.map(i => i.width));
    const cellH = Math.max(...imgs.map(i => i.height));
    const rows = Math.ceil(imgs.length / cols);
    const canvas = document.createElement('canvas');
    canvas.width = cols * cellW + (cols + 1) * gap;
    canvas.height = rows * cellH + (rows + 1) * gap;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    imgs.forEach((img, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const x = gap + col * (cellW + gap);
      const y = gap + row * (cellH + gap);
      const scale = Math.min(cellW / img.width, cellH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, x + (cellW - dw) / 2, y + (cellH - dh) / 2, dw, dh);
    });
    const blob = await canvasToBlob(canvas, 'image/png');
    return { blob, width: canvas.width, height: canvas.height };
  }, [cols, gap, bg]);

  const { result, processing, error } = useLiveImageMultiInput(files, { cols, gap, bg }, process);

  if (files.length === 0) return <FileDropzone accept="image/*" multiple onFiles={add} label="Drop images for the collage" />;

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
        <label className="block"><span className="text-sm font-medium">Columns: {cols}</span>
          <input type="range" min={1} max={6} value={cols} onChange={e => setCols(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Gap: {gap}px</span>
          <input type="range" min={0} max={60} value={gap} onChange={e => setGap(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Background color</span>
          <div className="mt-2 flex items-center gap-2">
            <input type="color" value={bg} onChange={e => setBg(e.target.value)} className="h-10 w-16 rounded border border-slate-300 dark:border-slate-700 cursor-pointer" />
            <input type="text" value={bg} onChange={e => setBg(e.target.value)} className="flex-1 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </div></label>
        <button type="button" onClick={clear} className="w-full px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-sm">Clear all</button>
      </div>
      <div className="lg:col-span-3">
        <ImagePreviewCard original={null} result={result} processing={processing} error={error} downloadName="collage.png" hint="Images are laid out left-to-right, top-to-bottom in the order shown." />
      </div>
    </div>
  );
}
