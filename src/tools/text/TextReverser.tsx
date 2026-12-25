import { useMemo, useState } from 'react';

export default function TextReverser() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'chars' | 'words' | 'lines'>('chars');

  const result = useMemo(() => {
    if (mode === 'chars') return [...text].reverse().join('');
    if (mode === 'words') return text.split(/\s+/).reverse().join(' ');
    return text.split('\n').reverse().join('\n');
  }, [text, mode]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Text to reverse..."
        className="w-full h-32 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        {(['chars', 'words', 'lines'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            Reverse {m}
          </button>
        ))}
      </div>
      <textarea readOnly value={result}
        className="w-full h-32 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
