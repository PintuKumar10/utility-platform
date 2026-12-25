import { useState } from 'react';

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
      else if (c === '\r') { /* skip */ }
      else cur += c;
    }
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(c => c !== ''));
}

export default function CsvViewer() {
  const [text, setText] = useState('');
  const [rows, setRows] = useState<string[][]>([]);
  const [err, setErr] = useState<string | null>(null);

  const parse = () => {
    try {
      const parsed = parseCsv(text);
      if (parsed.length === 0) throw new Error('No data');
      setRows(parsed);
      setErr(null);
    } catch (e) { setErr((e as Error).message); setRows([]); }
  };

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)}
        placeholder={'name,age,city\nAlice,30,NYC\nBob,25,LA'}
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={parse} className="px-4 py-2 bg-blue-600 text-white rounded-lg">View table</button>
        <button onClick={() => { setText(''); setRows([]); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {rows.length > 0 && (
        <div className="overflow-auto max-h-96 rounded-lg border border-slate-200 dark:border-slate-700">
          <table className="w-full text-sm">
            <thead className="bg-slate-100 dark:bg-slate-800 sticky top-0">
              <tr>{rows[0].map((h, i) => <th key={i} className="px-3 py-2 text-left font-semibold border-b border-slate-200 dark:border-slate-700">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.slice(1).map((row, i) => (
                <tr key={i} className="border-b border-slate-200 dark:border-slate-800">
                  {row.map((c, j) => <td key={j} className="px-3 py-2">{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {rows.length > 0 && <div className="text-xs text-slate-500">{rows.length - 1} rows × {rows[0].length} columns</div>}
    </div>
  );
}
