import { useState } from 'react';

const transforms: Record<string, (s: string) => string> = {
  UPPER: s => s.toUpperCase(),
  lower: s => s.toLowerCase(),
  Title: s => s.replace(/\w\S*/g, w => w[0].toUpperCase() + w.slice(1).toLowerCase()),
  Sentence: s => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase(),
  camelCase: s => s.trim().replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '').replace(/^(.)/, c => c.toLowerCase()),
  snake_case: s => s.trim().toLowerCase().replace(/\s+/g, '_').replace(/[^\w_]/g, ''),
  'kebab-case': s => s.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
};

export default function CaseConverter() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<string>('UPPER');

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)}
        placeholder="Enter text..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex flex-wrap gap-2">
        {Object.keys(transforms).map(k => (
          <button key={k} onClick={() => setMode(k)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === k ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {k}
          </button>
        ))}
      </div>
      <div>
        <div className="text-sm font-medium mb-1">Result</div>
        <textarea readOnly value={transforms[mode](text)}
          className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      </div>
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
