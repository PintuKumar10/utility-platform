import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

const PRESETS = [
  { label: 'India Passport (35×45mm @ 300 DPI)', w: 413, h: 531 },
  { label: 'US Passport (2×2in @ 300 DPI)', w: 600, h: 600 },
  { label: 'Schengen Visa (35×45mm @ 300 DPI)', w: 413, h: 531 },
  { label: 'UK Passport (35×45mm @ 300 DPI)', w: 413, h: 531 },
  { label: 'China Visa (33×48mm @ 300 DPI)', w: 390, h: 567 },
];

export default function PassportPhotoMaker() {
  const [file, setFile] = useState<File | null>(null);
  const [preset, setPreset] = useState(0);
  const [out, setOut] = useState<Blob | null>(null);

  const make = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const { w, h } = PRESETS[preset];
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, w, h);
    // Cover-crop the image into the target dimensions
    const scale = Math.max(w / img.width, h / img.height);
    const dw = img.width * scale, dh = img.height * scale;
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    setOut(await canvasToBlob(c, 'image/jpeg', 0.92));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop a portrait photo" />}
      {file && (
        <>
          <div className="text-sm font-medium">{file.name}</div>
          <label className="block">
            <span className="text-sm font-medium">Photo preset</span>
            <select value={preset} onChange={e => setPreset(+e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {PRESETS.map((p, i) => <option key={i} value={i}>{p.label}</option>)}
            </select>
          </label>
          <div className="flex gap-2">
            <button onClick={make} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <>
              <img src={URL.createObjectURL(out)} alt="passport preview" className="border border-slate-200 dark:border-slate-700 max-h-64" />
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
                <span className="text-sm">{PRESETS[preset].w}×{PRESETS[preset].h} — {formatBytes(out.size)}</span>
                <button onClick={() => downloadBlob(out, 'passport-photo.jpg')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
