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
  return rows;
}
function toCsv(rows: string[][]) {
  return rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n');
}

export default function CsvCleaner() {
  const [input, setInput] = useState('');
  const [trim, setTrim] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [dedupe, setDedupe] = useState(true);
  const [out, setOut] = useState('');

  const clean = () => {
    let rows = parseCsv(input);
    if (trim) rows = rows.map(r => r.map(c => c.trim()));
    if (removeEmpty) rows = rows.filter(r => r.some(c => c !== ''));
    if (dedupe) {
      const seen = new Set<string>();
      rows = rows.filter((r, i) => {
        if (i === 0) return true; // keep header
        const key = JSON.stringify(r);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }
    setOut(toCsv(rows));
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'name, age\nAlice, 30\nAlice, 30\n\nBob, 25'}
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={trim} onChange={e => setTrim(e.target.checked)} /> Trim whitespace</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={removeEmpty} onChange={e => setRemoveEmpty(e.target.checked)} /> Remove empty rows</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={dedupe} onChange={e => setDedupe(e.target.checked)} /> Remove duplicates</label>
      </div>
      <div className="flex gap-2">
        <button onClick={clean} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Clean</button>
        {out && <button onClick={() => downloadBlob(new Blob([out], { type: 'text/csv' }), 'cleaned.csv')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Download</button>}
        <button onClick={() => { setInput(''); setOut(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {out && (
        <textarea readOnly value={out}
          className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
