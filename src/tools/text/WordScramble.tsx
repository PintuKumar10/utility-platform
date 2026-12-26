import { useState } from 'react';

function scramble(word: string): string {
  if (word.length <= 2) return word;
  for (let attempt = 0; attempt < 10; attempt++) {
    const chars = word.split('');
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    const result = chars.join('');
    if (result !== word) return result;
  }
  // Fallback: swap the first two distinct characters, or keep a word with no distinct permutation (e.g. "aaa").
  const chars = word.split('');
  for (let i = 1; i < chars.length; i++) {
    if (chars[i] !== chars[0]) {
      [chars[0], chars[i]] = [chars[i], chars[0]];
      return chars.join('');
    }
  }
  return word;
}

export default function WordScramble() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const run = () => {
    setOutput(input.split(/(\s+)/).map(token => {
      if (/^\s+$/.test(token)) return token;
      const m = token.match(/^([a-zA-Z]+)(.*)$/);
      if (!m) return token;
      return scramble(m[1]) + m[2];
    }).join(''));
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="Hello world, this is a scramble test"
        className="w-full h-24 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={run} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Scramble</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <textarea readOnly value={output}
          className="w-full h-24 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
