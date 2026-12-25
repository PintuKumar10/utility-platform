import { useState } from 'react';

function parseLocalDate(s: string): Date | null {
  const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  return isNaN(d.getTime()) ? null : d;
}

export default function PregnancyDueDate() {
  const [lmp, setLmp] = useState('');
  const [cycleLength, setCycleLength] = useState(28);
  const [result, setResult] = useState<{ due: Date; weeks: number; days: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const calc = () => {
    if (!lmp) return;
    const lmpDate = parseLocalDate(lmp);
    if (!lmpDate) { setErr('Invalid date'); setResult(null); return; }
    // Naegele's rule: LMP + 280 days, adjusted for cycle length
    const adjustment = cycleLength - 28;
    const due = new Date(lmpDate.getTime());
    due.setDate(due.getDate() + 280 + adjustment);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - lmpDate.getTime()) / 86400000);
    setResult({ due, weeks: Math.floor(diffDays / 7), days: diffDays % 7 });
    setErr(null);
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">First day of last period</span>
          <input type="date" value={lmp} onChange={e => setLmp(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Average cycle length</span>
          <input type="number" value={cycleLength} min={20} max={45} onChange={e => setCycleLength(+e.target.value || 28)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate</button>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && (
        <>
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            <div className="text-xs uppercase text-slate-500">Estimated due date</div>
            <div className="text-2xl font-bold mt-1">{result.due.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
          </div>
          <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
            <div className="text-xs uppercase text-slate-500">Currently at</div>
            <div className="text-xl font-bold mt-1">{result.weeks} weeks, {result.days} days</div>
          </div>
        </>
      )}
      <div className="text-xs text-slate-500">
        Uses Naegele's rule (LMP + 280 days, adjusted for cycle length). This is an estimate — consult your doctor for accurate dating.
      </div>
    </div>
  );
}
