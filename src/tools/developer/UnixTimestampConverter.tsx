import { useState } from 'react';

export default function UnixTimestampConverter() {
  const [ts, setTs] = useState('');
  const [dateStr, setDateStr] = useState('');
  const [result, setResult] = useState<{ label: string; value: string }[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const fromTs = () => {
    try {
      const n = Number(ts);
      if (isNaN(n)) throw new Error('Not a valid number');
      const ms = n < 1e12 ? n * 1000 : n;
      const d = new Date(ms);
      if (isNaN(d.getTime())) throw new Error('Invalid date');
      setResult([
        { label: 'ISO 8601', value: d.toISOString() },
        { label: 'UTC', value: d.toUTCString() },
        { label: 'Local', value: d.toLocaleString() },
      ]);
      setErr(null);
    } catch (e) { setErr((e as Error).message); setResult([]); }
  };

  const fromDate = () => {
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) throw new Error('Invalid date');
      setResult([
        { label: 'Unix seconds', value: String(Math.floor(d.getTime() / 1000)) },
        { label: 'Unix milliseconds', value: String(d.getTime()) },
      ]);
      setErr(null);
    } catch (e) { setErr((e as Error).message); setResult([]); }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-end">
        <label className="block flex-1">
          <span className="text-sm font-medium">Unix timestamp (auto-detects s / ms)</span>
          <input value={ts} onChange={e => setTs(e.target.value)} placeholder="1700000000"
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={fromTs} className="px-4 py-2 bg-blue-600 text-white rounded-lg">→ Date</button>
      </div>
      <div className="flex gap-2 items-end">
        <label className="block flex-1">
          <span className="text-sm font-medium">Date / time</span>
          <input type="datetime-local" value={dateStr} onChange={e => setDateStr(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={fromDate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">→ Timestamp</button>
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result.length > 0 && (
        <table className="w-full text-sm border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
          <tbody>
            {result.map(r => (
              <tr key={r.label} className="border-b border-slate-200 dark:border-slate-700 last:border-0">
                <td className="py-2 px-3 font-medium w-1/3">{r.label}</td>
                <td className="py-2 px-3 font-mono break-all">{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
