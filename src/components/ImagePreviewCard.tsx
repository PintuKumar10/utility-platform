import { useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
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

export default function ImagePreviewCard({ original, result, processing, error, downloadName, hint }: Props) {
  const [showOriginal, setShowOriginal] = useState(false);
  const display = showOriginal ? original : result;
  const dimChanged = result && original && (result.width !== original.width || result.height !== original.height);
  const sizeDiff = result && original ? Math.round((1 - result.blob.size / original.size) * 100) : 0;

  return (
    <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-20">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-900 rounded-lg">
          <button type="button" onClick={() => setShowOriginal(false)}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${!showOriginal ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            Result
          </button>
          <button type="button" onClick={() => setShowOriginal(true)} disabled={!original}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors disabled:opacity-40 ${showOriginal ? 'bg-white dark:bg-slate-800 text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>
            Original
          </button>
        </div>
        {processing && (
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Updating…
          </span>
        )}
      </div>

      <div className="relative bg-slate-50 dark:bg-slate-900 flex items-center justify-center min-h-[240px] max-h-[520px] p-2">
        {error && <div className="p-6 text-center text-sm text-red-600 max-w-sm">{error}</div>}
        {!error && !display && !processing && (
          <div className="text-center text-slate-400 py-12">
            <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <div className="text-sm">Preview will appear here</div>
          </div>
        )}
        {!error && display && (
          <img src={display.url} alt={showOriginal ? 'Original image' : 'Processed result'} className="max-w-full max-h-[500px] object-contain rounded" />
        )}
      </div>

      {display && (
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
          <div className="text-xs text-slate-600 dark:text-slate-400 min-w-0">
            {showOriginal && original && <span>{original.width}×{original.height} · {formatBytes(original.size)}</span>}
            {!showOriginal && result && (
              <>
                {dimChanged && original ? (
                  <span>{original.width}×{original.height} → <strong>{result.width}×{result.height}</strong></span>
                ) : (
                  <span>{result.width}×{result.height}</span>
                )}
                <span className="mx-1.5">·</span>
                <span>{formatBytes(result.blob.size)}</span>
                {original && sizeDiff !== 0 && (
                  <span className={sizeDiff > 0 ? 'text-emerald-600 ml-1' : 'text-amber-600 ml-1'}>
                    ({sizeDiff > 0 ? '−' : '+'}{Math.abs(sizeDiff)}%)
                  </span>
                )}
              </>
            )}
          </div>
          {!showOriginal && result && downloadName && (
            <button type="button" onClick={() => downloadBlob(result.blob, downloadName)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium shrink-0">
              <Download className="w-3.5 h-3.5" /> Download
            </button>
          )}
        </div>
      )}
      {hint && <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-500">{hint}</div>}
    </div>
  );
}
