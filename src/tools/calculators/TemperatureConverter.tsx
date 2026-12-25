import { useState } from 'react';

export default function TemperatureConverter() {
  const [celsius, setCelsius] = useState(0);
  const f = celsius * 9 / 5 + 32;
  const k = celsius + 273.15;

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Celsius</span>
        <input type="number" value={celsius} onChange={e => setCelsius(+e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase text-slate-500">Fahrenheit</div>
          <div className="text-2xl font-bold mt-1">{f.toFixed(2)} °F</div>
        </div>
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase text-slate-500">Kelvin</div>
          <div className="text-2xl font-bold mt-1">{k.toFixed(2)} K</div>
        </div>
      </div>
      <button onClick={() => setCelsius(0)} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
