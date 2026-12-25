import { useState } from 'react';

export default function TextJoiner() {
  const [input, setInput] = useState('');
  const [sep, setSep] = useState(', ');
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [trim, setTrim] = useState(true);

  let lines = input.split('\n');
  if (removeEmpty) lines = lines.filter(l => l.trim());
  if (trim) lines = lines.map(l => l.trim());
  const result = lines.join(sep);

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="One item per line..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <label className="block">
        <span className="text-sm font-medium">Separator</span>
        <input value={sep} onChange={e => setSep(e.target.value)}
          className="mt-1 w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={removeEmpty} onChange={e => setRemoveEmpty(e.target.checked)} /> Skip empty lines
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={trim} onChange={e => setTrim(e.target.checked)} /> Trim whitespace
        </label>
      </div>
      <div>
        <div className="text-sm font-medium mb-1">Joined ({lines.length} items)</div>
        <textarea readOnly value={result}
          className="w-full h-32 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      </div>
      <button onClick={() => setInput('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
