import { useState } from 'react';
import { useDraft } from '../../hooks/useDraft';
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

function toCsv(rows: string[][]): string {
  return rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n');
}

export default function CsvEditor() {
  const [rows, setRows] = useState<string[][]>([]);
  const [input, setInput] = useState('');

  const load = () => {
    const parsed = parseCsv(input);
    if (parsed.length > 0) setRows(parsed);
  };

  const updateCell = (r: number, c: number, v: string) => {
    setRows(prev => prev.map((row, i) => i === r ? row.map((cell, j) => j === c ? v : cell) : row));
  };

  const addRow = () => {
    const cols = rows[0]?.length || 1;
    setRows([...rows, Array(cols).fill('')]);
  };
  const removeRow = (r: number) => setRows(rows.filter((_, i) => i !== r));
  const addCol = () => setRows(rows.map(r => [...r, '']));
  const removeCol = (c: number) => setRows(rows.map(r => r.filter((_, j) => j !== c)));

  const download = () => downloadBlob(new Blob([toCsv(rows)], { type: 'text/csv' }), 'edited.csv');

  if (rows.length === 0) {
    return (
      <div className="space-y-4">
        <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'name,age\nAlice,30'}
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <button onClick={load} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Load as table</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="overflow-auto max-h-[500px] rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="text-sm">
          <thead className="bg-slate-100 dark:bg-slate-800 sticky top-0">
            <tr>
              <th className="px-2 py-1 w-8"></th>
              {rows[0].map((_, c) => (
                <th key={c} className="px-2 py-1 min-w-[120px]">
                  <input value={rows[0][c]} onChange={e => updateCell(0, c, e.target.value)}
                    className="w-full px-1 py-0.5 bg-transparent font-semibold outline-none" />
                  <button onClick={() => removeCol(c)} className="text-xs text-red-600">×</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(1).map((row, r) => (
              <tr key={r} className="border-t border-slate-200 dark:border-slate-700">
                <td className="px-2 py-1 text-xs text-slate-500">{r + 2}</td>
                {row.map((cell, c) => (
                  <td key={c} className="px-1 py-0.5">
                    <input value={cell} onChange={e => updateCell(r + 1, c, e.target.value)}
                      className="w-full px-2 py-1 rounded bg-transparent border border-transparent focus:border-blue-500 outline-none" />
                  </td>
                ))}
                <td><button onClick={() => removeRow(r + 1)} className="px-1 text-xs text-red-600">×</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={addRow} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm">+ Row</button>
        <button onClick={addCol} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm">+ Column</button>
        <button onClick={download} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download CSV</button>
        <button onClick={() => { setRows([]); setInput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
    </div>
  );
}
