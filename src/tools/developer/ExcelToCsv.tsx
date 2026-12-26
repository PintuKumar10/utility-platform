import { useState } from 'react';
import { runXlsxWorker } from '../../utils/runXlsxWorker';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function ExcelToCsv() {
  const [csv, setCsv] = useState('');
  const [name, setName] = useState('');
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const convert = async (files: File[]) => {
    const f = files[0];
    setErr(null); setBusy(true);
    try {
      const buf = await f.arrayBuffer();
      const res = await runXlsxWorker({ type: 'read-csv', data: buf });
      if ('csv' in res) {
        setCsv(res.csv);
        setName(f.name.replace(/\.(xlsx|xls)$/i, '.csv'));
      }
    } catch (e) { setErr((e as Error).message); setCsv(''); }
    finally { setBusy(false); }
  };

  return (
    <div className="space-y-4">
      {!csv && <FileDropzone accept=".xlsx,.xls" onFiles={convert} label={busy ? 'Converting…' : 'Drop an Excel file'} />}
      {busy && <p className="text-sm text-slate-500">Converting in background…</p>}
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {csv && (
        <>
          <textarea readOnly value={csv}
            className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
          <div className="flex gap-2">
            <button onClick={() => downloadBlob(new Blob([csv], { type: 'text/csv' }), name)}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download CSV</button>
            <button onClick={() => { setCsv(''); setName(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
    </div>
  );
}
