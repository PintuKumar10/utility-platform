import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

export default function YouTubeThumbnailMaker() {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState('Your Title Here');
  const [out, setOut] = useState<Blob | null>(null);

  const make = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const W = 1280, H = 720;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d')!;
    // Cover-fit image
    const scale = Math.max(W / img.width, H / img.height);
    const dw = img.width * scale, dh = img.height * scale;
    ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
    // Dark gradient at bottom for text contrast
    const grad = ctx.createLinearGradient(0, H * 0.5, 0, H);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.75)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, H * 0.5, W, H * 0.5);
    // Title
    if (title.trim()) {
      ctx.font = 'bold 64px sans-serif';
      ctx.fillStyle = 'white';
      ctx.textBaseline = 'bottom';
      ctx.shadowColor = 'rgba(0,0,0,0.6)';
      ctx.shadowBlur = 8;
      const lines = title.split('\n');
      lines.forEach((line, i) => {
        ctx.fillText(line, 40, H - 40 - (lines.length - 1 - i) * 72);
      });
    }
    setOut(await canvasToBlob(c, 'image/jpeg', 0.9));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => { setFile(fs[0]); setOut(null); }} label="Drop an image for the thumbnail" />}
      {file && (
        <>
          <label className="block">
            <span className="text-sm font-medium">Title text (Enter for new line)</span>
            <textarea value={title} onChange={e => setTitle(e.target.value)} rows={2}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
          <div className="flex gap-2">
            <button onClick={make} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate 1280×720</button>
            <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          {out && (
            <>
              <img src={URL.createObjectURL(out)} alt="thumbnail preview" className="w-full rounded-lg" />
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
                <span className="text-sm">1280×720 JPEG — {formatBytes(out.size)}</span>
                <button onClick={() => downloadBlob(out, 'youtube-thumbnail.jpg')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
