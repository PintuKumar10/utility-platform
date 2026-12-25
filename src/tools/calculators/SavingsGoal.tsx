import { useState } from 'react';

export default function SavingsGoal() {
  const [goal, setGoal] = useState(1000000);
  const [initial, setInitial] = useState(50000);
  const [monthly, setMonthly] = useState(15000);
  const [ratePct, setRatePct] = useState(8);
  const [mode, setMode] = useState<'time' | 'monthly'>('time');

  const r = ratePct / 100 / 12;
  let monthsToGoal = 0, monthlyNeeded = 0;

  if (mode === 'time') {
    // Solve: goal = initial*(1+r)^n + monthly*((1+r)^n - 1)/r
    if (r === 0) {
      monthsToGoal = Math.ceil((goal - initial) / monthly);
    } else {
      const numerator = goal * r + monthly;
      const denominator = initial * r + monthly;
      if (denominator <= 0) monthsToGoal = Infinity;
      else monthsToGoal = Math.ceil(Math.log(numerator / denominator) / Math.log(1 + r));
    }
  } else {
    // Assume 5-year horizon
    const n = 60;
    if (r === 0) monthlyNeeded = (goal - initial) / n;
    else monthlyNeeded = (goal - initial * Math.pow(1 + r, n)) * r / (Math.pow(1 + r, n) - 1);
  }

  const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['time', 'monthly'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m === 'time' ? 'How long to reach goal?' : 'How much monthly (over 5 yrs)?'}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Goal amount (₹)</span>
          <input type="number" value={goal} onChange={e => setGoal(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Current savings (₹)</span>
          <input type="number" value={initial} onChange={e => setInitial(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {mode === 'time' && (
          <label className="block">
            <span className="text-sm font-medium">Monthly savings (₹)</span>
            <input type="number" value={monthly} onChange={e => setMonthly(+e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
        )}
        <label className="block">
          <span className="text-sm font-medium">Expected return (% p.a.)</span>
          <input type="number" step="0.1" value={ratePct} onChange={e => setRatePct(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      {mode === 'time' ? (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Time to reach goal</div>
          {Number.isFinite(monthsToGoal) && monthsToGoal > 0 ? (
            <div className="text-2xl font-bold mt-1">
              {Math.floor(monthsToGoal / 12)} yr {monthsToGoal % 12} mo ({monthsToGoal} months)
            </div>
          ) : <div className="text-2xl font-bold mt-1">Never (at current rate)</div>}
        </div>
      ) : (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Monthly amount needed</div>
          <div className="text-2xl font-bold mt-1">₹ {fmt(Math.max(0, monthlyNeeded))}</div>
          <div className="text-xs text-slate-500 mt-1">Over 5 years</div>
        </div>
      )}
    </div>
  );
}
