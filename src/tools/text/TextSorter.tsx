import { useMemo, useState } from 'react';

export default function TextSorter() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'asc' | 'desc' | 'length'>('asc');
  const [caseSensitive, setCaseSensitive] = useState(true);

  const sorted = useMemo(() => {
    const lines = text.split('\n').filter(l => l.trim());
    const copy = [...lines];
    const cmp = (a: string, b: string) => {
      const x = caseSensitive ? a : a.toLowerCase();
      const y = caseSensitive ? b : b.toLowerCase();
      return x.localeCompare(y);
    };
    if (mode === 'asc') copy.sort(cmp);
    else if (mode === 'desc') copy.sort((a, b) => cmp(b, a));
    else copy.sort((a, b) => a.length - b.length);
    return copy.join('\n');
  }, [text, mode, caseSensitive]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="One item per line..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2">
        {(['asc', 'desc', 'length'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m === 'asc' ? 'A → Z' : m === 'desc' ? 'Z → A' : 'By length'}
          </button>
        ))}
        <label className="flex items-center gap-2 text-sm ml-2">
          <input type="checkbox" checked={caseSensitive} onChange={e => setCaseSensitive(e.target.checked)} />
          Case sensitive
        </label>
      </div>
      <div>
        <div className="text-sm font-medium mb-1">Sorted</div>
        <textarea readOnly value={sorted}
          className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      </div>
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
