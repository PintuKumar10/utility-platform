import { useState } from 'react';

export default function AgeCalculator() {
  const [dob, setDob] = useState('');
  const [result, setResult] = useState<{ y: number; m: number; d: number; totalDays: number } | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const calc = () => {
    if (!dob) return;
    try {
      const birth = new Date(dob);
      const now = new Date();
      if (isNaN(birth.getTime())) throw new Error('Invalid date');
      if (birth > now) throw new Error('Date is in the future');
      let y = now.getFullYear() - birth.getFullYear();
      let m = now.getMonth() - birth.getMonth();
      let d = now.getDate() - birth.getDate();
      if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (m < 0) { y--; m += 12; }
      const totalDays = Math.floor((now.getTime() - birth.getTime()) / 86400000);
      setResult({ y, m, d, totalDays });
      setErr(null);
    } catch (e) { setErr((e as Error).message); setResult(null); }
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Date of birth</span>
        <input type="date" value={dob} onChange={e => setDob(e.target.value)}
          className="mt-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <button onClick={calc} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Calculate age</button>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {result && (
        <>
          <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
            <div className="text-3xl font-bold">{result.y} years, {result.m} months, {result.d} days</div>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400">
            Total: {result.totalDays.toLocaleString()} days · {Math.floor(result.totalDays / 7).toLocaleString()} weeks
          </div>
        </>
      )}
    </div>
  );
}
