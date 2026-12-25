import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';
import { loadImage } from '../../utils/image';
import { formatBytes } from '../../utils/file';

export default function ImageMetadataViewer() {
  const [info, setInfo] = useState<{ label: string; value: string }[] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const view = async (files: File[]) => {
    setErr(null); setInfo(null);
    const f = files[0];
    try {
      const img = await loadImage(f);
      setInfo([
        { label: 'File name', value: f.name },
        { label: 'File size', value: formatBytes(f.size) },
        { label: 'MIME type', value: f.type || '(unknown)' },
        { label: 'Dimensions', value: `${img.width} × ${img.height}` },
        { label: 'Aspect ratio', value: (img.width / img.height).toFixed(3) },
        { label: 'Last modified', value: new Date(f.lastModified).toLocaleString() },
        { label: 'Est. megapixels', value: ((img.width * img.height) / 1e6).toFixed(2) + ' MP' },
      ]);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="image/*" onFiles={view} label="Drop an image to inspect" />
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {info && (
        <table className="w-full text-sm">
          <tbody>
            {info.map(r => (
              <tr key={r.label} className="border-b border-slate-200 dark:border-slate-700">
                <td className="py-2 font-medium w-1/3">{r.label}</td>
                <td className="py-2 text-slate-600 dark:text-slate-400 break-all">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
