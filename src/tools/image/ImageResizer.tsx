import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { useToast } from '../../components/Toast';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function ImageResizer() {
  const toast = useToast();
  const [file, setFile] = useState<File | null>(null);
  const [dims, setDims] = useState({ w: 0, h: 0, origW: 0, origH: 0 });
  const [maintain, setMaintain] = useState(true);
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const onFiles = async (files: File[]) => {
    const f = files[0];
    if (!f.type.startsWith('image/')) { setErr('Please select an image file.'); return; }
    try {
      const img = await loadImage(f);
      setFile(f);
      setDims({ w: img.width, h: img.height, origW: img.width, origH: img.height });
      setOut(null); setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  const resize = async () => {
    if (!file) return;
    setBusy(true); setErr(null);
    try {
      const img = await loadImage(file);
      const canvas = document.createElement('canvas');
      canvas.width = dims.w; canvas.height = dims.h;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, dims.w, dims.h);
      const blob = await canvasToBlob(canvas, 'image/png');
      setOut(blob);
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={onFiles} label="Drop an image to resize" />}
      {file && (
        <>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            <span className="font-medium">{file.name}</span> — original {dims.origW}×{dims.origH} ({formatBytes(file.size)})
          </div>
          <div className="grid grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Width (px)</span>
              <input type="number" value={dims.w} min={1}
                onChange={e => {
                  const w = +e.target.value || 1;
                  setDims(d => ({ ...d, w, h: maintain ? Math.round(w * (d.origH / d.origW)) : d.h }));
                }}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Height (px)</span>
              <input type="number" value={dims.h} min={1}
                onChange={e => {
                  const h = +e.target.value || 1;
                  setDims(d => ({ ...d, h, w: maintain ? Math.round(h * (d.origW / d.origH)) : d.w }));
                }}
                className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            </label>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={maintain} onChange={e => setMaintain(e.target.checked)} />
            Maintain aspect ratio
          </label>
          <div className="flex gap-2">
            <button onClick={resize} disabled={busy}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg disabled:opacity-50">
              {busy ? 'Resizing...' : 'Resize'}
            </button>
            <button onClick={() => { setFile(null); setOut(null); setErr(null); }}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between">
              <span className="text-sm">Ready — {formatBytes(out.size)}</span>
              <button onClick={() => downloadBlob(out, `resized-${file.name}`)}
                className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
