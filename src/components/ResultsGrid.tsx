import { useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
import { downloadBlob, formatBytes } from '../utils/file';
import { createZip } from '../utils/zip';
import type { ResultTile } from '../hooks/useLiveImageSplit';

interface Props {
  results: ResultTile[];
  processing: boolean;
  error: string | null;
  hint?: string;
  downloadAllPrefix?: string;
}

export default function ResultsGrid({ results, processing, error, hint, downloadAllPrefix = 'result' }: Props) {
  const [busy, setBusy] = useState(false);
  const [zipError, setZipError] = useState<string | null>(null);

  const downloadOne = (tile: ResultTile) => {
    downloadBlob(tile.blob, `${downloadAllPrefix}-${tile.label}.png`);
  };

  const downloadAll = async () => {
    setBusy(true);
    setZipError(null);
    try {
      const entries = await Promise.all(results.map(async tile => ({
        name: `${downloadAllPrefix}-${tile.label}.png`,
        data: new Uint8Array(await tile.blob.arrayBuffer()),
      })));
      downloadBlob(createZip(entries), `${downloadAllPrefix}.zip`);
    } catch (e) {
      setZipError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const totalSize = results.reduce((s, t) => s + t.blob.size, 0);
  const gridCols = results.length <= 1 ? 'grid-cols-1' : results.length <= 4 ? 'grid-cols-2' : results.length <= 9 ? 'grid-cols-3' : 'grid-cols-4';

  return (
    <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-20">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{results.length > 0 ? `${results.length} result${results.length !== 1 ? 's' : ''}` : 'Result'}</span>
          {results.length > 0 && <span className="text-xs text-slate-500">· {formatBytes(totalSize)} total</span>}
        </div>
        {processing && <span className="text-xs text-slate-500 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />Updating…</span>}
      </div>

      <div className="p-3">
        {error && <div className="p-6 text-center text-sm text-red-600">{error}</div>}
        {!error && results.length === 0 && !processing && (
          <div className="text-center text-slate-400 py-12"><ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-50" /><div className="text-sm">Results will appear here</div></div>
        )}
        {results.length > 0 && (
          <div className={`grid gap-3 ${gridCols}`}>
            {results.map(tile => (
              <div key={tile.label} className="group rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900">
                <div className="relative aspect-square flex items-center justify-center bg-slate-100 dark:bg-slate-950">
                  <img src={tile.url} alt={tile.label} className="max-w-full max-h-full object-contain" />
                  <button type="button" onClick={() => downloadOne(tile)} aria-label={`Download ${tile.label}`}
                    className="absolute top-1.5 right-1.5 p-1.5 rounded-lg bg-white/90 dark:bg-slate-800/90 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Download className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
                  </button>
                </div>
                <div className="px-2 py-1.5 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0"><div className="font-medium truncate">{tile.label}</div><div className="text-slate-500">{tile.width}×{tile.height} · {formatBytes(tile.blob.size)}</div></div>
                  <button type="button" onClick={() => downloadOne(tile)} aria-label={`Download ${tile.label}`} className="p-1 text-slate-400 hover:text-blue-600 shrink-0"><Download className="w-3.5 h-3.5" /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {results.length > 1 && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
          <div className="text-xs text-slate-600 dark:text-slate-400">{zipError ? zipError : busy ? 'Building ZIP…' : `${results.length} files ready`}</div>
          <button type="button" onClick={downloadAll} disabled={busy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium shrink-0 disabled:opacity-50">
            <Download className="w-3.5 h-3.5" />Download all (.zip)
          </button>
        </div>
      )}
      {hint && <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
