import { useState } from 'react';

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [useUpper, setUseUpper] = useState(true);
  const [useLower, setUseLower] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);
  const [password, setPassword] = useState('');

  const generate = () => {
    let chars = '';
    if (useLower) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (useUpper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (useNumbers) chars += '0123456789';
    if (useSymbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    if (!chars) { setPassword('Select at least one character set.'); return; }
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    let result = '';
    for (let i = 0; i < length; i++) result += chars[arr[i] % chars.length];
    setPassword(result);
  };

  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(password); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Length: {length}</span>
        <input type="range" min={6} max={64} value={length}
          onChange={e => setLength(+e.target.value)} className="mt-1 w-full" />
      </label>
      <div className="grid grid-cols-2 gap-2 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={useLower} onChange={e => setUseLower(e.target.checked)} /> lowercase</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useUpper} onChange={e => setUseUpper(e.target.checked)} /> UPPERCASE</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useNumbers} onChange={e => setUseNumbers(e.target.checked)} /> Numbers</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={useSymbols} onChange={e => setUseSymbols(e.target.checked)} /> Symbols</label>
      </div>
      <div className="flex gap-2">
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        {password && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy'}</button>}
      </div>
      {password && (
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-mono text-sm break-all">
          {password}
        </div>
      )}
    </div>
  );
}
