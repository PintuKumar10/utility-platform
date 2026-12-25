import { useState } from 'react';

export default function DateDifference() {
  const [d1, setD1] = useState('');
  const [d2, setD2] = useState('');
  const [result, setResult] = useState<{ days: number; weeks: number; months: number; years: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const calc = () => {
    if (!d1 || !d2) return;
    try {
      const a = new Date(d1), b = new Date(d2);
      if (isNaN(a.getTime()) || isNaN(b.getTime())) throw new Error('Invalid dates');
      const days = Math.abs(Math.floor((b.getTime() - a.getTime()) / 86400000));
      setResult({
        days,
        weeks: Math.floor(days / 7),
        months: Math.round(days / 30.44),
        years: Math.round((days / 365.25) * 100) / 100,
      });
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Start date</span>
          <input type="date" value={d1} onChange={e => setD1(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">End date</span>
          <input type="date" value={d2} onChange={e => setD2(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate difference</button>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Days', value: result.days },
            { label: 'Weeks', value: result.weeks },
            { label: 'Months', value: result.months },
            { label: 'Years', value: result.years },
          ].map(r => (
            <div key={r.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="text-xs uppercase text-slate-500">{r.label}</div>
              <div className="text-xl font-bold mt-1">{r.value.toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
