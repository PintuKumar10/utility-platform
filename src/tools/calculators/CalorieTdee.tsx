import { useState } from 'react';

export default function CalorieTdee() {
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState(30);
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [activity, setActivity] = useState(1.375);

  // Mifflin-St Jeor equation
  const bmr = sex === 'male'
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;
  const tdee = bmr * activity;

  const activities = [
    { value: 1.2, label: 'Sedentary (little or no exercise)' },
    { value: 1.375, label: 'Light (1-3 days/week)' },
    { value: 1.55, label: 'Moderate (3-5 days/week)' },
    { value: 1.725, label: 'Active (6-7 days/week)' },
    { value: 1.9, label: 'Very active (physical job)' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['male', 'female'] as const).map(s => (
          <button key={s} onClick={() => setSex(s)}
            className={`px-3 py-1.5 rounded-lg text-sm capitalize ${sex === s ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Age</span>
          <input type="number" value={age} onChange={e => setAge(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Weight (kg)</span>
          <input type="number" value={weight} onChange={e => setWeight(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Height (cm)</span>
          <input type="number" value={height} onChange={e => setHeight(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">Activity level</span>
        <select value={activity} onChange={e => setActivity(+e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          {activities.map(a => <option key={a.value} value={a.value}>{a.label}</option>)}
        </select>
      </label>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="text-xs uppercase text-slate-500">BMR (at rest)</div>
          <div className="text-2xl font-bold mt-1">{Math.round(bmr)} cal/day</div>
        </div>
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">TDEE (daily needs)</div>
          <div className="text-2xl font-bold mt-1">{Math.round(tdee)} cal/day</div>
        </div>
      </div>
      <div className="text-xs text-slate-500">
        Uses the Mifflin-St Jeor equation. Estimates only — consult a professional for personalized guidance.
      </div>
    </div>
  );
}
