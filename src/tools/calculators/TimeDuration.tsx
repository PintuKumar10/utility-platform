import { useState } from 'react';

export default function TimeDuration() {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  let result: string | null = null;
  if (start && end) {
    try {
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      let mins = (eh * 60 + em) - (sh * 60 + sm);
      if (mins < 0) mins += 24 * 60;
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      result = `${h} hour${h !== 1 ? 's' : ''} ${m} minute${m !== 1 ? 's' : ''} (${mins} min total)`;
    } catch { result = null; }
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Start time</span>
          <input type="time" value={start} onChange={e => setStart(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">End time</span>
          <input type="time" value={end} onChange={e => setEnd(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      {result && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Duration</div>
          <div className="text-xl font-bold mt-1">{result}</div>
          <div className="text-xs text-slate-500 mt-1">Wraps past midnight if end time is earlier</div>
        </div>
      )}
      <button onClick={() => { setStart(''); setEnd(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
