import { useCallback, useState } from 'react';
import ImageWorkbench from '../../components/ImageWorkbench';
import { usePersistedState } from '../../hooks/usePersistedState';
import { useLiveImagePreview } from '../../hooks/useLiveImagePreview';
import { canvasToBlob } from '../../utils/image';

const FORMATS = [
  { label: 'PNG', mime: 'image/png', ext: 'png' },
  { label: 'JPEG', mime: 'image/jpeg', ext: 'jpg' },
  { label: 'WebP', mime: 'image/webp', ext: 'webp' },
] as const;

export default function ImageFormatConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [format, setFormat] = usePersistedState<typeof FORMATS[number]['mime']>('image-format-converter', 'format', 'image/png');
  const [quality, setQuality] = usePersistedState('image-format-converter', 'quality', 0.92);

  const process = useCallback(async (img: HTMLImageElement) => {
    const canvas = document.createElement('canvas');
    canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    if (format === 'image/jpeg') { ctx.fillStyle = '#fff'; ctx.fillRect(0,0,canvas.width,canvas.height); }
    ctx.drawImage(img, 0, 0);
    const blob = await canvasToBlob(canvas, format, format === 'image/png' ? undefined : quality);
    return { blob, width: canvas.width, height: canvas.height };
  }, [format, quality]);

  const { original, result, processing, error } = useLiveImagePreview(file, { format, quality }, process);
  const ext = FORMATS.find(f => f.mime === format)?.ext || 'png';
  const base = file ? file.name.replace(/\.[^.]+$/, '') : 'converted';

  return (
    <ImageWorkbench file={file} onFile={fs => setFile(fs[0])} onClear={() => setFile(null)} original={original} result={result} processing={processing} error={error}
      downloadName={`${base}.${ext}`}
      settings={<>
        <label className="block"><span className="text-sm font-medium">Output format</span>
          <select value={format} onChange={e => setFormat(e.target.value as any)} className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {FORMATS.map(f => <option key={f.mime} value={f.mime}>{f.label}</option>)}
          </select></label>
        {format !== 'image/png' && (
          <label className="block"><span className="text-sm font-medium">Quality: {Math.round(quality * 100)}%</span>
            <input type="range" min={0.1} max={1} step={0.05} value={quality} onChange={e => setQuality(+e.target.value)} className="mt-2 w-full" /></label>
        )}
      </>} />
  );
}
