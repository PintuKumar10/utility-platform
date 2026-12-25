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

export default function CsvSorter() {
  const [input, setInput] = useState('');
  const [rows, setRows] = useState<string[][]>([]);
  const [col, setCol] = useState(0);
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');
  const [numeric, setNumeric] = useState(false);

  const parse = () => {
    const parsed = parseCsv(input);
    if (parsed.length > 0) setRows(parsed);
  };

  const sort = () => {
    if (rows.length < 2) return;
    const header = rows[0];
    const data = [...rows.slice(1)];
    data.sort((a, b) => {
      const av = a[col] || '', bv = b[col] || '';
      let cmp: number;
      if (numeric) cmp = (parseFloat(av) || 0) - (parseFloat(bv) || 0);
      else cmp = av.localeCompare(bv);
      return direction === 'asc' ? cmp : -cmp;
    });
    setRows([header, ...data]);
  };

  return (
    <div className="space-y-4">
      {rows.length === 0 ? (
        <>
          <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'name,age\nAlice,30\nBob,25\nCarol,35'}
            className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          <button onClick={parse} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Load table</button>
        </>
      ) : (
        <>
          <div className="flex flex-wrap gap-2 items-end">
            <label className="block">
              <span className="text-sm font-medium">Sort by column</span>
              <select value={col} onChange={e => setCol(+e.target.value)}
                className="mt-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
                {rows[0].map((h, i) => <option key={i} value={i}>{h || `(col ${i + 1})`}</option>)}
              </select>
            </label>
            <button onClick={() => setDirection(direction === 'asc' ? 'desc' : 'asc')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">
              {direction === 'asc' ? '↑ A→Z' : '↓ Z→A'}
            </button>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={numeric} onChange={e => setNumeric(e.target.checked)} /> Numeric
            </label>
            <button onClick={sort} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Sort</button>
            <button onClick={() => downloadBlob(new Blob([toCsv(rows)], { type: 'text/csv' }), 'sorted.csv')}
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download CSV</button>
            <button onClick={() => { setRows([]); setInput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
          </div>
          <div className="overflow-auto max-h-96 rounded-lg border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 sticky top-0">
                <tr>{rows[0].map((h, i) => <th key={i} className="px-3 py-2 text-left">{h}</th>)}</tr>
              </thead>
              <tbody>
                {rows.slice(1).map((row, i) => (
                  <tr key={i} className="border-t border-slate-200 dark:border-slate-700">
                    {row.map((c, j) => <td key={j} className="px-3 py-2">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
