import { useState } from 'react';
import { loadXLSX } from '../../utils/heavy';
import { downloadBlob } from '../../utils/file';

export default function JsonToExcel() {
  const [input, setInput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = async () => {
    try {
      const XLSX: any = await loadXLSX();
      const parsed = JSON.parse(input);
      if (!Array.isArray(parsed) || parsed.length === 0) throw new Error('Expected a non-empty array of objects');
      const ws = XLSX.utils.json_to_sheet(parsed);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
      const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
      downloadBlob(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'data.xlsx');
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder='[{"name":"Alice","age":30},{"name":"Bob","age":25}]'
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Download Excel</button>
        <button onClick={() => { setInput(''); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
    </div>
  );
}
