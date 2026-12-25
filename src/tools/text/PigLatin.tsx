import { useState } from 'react';

function toPigLatin(word: string): string {
  if (!word) return word;
  const lower = word.toLowerCase();
  const vowels = 'aeiou';
  if (vowels.includes(lower[0])) return lower + 'way';
  const m = lower.match(/^([^aeiou]+)(.*)$/);
  if (!m) return lower;
  const [, cluster, rest] = m;
  return rest + cluster + 'ay';
}

export default function PigLatin() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const convert = () => {
    setOutput(input.split(/(\s+)/).map(token => {
      if (/^\s+$/.test(token)) return token;
      // Preserve trailing punctuation
      const m = token.match(/^([a-zA-Z']+)(.*)$/);
      if (!m) return token;
      return toPigLatin(m[1]) + m[2];
    }).join(''));
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Hello, world!"
        className="w-full h-24 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Translate</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <textarea readOnly value={output}
          className="w-full h-24 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
