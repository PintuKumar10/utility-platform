import { useState } from 'react';

const GRADES: Record<string, number> = {
  'A+': 4.0, 'A': 4.0, 'A-': 3.7,
  'B+': 3.3, 'B': 3.0, 'B-': 2.7,
  'C+': 2.3, 'C': 2.0, 'C-': 1.7,
  'D+': 1.3, 'D': 1.0, 'F': 0.0,
};
type Row = { name: string; grade: string; credits: number };

export default function GpaCalculator() {
  const [rows, setRows] = useState<Row[]>([{ name: 'Course 1', grade: 'A', credits: 3 }]);

  const totalCredits = rows.reduce((s, r) => s + r.credits, 0);
  const totalPoints = rows.reduce((s, r) => s + r.credits * (GRADES[r.grade] ?? 0), 0);
  const gpa = totalCredits > 0 ? totalPoints / totalCredits : 0;

  const update = (i: number, field: keyof Row, value: any) => {
    setRows(rows.map((r, idx) => idx === i ? { ...r, [field]: value } : r));
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-12 gap-2 items-center">
            <input value={r.name} onChange={e => update(i, 'name', e.target.value)} placeholder="Course"
              className="col-span-6 px-2 py-1.5 text-sm rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <select value={r.grade} onChange={e => update(i, 'grade', e.target.value)}
              className="col-span-3 px-2 py-1.5 text-sm rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
              {Object.keys(GRADES).map(g => <option key={g}>{g}</option>)}
            </select>
            <input type="number" value={r.credits} min={0} onChange={e => update(i, 'credits', +e.target.value)}
              className="col-span-2 px-2 py-1.5 text-sm rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
            <button onClick={() => setRows(rows.filter((_, x) => x !== i))} className="col-span-1 text-red-600 text-sm">×</button>
          </div>
        ))}
      </div>
      <button onClick={() => setRows([...rows, { name: `Course ${rows.length + 1}`, grade: 'A', credits: 3 }])}
        className="px-3 py-1.5 bg-slate-100 dark:bg-slate-700 rounded-lg text-sm">+ Add course</button>
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-center">
        <div className="text-xs uppercase text-slate-500">Weighted GPA (4.0 scale)</div>
        <div className="text-4xl font-bold mt-1">{gpa.toFixed(2)}</div>
        <div className="text-xs text-slate-500 mt-1">{totalCredits} total credits</div>
      </div>
    </div>
  );
}
