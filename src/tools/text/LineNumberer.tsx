import { useMemo, useState } from 'react';

export default function LineNumberer() {
  const [text, setText] = useState('');
  const [startAt, setStartAt] = useState(1);
  const [format, setFormat] = useState('{n}. {line}');
  const [skipEmpty, setSkipEmpty] = useState(false);

  const result = useMemo(() => {
    let n = startAt;
    return text.split('\n').map(line => {
      if (skipEmpty && !line.trim()) return line;
      const out = format.replace('{n}', String(n)).replace('{line}', line);
      n++;
      return out;
    }).join('\n');
  }, [text, startAt, format, skipEmpty]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Paste text to number..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Start at</span>
          <input type="number" value={startAt} onChange={e => setStartAt(+e.target.value || 1)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Format (use {'{n}'} and {'{line}'})</span>
          <input value={format} onChange={e => setFormat(e.target.value)}
            className="mt-1 w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={skipEmpty} onChange={e => setSkipEmpty(e.target.checked)} />
        Don't number empty lines
      </label>
      <textarea readOnly value={result}
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
