import { useState } from 'react';

function hexToRgb(hex: string) {
  const m = hex.replace('#', '').match(/^([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) throw new Error('Invalid hex color');
  let h = m[1];
  if (h.length === 3) h = h.split('').map(c => c + c).join('');
  const n = parseInt(h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function rgbToHex(r: number, g: number, b: number) {
  return '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
}
function rgbToHsl(r: number, g: number, b: number) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
      case g: h = ((b - r) / d + 2) / 6; break;
      case b: h = ((r - g) / d + 4) / 6; break;
    }
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
}

export default function ColorCodeConverter() {
  const [hex, setHex] = useState('#3b82f6');
  const [rgb, setRgb] = useState({ r: 59, g: 130, b: 246 });
  const [err, setErr] = useState<string | null>(null);

  const fromHex = (value: string) => {
    setHex(value);
    try { setRgb(hexToRgb(value)); setErr(null); } catch (e) { setErr((e as Error).message); }
  };
  const fromRgb = (r: number, g: number, b: number) => {
    const clamped = (v: number) => Math.max(0, Math.min(255, v || 0));
    const c = { r: clamped(r), g: clamped(g), b: clamped(b) };
    setRgb(c); setHex(rgbToHex(c.r, c.g, c.b)); setErr(null);
  };

  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const hexValue = /^#[0-9a-f]{6}$/i.test(hex) ? hex : rgbToHex(rgb.r, rgb.g, rgb.b);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-lg border border-slate-300 dark:border-slate-700" style={{ background: hexValue }} />
        <div className="flex-1">
          <label className="block">
            <span className="text-sm font-medium">HEX</span>
            <input value={hex} onChange={e => fromHex(e.target.value)}
              className="mt-1 w-full px-3 py-2 font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(['r', 'g', 'b'] as const).map(ch => (
          <label key={ch} className="block">
            <span className="text-sm font-medium uppercase">{ch}</span>
            <input type="number" min={0} max={255} value={rgb[ch]}
              onChange={e => fromRgb(ch === 'r' ? +e.target.value : rgb.r, ch === 'g' ? +e.target.value : rgb.g, ch === 'b' ? +e.target.value : rgb.b)}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
          </label>
        ))}
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      <div className="grid sm:grid-cols-3 gap-2 text-sm">
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase text-slate-500">RGB</div>
          <div className="font-mono mt-1">rgb({rgb.r}, {rgb.g}, {rgb.b})</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase text-slate-500">HSL</div>
          <div className="font-mono mt-1">hsl({hsl.h}, {hsl.s}%, {hsl.l}%)</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
          <div className="text-xs uppercase text-slate-500">HEX</div>
          <div className="font-mono mt-1">{hexValue}</div>
        </div>
      </div>
    </div>
  );
}
