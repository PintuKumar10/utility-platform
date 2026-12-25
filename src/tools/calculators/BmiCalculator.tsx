import { useState } from 'react';

export default function BmiCalculator() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);

  const bmi = unit === 'metric'
    ? weight / Math.pow(height / 100, 2)
    : (weight / Math.pow(height, 2)) * 703;

  const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese';
  const color = bmi < 18.5 ? 'text-amber-600' : bmi < 25 ? 'text-emerald-600' : bmi < 30 ? 'text-amber-600' : 'text-red-600';

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['metric', 'imperial'] as const).map(m => (
          <button key={m} onClick={() => { setUnit(m); setWeight(m === 'metric' ? 70 : 154); setHeight(m === 'metric' ? 175 : 69); }}
            className={`px-3 py-1.5 rounded-lg text-sm capitalize ${unit === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Weight ({unit === 'metric' ? 'kg' : 'lbs'})</span>
          <input type="number" value={weight} onChange={e => setWeight(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Height ({unit === 'metric' ? 'cm' : 'inches'})</span>
          <input type="number" value={height} onChange={e => setHeight(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-center">
        <div className="text-xs uppercase text-slate-500">Your BMI</div>
        <div className="text-4xl font-bold mt-1">{bmi.toFixed(1)}</div>
        <div className={`text-lg font-medium mt-1 ${color}`}>{category}</div>
      </div>
    </div>
  );
}
