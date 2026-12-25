import { useEffect, useState } from 'react';

const ZONES = [
  { label: 'New York', zone: 'America/New_York' },
  { label: 'London', zone: 'Europe/London' },
  { label: 'Paris', zone: 'Europe/Paris' },
  { label: 'Dubai', zone: 'Asia/Dubai' },
  { label: 'Mumbai', zone: 'Asia/Kolkata' },
  { label: 'Singapore', zone: 'Asia/Singapore' },
  { label: 'Tokyo', zone: 'Asia/Tokyo' },
  { label: 'Sydney', zone: 'Australia/Sydney' },
  { label: 'UTC', zone: 'UTC' },
];

export default function WorldClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {ZONES.map(z => {
        const time = now.toLocaleTimeString('en-US', { timeZone: z.zone, hour12: false });
        const date = now.toLocaleDateString('en-US', { timeZone: z.zone, month: 'short', day: 'numeric' });
        const offset = new Intl.DateTimeFormat('en-US', { timeZone: z.zone, timeZoneName: 'shortOffset' })
          .formatToParts(now).find(p => p.type === 'timeZoneName')?.value || '';
        return (
          <div key={z.zone} className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-sm font-medium">{z.label}</div>
            <div className="text-2xl font-mono font-bold tabular-nums mt-1">{time}</div>
            <div className="text-xs text-slate-500 mt-1">{date} · {offset}</div>
          </div>
        );
      })}
    </div>
  );
}
