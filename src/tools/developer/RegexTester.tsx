import { useMemo, useState } from 'react';

export default function RegexTester() {
  const [pattern, setPattern] = useState('\\d+');
  const [flags, setFlags] = useState('g');
  const [text, setText] = useState('There are 42 apples and 17 oranges.');

  const { matches, error, highlighted } = useMemo(() => {
    try {
      const re = new RegExp(pattern, flags);
      const found = Array.from(text.matchAll(re));
      const hl = text.replace(new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'), m => `⟦${m}⟧`);
      return { matches: found.map(m => m[0]), error: null as string | null, highlighted: hl };
    } catch (e) {
      return { matches: [] as string[], error: (e as Error).message, highlighted: text };
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={pattern} onChange={e => setPattern(e.target.value)} placeholder="Pattern"
          className="flex-1 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <input value={flags} onChange={e => setFlags(e.target.value)} placeholder="flags"
          className="w-20 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </div>
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Test string..."
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      {error && <p className="text-red-600 text-sm">Regex error: {error}</p>}
      <div>
        <div className="text-sm font-medium mb-1">Matches ({matches.length})</div>
        <pre className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm overflow-auto whitespace-pre-wrap">{highlighted}</pre>
      </div>
      {matches.length > 0 && (
        <div>
          <div className="text-sm font-medium mb-1">Captured groups</div>
          <div className="flex flex-wrap gap-2">
            {matches.map((m, i) => <code key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded text-xs">{m}</code>)}
          </div>
        </div>
      )}
    </div>
  );
}
