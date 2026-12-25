import { useState } from 'react';

const NATO: Record<string, string> = {
  A: 'Alpha', B: 'Bravo', C: 'Charlie', D: 'Delta', E: 'Echo', F: 'Foxtrot',
  G: 'Golf', H: 'Hotel', I: 'India', J: 'Juliett', K: 'Kilo', L: 'Lima',
  M: 'Mike', N: 'November', O: 'Oscar', P: 'Papa', Q: 'Quebec', R: 'Romeo',
  S: 'Sierra', T: 'Tango', U: 'Uniform', V: 'Victor', W: 'Whiskey',
  X: 'X-ray', Y: 'Yankee', Z: 'Zulu',
};

export default function NatoPhonetic() {
  const [input, setInput] = useState('');

  const output = input.toUpperCase().split('').map(c => NATO[c] || (c === ' ' ? '|' : c)).join(' ');

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Text to spell out</span>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Hello world"
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {output && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
          <div className="text-xs uppercase text-slate-500 mb-1">NATO phonetic</div>
          <div className="font-mono text-sm break-words">{output}</div>
        </div>
      )}
    </div>
  );
}
