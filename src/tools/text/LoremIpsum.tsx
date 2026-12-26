import { useState } from 'react';

const PARAS = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
  'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.',
];

export default function LoremIpsum() {
  const [count, setCount] = useState(3);
  const [paras, setParas] = useState<string[]>([]);

  const generate = () => {
    setParas(Array.from({ length: Math.max(1, Math.min(20, count)) }, (_, i) => PARAS[i % PARAS.length]));
  };
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(paras.join('\n\n')); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-2">
        <label className="block">
          <span className="text-sm font-medium">Paragraphs</span>
          <input type="number" min={1} max={20} value={count} onChange={e => setCount(+e.target.value)}
            className="mt-1 w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        {paras.length > 0 && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy'}</button>}
      </div>
      {paras.length > 0 && (
        <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-3 text-sm leading-relaxed">
          {paras.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}
    </div>
  );
}
