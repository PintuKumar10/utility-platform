import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageRotator() {
  const [file, setFile] = useState<File | null>(null);
  const [out, setOut] = useState<Blob | null>(null);
  const [busy, setBusy] = useState(false);

  const transform = async (angle: number, flipH = false, flipV = false) => {
    if (!file) return;
    setBusy(true);
    try {
      const img = await loadImage(file);
      const swap = angle === 90 || angle === 270;
      const canvas = document.createElement('canvas');
      canvas.width = swap ? img.height : img.width;
      canvas.height = swap ? img.width : img.height;
      const ctx = canvas.getContext('2d')!;
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((angle * Math.PI) / 180);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      setOut(await canvasToBlob(canvas, 'image/png'));
    } finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image to rotate" />}
      {file && (
        <>
          <div className="text-sm"><span className="font-medium">{file.name}</span></div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => transform(90)} disabled={busy} className="px-3 py-2 bg-blue-600 text-white rounded-lg">Rotate 90° CW</button>
            <button onClick={() => transform(270)} disabled={busy} className="px-3 py-2 bg-blue-600 text-white rounded-lg">Rotate 90° CCW</button>
            <button onClick={() => transform(180)} disabled={busy} className="px-3 py-2 bg-blue-600 text-white rounded-lg">Rotate 180°</button>
            <button onClick={() => transform(0, true, false)} disabled={busy} className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Flip H</button>
            <button onClick={() => transform(0, false, true)} disabled={busy} className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Flip V</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex items-center justify-between">
              <span className="text-sm">Done</span>
              <button onClick={() => downloadBlob(out, `rotated-${file.name}`)}
                className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
