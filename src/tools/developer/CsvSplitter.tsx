import { useState } from 'react';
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

export default function CsvSplitter() {
  const [input, setInput] = useState('');
  const [chunks, setChunks] = useState<{ name: string; csv: string }[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const split = () => {
    try {
      const rows = parseCsv(input);
      if (rows.length < 2) throw new Error('Need a header plus at least one data row');
      const header = rows[0];
      const data = rows.slice(1);
      const chunkSize = Math.ceil(data.length / 2);
      const result = [
        { name: 'part1.csv', csv: toCsv([header, ...data.slice(0, chunkSize)]) },
        { name: 'part2.csv', csv: toCsv([header, ...data.slice(chunkSize)]) },
      ].filter(c => c.csv.split('\n').length > 1);
      setChunks(result);
      setErr(null);
    } catch (e) { setErr((e as Error).message); setChunks([]); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'name,age\nAlice,30\nBob,25\nCarol,35\nDave,40'}
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={split} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Split in half</button>
        <button onClick={() => { setInput(''); setChunks([]); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {chunks.length > 0 && (
        <div className="space-y-2">
          {chunks.map(c => (
            <div key={c.name} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">{c.name} ({c.csv.split('\n').length - 1} rows)</span>
                <button onClick={() => downloadBlob(new Blob([c.csv], { type: 'text/csv' }), c.name)}
                  className="px-3 py-1 bg-emerald-600 text-white rounded text-xs">Download</button>
              </div>
              <pre className="text-xs font-mono whitespace-pre-wrap">{c.csv}</pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
