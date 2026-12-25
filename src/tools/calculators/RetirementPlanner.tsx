import { useState } from 'react';

export default function RetirementPlanner() {
  const [age, setAge] = useState(30);
  const [retireAge, setRetireAge] = useState(60);
  const [lifeExp, setLifeExp] = useState(85);
  const [savings, setSavings] = useState(100000);
  const [monthly, setMonthly] = useState(15000);
  const [returnPct, setReturnPct] = useState(8);
  const [inflationPct, setInflationPct] = useState(5);
  const [monthlyExpense, setMonthlyExpense] = useState(50000);

  const yearsToRetire = Math.max(0, retireAge - age);
  const yearsInRetirement = Math.max(1, lifeExp - retireAge);
  const monthlyReturn = returnPct / 100 / 12;
  const monthlyInflation = inflationPct / 100 / 12;

  // Future value of current savings + monthly contributions
  let corpus = savings;
  for (let m = 0; m < yearsToRetire * 12; m++) {
    corpus = corpus * (1 + monthlyReturn) + monthly;
  }

  // Inflation-adjusted monthly expense at retirement
  let futureExpense = monthlyExpense;
  for (let m = 0; m < yearsToRetire * 12; m++) futureExpense *= (1 + monthlyInflation);

  // Corpus needed to sustain expenses for retirement duration
  // Using present value of annuity formula at retirement
  const realReturn = (1 + returnPct / 100) / (1 + inflationPct / 100) - 1;
  const monthlyRealReturn = realReturn / 12;
  const monthsInRetirement = yearsInRetirement * 12;
  const corpusNeeded = monthlyRealReturn > 0
    ? futureExpense * (1 - Math.pow(1 + monthlyRealReturn, -monthsInRetirement)) / monthlyRealReturn
    : futureExpense * monthsInRetirement;

  const gap = corpusNeeded - corpus;
  const fmt = (n: number) => Math.round(n).toLocaleString('en-IN');

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-4 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Current age</span>
          <input type="number" value={age} onChange={e => setAge(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Retirement age</span>
          <input type="number" value={retireAge} onChange={e => setRetireAge(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Life expectancy</span>
          <input type="number" value={lifeExp} onChange={e => setLifeExp(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Current savings (₹)</span>
          <input type="number" value={savings} onChange={e => setSavings(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-4 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Monthly savings (₹)</span>
          <input type="number" value={monthly} onChange={e => setMonthly(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Return (% p.a.)</span>
          <input type="number" step="0.1" value={returnPct} onChange={e => setReturnPct(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Inflation (% p.a.)</span>
          <input type="number" step="0.1" value={inflationPct} onChange={e => setInflationPct(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Monthly expense (₹, today)</span>
          <input type="number" value={monthlyExpense} onChange={e => setMonthlyExpense(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Projected corpus at retirement</div>
          <div className="text-2xl font-bold mt-1">₹ {fmt(corpus)}</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">Corpus needed for {yearsInRetirement} yrs</div>
          <div className="text-2xl font-bold mt-1">₹ {fmt(corpusNeeded)}</div>
        </div>
      </div>
      <div className={`p-4 rounded-lg ${gap <= 0 ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-amber-50 dark:bg-amber-950/30'}`}>
        <div className="text-xs uppercase text-slate-500">{gap <= 0 ? 'Surplus' : 'Shortfall'}</div>
        <div className={`text-2xl font-bold mt-1 ${gap <= 0 ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'}`}>
          ₹ {fmt(Math.abs(gap))}
        </div>
        <div className="text-xs mt-1">
          {gap <= 0 ? 'Your plan covers your retirement expenses.' : 'You need to save more or adjust your plan.'}
        </div>
      </div>
    </div>
  );
}
