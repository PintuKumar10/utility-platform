import { useState } from 'react';
import { parseLocalDate } from '../../utils/date';

export default function WorkingDays() {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [includeWeekends, setIncludeWeekends] = useState(false);
  const [result, setResult] = useState<{ total: number; working: number; weekends: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const calc = () => {
    if (!start || !end) return;
    try {
      const a = parseLocalDate(start), b = parseLocalDate(end);
      if (!a || !b) throw new Error('Invalid dates');
      const [s, e] = a < b ? [a, b] : [b, a];
      let total = 0, weekends = 0;
      const d = new Date(s);
      while (d <= e) {
        total++;
        const day = d.getDay();
        if (day === 0 || day === 6) weekends++;
        d.setDate(d.getDate() + 1);
      }
      setResult({ total, working: total - weekends, weekends });
      setErr(null);
    } catch (err) { setErr((err as Error).message); setResult(null); }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Start</span>
          <input type="date" value={start} onChange={e => setStart(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">End</span>
          <input type="date" value={end} onChange={e => setEnd(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={includeWeekends} onChange={e => setIncludeWeekends(e.target.checked)} />
        Include weekends in count
      </label>
      <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate</button>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && (
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">Total days</div>
            <div className="text-2xl font-bold mt-1">{result.total}</div>
          </div>
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            <div className="text-xs uppercase text-slate-500">Working days</div>
            <div className="text-2xl font-bold mt-1">{includeWeekends ? result.total : result.working}</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">Weekend days</div>
            <div className="text-2xl font-bold mt-1">{result.weekends}</div>
          </div>
        </div>
      )}
    </div>
  );
}
