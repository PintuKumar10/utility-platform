import { useState } from 'react';
import { loadXLSX } from '../../utils/heavy';
import FileDropzone from '../../components/FileDropzone';
import { downloadBlob } from '../../utils/file';

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cur = '', inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') inQ = false;
      else cur += c;
    } else {
      if (c === '"') inQ = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (c !== '\r') cur += c;
    }
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(c => c !== ''));
}

export default function CsvToExcel() {
  const [csv, setCsv] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = async () => {
    try {
      const XLSX: any = await loadXLSX();
      const data = parseCsv(csv);
      if (data.length === 0) throw new Error('No data');
      const ws = XLSX.utils.aoa_to_sheet(data);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
      const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
      downloadBlob(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'spreadsheet.xlsx');
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <textarea value={csv} onChange={e => setCsv(e.target.value)} placeholder={'name,age\nAlice,30\nBob,25'}
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Download Excel</button>
        <button onClick={() => setCsv('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
    </div>
  );
}
