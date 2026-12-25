import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob } from '../../utils/file';

export default function InstagramPostResizer() {
  const [file, setFile] = useState<File | null>(null);
  const [out, setOut] = useState<Blob | null>(null);

  const resize = async (f: File) => {
    setFile(f); setOut(null);
    const img = await loadImage(f);
    const S = 1080;
    const c = document.createElement('canvas');
    c.width = S; c.height = S;
    const ctx = c.getContext('2d')!;
    const scale = Math.max(S / img.width, S / img.height);
    const dw = img.width * scale, dh = img.height * scale;
    ctx.drawImage(img, (S - dw) / 2, (S - dh) / 2, dw, dh);
    setOut(await canvasToBlob(c, 'image/jpeg', 0.9));
  };

  return (
    <div className="space-y-4">
      {!file && <FileDropzone accept="image/*" onFiles={fs => resize(fs[0])} label="Drop an image to make a 1080×1080 Instagram post" />}
      {file && out && (
        <>
          <img src={URL.createObjectURL(out)} alt="instagram post preview" className="max-w-xs rounded-lg" />
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg flex justify-between items-center">
            <span className="text-sm">1080×1080 JPEG ready</span>
            <button onClick={() => downloadBlob(out, 'instagram-post.jpg')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download</button>
          </div>
          <button onClick={() => { setFile(null); setOut(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
        </>
      )}
    </div>
  );
}
