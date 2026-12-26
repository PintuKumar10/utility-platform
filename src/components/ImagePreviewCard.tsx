import { useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import { downloadBlob, formatBytes } from '../utils/file';
import type { OriginalImage, ProcessedImage } from '../hooks/useLiveImagePreview';

interface Props {
  original: OriginalImage | null;
  result: ProcessedImage | null;
  processing: boolean;
  error: string | null;
  downloadName?: string;
  hint?: string;
}

type Mode = 'result' | 'original' | 'compare';

export default function ImagePreviewCard({ original, result, processing, error, downloadName, hint }: Props) {
  const [mode, setMode] = useState<Mode>('result');
  const canCompare = !!(original && result);
  const dimChanged = result && original && (result.width !== original.width || result.height !== original.height);
  const sizeDiff = result && original ? Math.round((1 - result.blob.size / original.size) * 100) : 0;

  return (
    <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-20">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 dark:bg-slate-900 rounded-lg">
          {(['result', 'original', 'compare'] as Mode[]).map(m => (
            <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
              disabled={(m === 'original' && !original) || (m === 'compare' && !canCompare)}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors disabled:opacity-40 focus-visible:ring-2 ring-blue-500 ${mode === m ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
              {m === 'result' ? 'Result' : m === 'original' ? 'Original' : 'Compare'}
            </button>
          ))}
        </div>
        {processing && <span role="status" className="text-xs text-slate-500 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />Updating…</span>}
      </div>

      <div className="relative bg-slate-50 dark:bg-slate-900 flex items-center justify-center min-h-[240px] max-h-[560px] p-2">
        {error && <div role="alert" className="p-6 text-center text-sm text-red-600 max-w-sm">{error}</div>}
        {!error && !result && !processing && (
          <div className="text-center text-slate-400 py-12"><ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-50" /><div className="text-sm">Preview will appear here</div></div>
        )}
        {!error && mode === 'result' && result && <img src={result.url} alt="Processed result" className="max-w-full max-h-[520px] object-contain rounded" />}
        {!error && mode === 'original' && original && <img src={original.url} alt="Original image" className="max-w-full max-h-[520px] object-contain rounded" />}
        {!error && mode === 'compare' && original && result && (
          <div className="w-full p-1"><BeforeAfterSlider before={result.url} after={original.url} beforeAlt="Result" afterAlt="Original" initialPosition={50} /></div>
        )}
      </div>

      {result && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
          <div className="text-xs text-slate-600 dark:text-slate-400 min-w-0">
            {dimChanged && original ? <span>{original.width}×{original.height} → <strong>{result.width}×{result.height}</strong></span> : <span>{result.width}×{result.height}</span>}
            <span className="mx-1.5">·</span><span>{formatBytes(result.blob.size)}</span>
            {original && sizeDiff !== 0 && <span className={sizeDiff > 0 ? 'text-emerald-600 ml-1' : 'text-amber-600 ml-1'}>({sizeDiff > 0 ? '−' : '+'}{Math.abs(sizeDiff)}%)</span>}
          </div>
          {downloadName && <button type="button" onClick={() => downloadBlob(result.blob, downloadName)} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium shrink-0"><Download className="w-3.5 h-3.5" />Download</button>}
        </div>
      )}
      {hint && <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
