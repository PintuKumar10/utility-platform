import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage, canvasToBlob } from '../../utils/image';
import { downloadBlob, formatBytes } from '../../utils/file';

const SIZES = [16, 32, 48, 64, 128, 256];

async function createIco(images: { size: number; data: Uint8Array }[]): Promise<Blob> {
  const dirSize = 6 + 16 * images.length;
  const totalSize = dirSize + images.reduce((s, i) => s + i.data.length, 0);
  const buf = new Uint8Array(totalSize);
  const view = new DataView(buf.buffer);
  let offset = 0;

  view.setUint16(offset, 0, true); offset += 2; // reserved
  view.setUint16(offset, 1, true); offset += 2; // type 1 = ICO
  view.setUint16(offset, images.length, true); offset += 2;

  let dataOffset = dirSize;
  for (const img of images) {
    view.setUint8(offset, img.size >= 256 ? 0 : img.size); offset += 1;
    view.setUint8(offset, img.size >= 256 ? 0 : img.size); offset += 1;
    view.setUint8(offset, 0); offset += 1;
    view.setUint8(offset, 0); offset += 1;
    view.setUint16(offset, 1, true); offset += 2;
    view.setUint16(offset, 32, true); offset += 2;
    view.setUint32(offset, img.data.length, true); offset += 4;
    view.setUint32(offset, dataOffset, true); offset += 4;
    dataOffset += img.data.length;
  }
  for (const img of images) {
    buf.set(img.data, offset);
    offset += img.data.length;
  }
  return new Blob([buf], { type: 'image/x-icon' });
}

export default function FaviconToIco() {
  const [out, setOut] = useState<Blob | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const convert = async (files: File[]) => {
    setErr(null); setOut(null);
    try {
      const img = await loadImage(files[0]);
      const pngs: { size: number; data: Uint8Array }[] = [];
      for (const size of SIZES) {
        const c = document.createElement('canvas');
        c.width = size; c.height = size;
        c.getContext('2d')!.drawImage(img, 0, 0, size, size);
        const blob = await canvasToBlob(c, 'image/png');
        pngs.push({ size, data: new Uint8Array(await blob.arrayBuffer()) });
      }
      setOut(await createIco(pngs));
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      {!out && <FileDropzone accept="image/*" onFiles={convert} label="Drop an image to build a multi-size .ico" />}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {out && (
        <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg space-y-3">
          <div className="text-sm">ICO with 6 embedded sizes — {formatBytes(out.size)}</div>
          <div className="flex gap-2">
            <button onClick={() => downloadBlob(out, 'favicon.ico')} className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-sm">Download favicon.ico</button>
            <button onClick={() => setOut(null)} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm">Reset</button>
          </div>
        </div>
      )}
    </div>
  );
}
