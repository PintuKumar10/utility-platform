import { useState } from 'react';

export default function ColorPicker() {
  const [color, setColor] = useState('#3b82f6');

  const hex = color;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);

  const copy = (text: string) => navigator.clipboard.writeText(text).catch(() => {});

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <input type="color" value={color} onChange={e => setColor(e.target.value)}
          className="w-24 h-24 rounded-lg border border-slate-300 dark:border-slate-700 cursor-pointer" />
        <div className="flex-1">
          <div className="h-24 rounded-lg" style={{ background: color }} />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-2">
        {[
          { label: 'HEX', value: hex.toLowerCase() },
          { label: 'RGB', value: `rgb(${r}, ${g}, ${b})` },
          { label: 'RGB (bare)', value: `${r}, ${g}, ${b}` },
          { label: 'Int', value: String((r << 16) | (g << 8) | b) },
        ].map(r => (
          <button key={r.label} onClick={() => copy(r.value)}
            className="text-left p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-500">
            <div className="text-xs uppercase text-slate-500">{r.label}</div>
            <div className="font-mono mt-1 text-sm">{r.value}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
