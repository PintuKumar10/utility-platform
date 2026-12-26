import { useState } from 'react';

function uuidv7(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  const ts = Date.now();
  // Timestamp in first 48 bits (big-endian)
  bytes[0] = (ts / 2 ** 40) & 0xff;
  bytes[1] = (ts / 2 ** 32) & 0xff;
  bytes[2] = (ts / 2 ** 24) & 0xff;
  bytes[3] = (ts / 2 ** 16) & 0xff;
  bytes[4] = (ts / 2 ** 8) & 0xff;
  bytes[5] = ts & 0xff;
  // Version 7 (high nibble of byte 6)
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  // Variant 10xx (high 2 bits of byte 8)
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export default function UuidV7() {
  const [count, setCount] = useState(1);
  const [list, setList] = useState<string[]>([]);

  const generate = () => {
    setList(Array.from({ length: Math.max(1, Math.min(100, count)) }, () => uuidv7()));
  };
  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(list.join('\n')); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };

  return (
    <div className="space-y-4">
      <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-xs">
        UUID v7 embeds a millisecond timestamp in the first 48 bits, making IDs time-sortable. Ideal for database keys, log event IDs, and distributed systems.
      </div>
      <div className="flex gap-2 items-end">
        <label className="block">
          <span className="text-sm font-medium">How many</span>
          <input type="number" min={1} max={100} value={count} onChange={e => setCount(+e.target.value)}
            className="mt-1 w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate</button>
        {list.length > 0 && <button onClick={copy} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">{copied ? '✓ Copied' : 'Copy all'}</button>}
      </div>
      {list.length > 0 && (
        <ul className="space-y-1 font-mono text-sm bg-slate-50 dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
          {list.map((u, i) => <li key={i}>{u}</li>)}
        </ul>
      )}
    </div>
  );
}
