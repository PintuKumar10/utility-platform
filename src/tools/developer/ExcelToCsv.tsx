import { useState } from 'react';
import { loadXLSX } from '../../utils/heavy';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

export default function ExcelToCsv() {
  const [csv, setCsv] = useState('');
  const [name, setName] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = async (files: File[]) => {
    const f = files[0];
    setErr(null);
    try {
      const XLSX: any = await loadXLSX();
      const buf = await f.arrayBuffer();
      const wb = XLSX.read(buf, { type: 'array' });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const csvOut = XLSX.utils.sheet_to_csv(sheet);
      setCsv(csvOut);
      setName(f.name.replace(/\.(xlsx|xls)$/i, '.csv'));
    } catch (e) { setErr((e as Error).message); setCsv(''); }
  };

  return (
    <div className="space-y-4">
      {!csv && <FileDropzone accept=".xlsx,.xls" onFiles={convert} label="Drop an Excel file" />}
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
