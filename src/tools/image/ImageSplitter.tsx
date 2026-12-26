import { useCallback, useState } from 'react';
import { X } from 'lucide-react';
import FileDropzone from '../../components/FileDropzone';
import ResultsGrid from '../../components/ResultsGrid';
import { useLiveImageSplit } from '../../hooks/useLiveImageSplit';
import { usePersistedState } from '../../hooks/usePersistedState';
import { canvasToBlob } from '../../utils/image';
import { formatBytes } from '../../utils/file';

export default function ImageSplitter() {
  const [file, setFile] = useState<File | null>(null);
  const [cols, setCols] = usePersistedState<number>('image-splitter', 'cols', 2);
  const [rows, setRows] = usePersistedState<number>('image-splitter', 'rows', 2);

  const split = useCallback(async (img: HTMLImageElement) => {
    const cw = Math.max(1, Math.floor(img.width / cols));
    const ch = Math.max(1, Math.floor(img.height / rows));
    const tiles: { blob: Blob; label: string; width: number; height: number }[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const canvas = document.createElement('canvas');
        canvas.width = cw;
        canvas.height = ch;
        canvas.getContext('2d')!.drawImage(img, c * cw, r * ch, cw, ch, 0, 0, cw, ch);
        tiles.push({ blob: await canvasToBlob(canvas, 'image/png'), label: `r${r + 1}c${c + 1}`, width: cw, height: ch });
      }
    }
    return tiles;
  }, [cols, rows]);

  const { source, results, processing, error } = useLiveImageSplit(file, { cols, rows }, split);

  if (!file) return <FileDropzone accept="image/*" onFiles={fs => setFile(fs[0])} label="Drop an image to split" />;

  const totalTiles = cols * rows;
  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{file.name}</div>
            {source && <div className="text-xs text-slate-500 mt-0.5">{source.width}×{source.height} · {formatBytes(source.size)}</div>}
          </div>
          <button type="button" onClick={() => setFile(null)} aria-label="Remove image" className="p-1 text-slate-400 hover:text-red-600 shrink-0"><X className="w-4 h-4" /></button>
        </div>

        <label className="block"><span className="text-sm font-medium">Columns: {cols}</span>
          <input type="range" min={1} max={10} value={cols} onChange={e => setCols(+e.target.value)} className="mt-2 w-full" /></label>
        <label className="block"><span className="text-sm font-medium">Rows: {rows}</span>
          <input type="range" min={1} max={10} value={rows} onChange={e => setRows(+e.target.value)} className="mt-2 w-full" /></label>

        <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-sm text-slate-700 dark:text-slate-300">
          Will produce <strong>{totalTiles}</strong> tile{totalTiles !== 1 ? 's' : ''}
          {source && totalTiles > 1 && <> of <strong>{Math.floor(source.width / cols)}×{Math.floor(source.height / rows)}</strong> each</>}
        </div>
      </div>
      <div className="lg:col-span-3">
        <ResultsGrid results={results} processing={processing} error={error} downloadAllPrefix={file.name.replace(/\.[^.]+$/, '')}
          hint={`Splits into a ${cols}×${rows} grid. Results update live as you adjust sliders.`} />
      </div>
    </div>
  );
}
