import { useEffect, useState } from 'react';

export default function CountdownTimer() {
  const [target, setTarget] = useState('');
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  let diff = 0, finished = false;
  if (target) {
    const t = new Date(target).getTime();
    diff = t - now;
    finished = diff <= 0;
  }
  const abs = Math.abs(diff);
  const days = Math.floor(abs / 86400000);
  const hours = Math.floor((abs % 86400000) / 3600000);
  const mins = Math.floor((abs % 3600000) / 60000);
  const secs = Math.floor((abs % 60000) / 1000);

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Target date &amp; time</span>
        <input type="datetime-local" value={target} onChange={e => setTarget(e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {target && (
        <>
          <div className="text-center text-sm text-slate-500">{finished ? 'Time elapsed since target' : 'Time remaining'}</div>
          <div className="grid grid-cols-4 gap-3">
            {[
              { label: 'Days', value: days },
              { label: 'Hours', value: hours },
              { label: 'Minutes', value: mins },
              { label: 'Seconds', value: secs },
            ].map(d => (
              <div key={d.label} className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-center">
                <div className="text-3xl font-mono font-bold tabular-nums">{String(d.value).padStart(2, '0')}</div>
                <div className="text-xs uppercase text-slate-500 mt-1">{d.label}</div>
              </div>
            ))}
          </div>
          <button onClick={() => setTarget('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
        </>
      )}
    </div>
  );
}
