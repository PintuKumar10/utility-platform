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
      else if (c !== '\r') cur += c;
    }
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(c => c !== ''));
}

function esc(v: string): string {
  return "'" + v.replace(/'/g, "''") + "'";
}

export default function CsvToSql() {
  const [input, setInput] = useState('');
  const [table, setTable] = useState('my_table');
  const [output, setOutput] = useState('');
  const [err, setErr] = useState<string | null>(null);

  const convert = () => {
    try {
      const rows = parseCsv(input);
      if (rows.length < 2) throw new Error('Need header + at least one data row');
      const headers = rows[0];
      const cols = headers.map(h => `"${h.replace(/"/g, '""')}"`).join(', ');
      const lines = rows.slice(1).map(row => {
        const vals = headers.map((_, i) => esc(row[i] ?? '')).join(', ');
        return `INSERT INTO ${table} (${cols}) VALUES (${vals});`;
      });
      setOutput(lines.join('\n'));
      setErr(null);
    } catch (e) { setErr((e as Error).message); setOutput(''); }
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder={'name,age\nAlice,30\nBob,25'}
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <label className="block">
        <span className="text-sm font-medium">Table name</span>
        <input value={table} onChange={e => setTable(e.target.value)}
          className="mt-1 w-64 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate SQL</button>
        <button onClick={() => { setInput(''); setOutput(''); setErr(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {output && (
        <textarea readOnly value={output}
          className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
