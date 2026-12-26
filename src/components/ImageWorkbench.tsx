import { ReactNode } from 'react';
import { X } from 'lucide-react';
import FileDropzone from './FileDropzone';
import ImagePreviewCard from './ImagePreviewCard';
import { formatBytes } from '../utils/file';
import type { OriginalImage, ProcessedImage } from '../hooks/useLiveImagePreview';

interface Props {
  file: File | null;
  onFile: (files: File[]) => void;
  onClear: () => void;
  original: OriginalImage | null;
  result: ProcessedImage | null;
  processing: boolean;
  error: string | null;
  downloadName?: string;
  settings: ReactNode;
  hint?: string;
}

export default function ImageWorkbench({ file, onFile, onClear, original, result, processing, error, downloadName, settings, hint }: Props) {
  if (!file) {
    return <FileDropzone accept="image/*" onFiles={onFile} label="Drop an image to start" />;
  }

  return (
    <div className="grid lg:grid-cols-5 gap-6 items-start">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="min-w-0">
            <div className="text-sm font-medium truncate">{file.name}</div>
            {original && <div className="text-xs text-slate-500 mt-0.5">{original.width}×{original.height} · {formatBytes(original.size)}</div>}
          </div>
          <button type="button" onClick={onClear} aria-label="Remove image" className="p-1 text-slate-400 hover:text-red-600 shrink-0">
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-4">{settings}</div>
      </div>
      <div className="lg:col-span-3">
        <ImagePreviewCard original={original} result={result} processing={processing} error={error} downloadName={downloadName} hint={hint} />
      </div>
    </div>
  );
}
