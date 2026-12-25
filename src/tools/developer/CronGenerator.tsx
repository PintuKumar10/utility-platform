import { useState } from 'react';

export default function CronGenerator() {
  const [minute, setMinute] = useState('0');
  const [hour, setHour] = useState('9');
  const [dom, setDom] = useState('*');
  const [month, setMonth] = useState('*');
  const [dow, setDow] = useState('*');

  const expr = `${minute} ${hour} ${dom} ${month} ${dow}`;
  const presets: { label: string; value: string }[] = [
    { label: 'Every minute', value: '* * * * *' },
    { label: 'Every hour', value: '0 * * * *' },
    { label: 'Daily at 9am', value: '0 9 * * *' },
    { label: 'Daily at midnight', value: '0 0 * * *' },
    { label: 'Weekly (Sun 9am)', value: '0 9 * * 0' },
    { label: 'Monthly (1st at 9am)', value: '0 9 1 * *' },
    { label: 'Yearly (Jan 1)', value: '0 0 1 1 *' },
  ];

  const apply = (v: string) => {
    const [m, h, d, mo, w] = v.split(' ');
    setMinute(m); setHour(h); setDom(d); setMonth(mo); setDow(w);
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-5 gap-2">
        {[
          { label: 'Minute', value: minute, set: setMinute },
          { label: 'Hour', value: hour, set: setHour },
          { label: 'Day/Month', value: dom, set: setDom },
          { label: 'Month', value: month, set: setMonth },
          { label: 'Day/Week', value: dow, set: setDow },
        ].map(f => (
          <label key={f.label} className="block">
            <span className="text-xs font-medium">{f.label}</span>
            <input value={f.value} onChange={e => f.set(e.target.value)}
              className="mt-1 w-full px-2 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        {presets.map(p => (
          <button key={p.label} onClick={() => apply(p.value)}
            className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-xs">{p.label}</button>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
        <div className="text-xs uppercase text-slate-500 mb-1">Cron expression</div>
        <code className="text-lg font-mono">{expr}</code>
      </div>
    </div>
  );
}
