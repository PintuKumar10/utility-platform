import { useState } from 'react';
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
function toCsv(rows: string[][]) {
  return rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n');
}

export default function CsvMerger() {
  const [files, setFiles] = useState<File[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const merge = async () => {
    if (files.length < 2) { setErr('Add at least 2 CSV files'); return; }
    try {
      const all: string[][][] = [];
      for (const f of files) all.push(parseCsv(await f.text()));
      const header = all[0][0];
      const merged: string[][] = [header];
      for (const data of all) {
        if (JSON.stringify(data[0]) !== JSON.stringify(header)) {
          throw new Error(`Headers differ in one of the files. Expected: ${header.join(',')}`);
        }
        merged.push(...data.slice(1));
      }
      downloadBlob(new Blob([toCsv(merged)], { type: 'text/csv' }), 'merged.csv');
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept=".csv,text/csv" multiple onFiles={fs => setFiles(prev => [...prev, ...fs])} label="Drop CSV files to merge" />
      {files.length > 0 && (
        <>
          <ul className="space-y-1">
            {files.map((f, i) => (
              <li key={i} className="flex justify-between p-2 border border-slate-200 dark:border-slate-700 rounded-lg text-sm">
                <span>{i + 1}. {f.name}</span>
                <button onClick={() => setFiles(files.filter((_, x) => x !== i))} className="text-red-600 text-xs">Remove</button>
              </li>
            ))}
          </ul>
          <div className="flex gap-2">
            <button onClick={merge} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Merge</button>
            <button onClick={() => { setFiles([]); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
        </>
      )}
      {err && <p className="text-red-600 text-sm">{err}</p>}
    </div>
  );
}
