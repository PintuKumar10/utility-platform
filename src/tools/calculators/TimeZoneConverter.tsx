import { useState } from 'react';

const ZONES = [
  'UTC', 'America/New_York', 'America/Chicago', 'America/Los_Angeles',
  'Europe/London', 'Europe/Paris', 'Europe/Berlin', 'Asia/Dubai',
  'Asia/Kolkata', 'Asia/Singapore', 'Asia/Tokyo', 'Australia/Sydney',
];

function getOffsetMs(date: Date, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat('en-US', {
    timeZone, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const p: Record<string, string> = {};
  dtf.formatToParts(date).forEach(x => { p[x.type] = x.value; });
  const asUTC = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return asUTC - date.getTime();
}

function convert(localWallClock: Date, sourceZone: string, targetZone: string): Date {
  // localWallClock's Y/M/D/H/M represent wall clock time in sourceZone
  const wallUTC = Date.UTC(
    localWallClock.getFullYear(), localWallClock.getMonth(), localWallClock.getDate(),
    localWallClock.getHours(), localWallClock.getMinutes()
  );
  let ts = wallUTC;
  for (let i = 0; i < 2; i++) {
    const off = getOffsetMs(new Date(ts), sourceZone);
    ts = wallUTC - off;
  }
  return new Date(ts);
}

export default function TimeZoneConverter() {
  const [source, setSource] = useState('Asia/Kolkata');
  const [target, setTarget] = useState('America/New_York');
  const [dt, setDt] = useState('');

  let result: string | null = null;
  try {
    if (dt) {
      const d = new Date(dt);
      if (!isNaN(d.getTime())) {
        const utc = convert(d, source, target);
        result = utc.toLocaleString('en-US', {
          timeZone: target, dateStyle: 'medium', timeStyle: 'short',
        });
      }
    }
  } catch { result = null; }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Source timezone</span>
          <select value={source} onChange={e => setSource(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Target timezone</span>
          <select value={target} onChange={e => setTarget(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {ZONES.map(z => <option key={z}>{z}</option>)}
          </select>
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium">Date &amp; time in source zone</span>
        <input type="datetime-local" value={dt} onChange={e => setDt(e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {result && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500">Same moment in {target}</div>
          <div className="text-xl font-bold mt-1">{result}</div>
        </div>
      )}
    </div>
  );
}
