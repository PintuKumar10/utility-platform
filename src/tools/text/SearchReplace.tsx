import { useMemo, useState } from 'react';
import { useDraft } from '../../hooks/useDraft';

export default function SearchReplace() {
  const [text, setText] = useDraft('search-replace', 'text', '');
  const [find, setFind] = useState('');
  const [replace, setReplace] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(true);
  const [useRegex, setUseRegex] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const result = useMemo(() => {
    if (!find) return text;
    try {
      const flags = caseSensitive ? 'g' : 'gi';
      const pattern = useRegex ? find : find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(pattern, flags);
      setErr(null);
      return text.replace(re, replace);
    } catch (e) { setErr((e as Error).message); return text; }
  }, [text, find, replace, caseSensitive, useRegex]);

  const matches = useMemo(() => {
    if (!find || !text) return 0;
    try {
      const flags = caseSensitive ? 'g' : 'gi';
      const pattern = useRegex ? find : find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(pattern, flags);
      return (text.match(re) || []).length;
    } catch { return 0; }
  }, [text, find, caseSensitive, useRegex]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Text to search in..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Find</span>
          <input value={find} onChange={e => setFind(e.target.value)}
            className="mt-1 w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">Replace with</span>
          <input value={replace} onChange={e => setReplace(e.target.value)}
            className="mt-1 w-full px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
      </div>
      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={caseSensitive} onChange={e => setCaseSensitive(e.target.checked)} /> Case sensitive
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={useRegex} onChange={e => setUseRegex(e.target.checked)} /> Use regex
        </label>
        {find && <span className="text-slate-500 ml-auto">{matches} match{matches !== 1 ? 'es' : ''}</span>}
      </div>
      {err && <p className="text-red-600 text-sm">Regex error: {err}</p>}
      <div>
        <div className="text-sm font-medium mb-1">Result</div>
        <textarea readOnly value={result}
          className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      </div>
      <button onClick={() => { setText(''); setFind(''); setReplace(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
