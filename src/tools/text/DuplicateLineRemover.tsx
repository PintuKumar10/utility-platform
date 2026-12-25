import { useMemo, useState } from 'react';

export default function DuplicateLineRemover() {
  const [text, setText] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [trim, setTrim] = useState(true);

  const result = useMemo(() => {
    const seen = new Set<string>();
    return text.split('\n').filter(line => {
      const cleaned = trim ? line.trim() : line;
      const key = caseSensitive ? cleaned : cleaned.toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).join('\n');
  }, [text, caseSensitive, trim]);

  const removed = text.split('\n').length - result.split('\n').length;

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Duplicate lines here..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={caseSensitive} onChange={e => setCaseSensitive(e.target.checked)} />
          Case sensitive
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={trim} onChange={e => setTrim(e.target.checked)} />
          Trim whitespace
        </label>
      </div>
      {text && <div className="text-sm text-slate-600 dark:text-slate-400">{removed} duplicate line{removed !== 1 ? 's' : ''} removed</div>}
      <textarea readOnly value={result}
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
