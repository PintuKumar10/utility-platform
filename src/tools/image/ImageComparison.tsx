import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';

export default function ImageComparison() {
  const [a, setA] = useState<string | null>(null);
  const [b, setB] = useState<string | null>(null);

  const load = (f: File): Promise<string> =>
    new Promise(res => { const r = new FileReader(); r.onload = () => res(r.result as string); r.readAsDataURL(f); });

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <div className="text-sm font-medium mb-2">Image A</div>
          {!a && <FileDropzone accept="image/*" onFiles={async fs => setA(await load(fs[0]))} label="Drop image A" />}
          {a && <img src={a} alt="A" className="w-full rounded-lg border border-slate-200 dark:border-slate-700" />}
        </div>
        <div>
          <div className="text-sm font-medium mb-2">Image B</div>
          {!b && <FileDropzone accept="image/*" onFiles={async fs => setB(await load(fs[0]))} label="Drop image B" />}
          {b && <img src={b} alt="B" className="w-full rounded-lg border border-slate-200 dark:border-slate-700" />}
        </div>
      </div>
      {(a || b) && (
        <button onClick={() => { setA(null); setB(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      )}
    </div>
  );
}
