import { useState } from 'react';

const MORSE: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---',
  K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-',
  U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..',
  0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....',
  6: '-....', 7: '--...', 8: '---..', 9: '----.',
};
const REV: Record<string, string> = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

export default function MorseCode() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'toMorse' | 'toText'>('toMorse');

  const convert = () => {
    if (mode === 'toMorse') {
      const out = input.toUpperCase().split('').map(c => {
        if (c === ' ') return '/';
        return MORSE[c] || '';
      }).filter(Boolean).join(' ');
      setOutput(out);
    } else {
      const out = input.split(' ').map(code => code === '/' ? ' ' : (REV[code] || '?')).join('');
      setOutput(out);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {(['toMorse', 'toText'] as const).map(m => (
          <button key={m} onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-sm ${mode === m ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {m === 'toMorse' ? 'Text → Morse' : 'Morse → Text'}
          </button>
        ))}
      </div>
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder={mode === 'toMorse' ? 'Hello world' : '.... . .-.. .-.. --- / .-- --- .-. .-.. -..'}
        className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={convert} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Convert</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <textarea readOnly value={output}
          className="w-full h-32 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
