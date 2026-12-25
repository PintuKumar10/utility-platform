import { useMemo, useState } from 'react';

export default function LineCounter() {
  const [text, setText] = useState('');
  const stats = useMemo(() => {
    const lines = text.split('\n');
    const nonEmpty = lines.filter(l => l.trim()).length;
    const empty = lines.length - nonEmpty;
    const longest = Math.max(0, ...lines.map(l => l.length));
    return { total: lines.length, nonEmpty, empty, longest };
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste text..."
        className="w-full h-48 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total lines', value: stats.total },
          { label: 'Non-empty', value: stats.nonEmpty },
          { label: 'Empty lines', value: stats.empty },
          { label: 'Longest line', value: stats.longest + ' chars' },
        ].map(s => (
          <div key={s.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-xs uppercase text-slate-500">{s.label}</div>
            <div className="text-xl font-bold mt-1">{s.value}</div>
          </div>
        ))}
      </div>
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
