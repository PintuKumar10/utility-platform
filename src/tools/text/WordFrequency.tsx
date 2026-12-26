import { useMemo, useState } from 'react';

export default function WordFrequency() {
  const [text, setText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [topN, setTopN] = useState(20);

  const results = useMemo(() => {
    const clean = caseSensitive ? text : text.toLowerCase();
    const words = clean.match(/\b[\p{L}\p{N}']+\b/gu) || [];
    const counts = new Map<string, number>();
    words.forEach(w => counts.set(w, (counts.get(w) || 0) + 1));
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, topN);
  }, [text, caseSensitive, topN]);

  const maxCount = results[0]?.[1] || 1;

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste text to analyze..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-4 items-center text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={caseSensitive} onChange={e => setCaseSensitive(e.target.checked)} /> Case sensitive
        </label>
        <label className="flex items-center gap-2">
          Top <input type="number" value={topN} min={5} max={100} onChange={e => setTopN(+e.target.value)}
            className="w-16 px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      {results.length > 0 && (
        <div className="space-y-1.5">
          {results.map(([word, count]) => (
            <div key={word} className="flex items-center gap-2 text-sm">
              <div className="flex-1 relative h-6 bg-slate-100 dark:bg-slate-800 rounded overflow-hidden">
                <div className="absolute inset-y-0 left-0 bg-blue-500" style={{ width: `${(count / maxCount) * 100}%` }} />
                <div className="relative px-2 h-full flex items-center font-mono">{word}</div>
              </div>
              <div className="w-12 text-right font-mono">{count}</div>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
