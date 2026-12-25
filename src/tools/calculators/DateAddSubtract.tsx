import { useState } from 'react';

export default function DateAddSubtract() {
  const [base, setBase] = useState('');
  const [years, setYears] = useState(0);
  const [months, setMonths] = useState(0);
  const [weeks, setWeeks] = useState(0);
  const [days, setDays] = useState(0);
  const [sign, setSign] = useState<'+' | '-'>('+');

  let result: Date | null = null;
  if (base) {
    const m = base.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) {
      const d = new Date(+m[1], +m[2] - 1, +m[3]);
      if (!isNaN(d.getTime())) {
        const mul = sign === '+' ? 1 : -1;
        d.setFullYear(d.getFullYear() + mul * years);
        d.setMonth(d.getMonth() + mul * months);
        d.setDate(d.getDate() + mul * (weeks * 7 + days));
        result = d;
      }
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Base date</span>
          <input type="date" value={base} onChange={e => setBase(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <div>
          <span className="text-sm font-medium">Operation</span>
          <div className="mt-1 flex gap-2">
            {(['+', '-'] as const).map(s => (
              <button key={s} onClick={() => setSign(s)}
                className={`px-4 py-2 rounded-lg ${sign === s ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
                {s} Add / Subtract
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        <label className="block">
          <span className="text-sm font-medium">Years</span>
          <input type="number" value={years} onChange={e => setYears(+e.target.value || 0)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Months</span>
          <input type="number" value={months} onChange={e => setMonths(+e.target.value || 0)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Weeks</span>
          <input type="number" value={weeks} onChange={e => setWeeks(+e.target.value || 0)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Days</span>
          <input type="number" value={days} onChange={e => setDays(+e.target.value || 0)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      {result && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Result date</div>
          <div className="text-2xl font-bold mt-1">
            {result.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      )}
    </div>
  );
}
