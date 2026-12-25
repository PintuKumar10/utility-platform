import { useState, useEffect } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function ImageCropper() {
  const [file, setFile] = useState<File | null>(null);
  const [imgUrl, setImgUrl] = useState('');
  const [info, setInfo] = useState({ w: 0, h: 0 });
  const [crop, setCrop] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const [out, setOut] = useState<Blob | null>(null);

  useEffect(() => () => { if (imgUrl) URL.revokeObjectURL(imgUrl); }, [imgUrl]);

  const onFile = async (fs: File[]) => {
    const f = fs[0];
    const img = await loadImage(f);
    if (imgUrl) URL.revokeObjectURL(imgUrl);
    setFile(f); setImgUrl(URL.createObjectURL(f));
    setInfo({ w: img.width, h: img.height });
    setCrop({ x: 0, y: 0, w: img.width, h: img.height });
    setOut(null);
  };

  const apply = async () => {
    if (!file) return;
    const img = await loadImage(file);
    const c = document.createElement('canvas');
    c.width = crop.w; c.height = crop.h;
    c.getContext('2d')!.drawImage(img, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h);
    setOut(await canvasToBlob(c, 'image/png'));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={onFile} label="Drop an image to crop" />}
      {file && imgUrl && (
        <>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="text-xs uppercase text-slate-500 mb-1">Preview (red = crop area)</div>
              <div className="relative inline-block max-w-full rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700">
                <img src={imgUrl} alt="crop preview" className="max-w-full h-auto block" />
                <div className="absolute border-2 border-red-500 bg-red-500/10 pointer-events-none"
                  style={{
                    left: `${(crop.x / info.w) * 100}%`,
                    top: `${(crop.y / info.h) * 100}%`,
                    width: `${(crop.w / info.w) * 100}%`,
                    height: `${(crop.h / info.h) * 100}%`,
                  }} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-slate-600 dark:text-slate-400">Original: {info.w} × {info.h}</div>
              <div className="grid grid-cols-2 gap-2">
                {(['x', 'y', 'w', 'h'] as const).map(k => (
                  <label key={k} className="block">
                    <span className="text-xs font-medium uppercase">{k === 'w' ? 'width' : k === 'h' ? 'height' : k}</span>
                    <input type="number" min={k === 'w' || k === 'h' ? 1 : 0}
                      value={crop[k]}
                      onChange={e => setCrop(c => ({ ...c, [k]: Math.max(0, +e.target.value || 0) }))}
                      className="mt-1 w-full px-2 py-1.5 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  </label>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={apply} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Crop</button>
                <button onClick={() => { setFile(null); setImgUrl(''); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
              </div>
              {out && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
                  <span className="text-sm">{crop.w}×{crop.h}</span>
                  <button onClick={() => downloadBlob(out, `cropped-${file.name}`)} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
