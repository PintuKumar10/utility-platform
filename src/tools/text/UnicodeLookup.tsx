import { useState } from 'react';

export default function UnicodeLookup() {
  const [query, setQuery] = useState('');
  const [char, setChar] = useState('');

  const codePoint = query ? parseInt(query.replace(/^U\+/i, ''), 16) : NaN;
  const valid = !isNaN(codePoint) && codePoint >= 0 && codePoint <= 0x10FFFF;
  const foundChar = valid ? String.fromCodePoint(codePoint) : '';

  const name = (() => {
    if (!valid) return '';
    try {
      const cp = foundChar.codePointAt(0)!;
      // Use a heuristic — real names need a Unicode database
      if (cp < 32) return '(control character)';
      if (cp >= 0x4E00 && cp <= 0x9FFF) return 'CJK Unified Ideograph';
      if (cp >= 0x1F300 && cp <= 0x1FAFF) return 'Emoji';
      return 'Character';
    } catch { return ''; }
  })();

  const copy = (s: string) => navigator.clipboard.writeText(s).catch(() => {});

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Unicode code point (hex)</span>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder="1F600 or U+1F600"
          className="mt-1 w-full px-3 py-2 font-mono text-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Or paste a character</span>
        <input value={char} onChange={e => {
          setChar(e.target.value);
          if (e.target.value) {
            const cp = e.target.value.codePointAt(0);
            if (cp) setQuery(cp.toString(16).toUpperCase());
          }
        }} placeholder="😀"
          className="mt-1 w-full px-3 py-2 text-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {valid && foundChar && (
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30 space-y-2">
          <div className="flex items-center gap-4">
            <div className="text-6xl">{foundChar}</div>
            <div className="space-y-1 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Code point</span>
                <button onClick={() => copy('U+' + codePoint.toString(16).toUpperCase())}
                  className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">Copy</button>
              </div>
              <div className="font-mono">U+{codePoint.toString(16).toUpperCase().padStart(4, '0')}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">Decimal</span>
                <button onClick={() => copy(String(codePoint))} className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">Copy</button>
              </div>
              <div className="font-mono">{codePoint}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">UTF-8 bytes</span>
                <button onClick={() => copy(Array.from(new TextEncoder().encode(foundChar)).map(b => b.toString(16).padStart(2, '0')).join(' '))}
                  className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded">Copy</button>
              </div>
              <div className="font-mono text-sm">
                {Array.from(new TextEncoder().encode(foundChar)).map(b => b.toString(16).padStart(2, '0')).join(' ')}
              </div>
            </div>
          </div>
          <div className="text-xs text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-700">
            Classification: {name}
          </div>
        </div>
      )}
    </div>
  );
}
