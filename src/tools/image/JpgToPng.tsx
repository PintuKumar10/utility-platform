import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function JpgToPng() {
  const [out, setOut] = useState<Blob | null>(null);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const convert = async (files: File[]) => {
    const f = files[0];
    if (!f.type.includes('jpeg') && !f.type.includes('jpg') && !f.name.toLowerCase().endsWith('.jpg') && !f.name.toLowerCase().endsWith('.jpeg')) {
      setErr('Please select a JPG or JPEG file.'); return;
    }
    setBusy(true); setErr(null); setOut(null);
    try {
      const img = await loadImage(f);
      const canvas = document.createElement('canvas');
      canvas.width = img.width; canvas.height = img.height;
      canvas.getContext('2d')!.drawImage(img, 0, 0);
      const blob = await canvasToBlob(canvas, 'image/png');
      setOut(blob);
      setName(f.name.replace(/\.(jpe?g)$/i, '.png'));
    } catch (e) { setErr((e as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="image/jpeg,image/jpg" onFiles={convert} label="Drop a JPG file" />
      {busy && <p className="text-sm">Converting...</p>}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {out && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between">
          <span className="text-sm">PNG ready — {formatBytes(out.size)}</span>
          <button onClick={() => downloadBlob(out, name)}
            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download PNG</button>
        </div>
      )}
    </div>
  );
}
