import { useState } from 'react';

function slugify(s: string, sep: string): string {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, sep).replace(new RegExp(`^${sep}|${sep}$`, 'g'), '');
}

export default function SlugGenerator() {
  const [input, setInput] = useState('');
  const [sep, setSep] = useState('-');
  const [copied, setCopied] = useState(false);
  const slug = slugify(input, sep);

  const copy = async () => {
    try { await navigator.clipboard.writeText(slug); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Input</span>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="My Blog Post Title — That's Cool!"
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      <div className="flex gap-2">
        {['-', '_'].map(s => (
          <button key={s} onClick={() => setSep(s)}
            className={`px-3 py-1.5 rounded-lg text-sm font-mono ${sep === s ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            "{s}"
          </button>
        ))}
      </div>
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        <div className="text-xs uppercase text-slate-500 mb-1">Slug</div>
        <div className="flex items-center justify-between gap-2">
          <code className="text-lg font-mono break-all">{slug || '(empty)'}</code>
          {slug && <button onClick={copy} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm shrink-0">{copied ? 'Copied!' : 'Copy'}</button>}
        </div>
      </div>
    </div>
  );
}
