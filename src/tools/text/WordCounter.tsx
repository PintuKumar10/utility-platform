import { useMemo, useState } from 'react';

export default function WordCounter() {
  const [text, setText] = useState('');
  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpace = text.replace(/\s/g, '').length;
    const lines = text ? text.split(/\n/).length : 0;
    const sentences = text.trim() ? (text.match(/[.!?]+/g) || []).length || 1 : 0;
    return { words, chars, charsNoSpace, lines, sentences };
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={e => setText(e.target.value)}
        placeholder="Type or paste text..."
        className="w-full h-48 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: 'Words', value: stats.words },
          { label: 'Characters', value: stats.chars },
          { label: 'No spaces', value: stats.charsNoSpace },
          { label: 'Lines', value: stats.lines },
          { label: 'Sentences', value: stats.sentences },
        ].map(s => (
          <div key={s.label} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            <div className="text-xs uppercase text-slate-500">{s.label}</div>
            <div className="text-2xl font-bold mt-1">{s.value}</div>
          </div>
        ))}
      </div>
      <button onClick={() => setText('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
