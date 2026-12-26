import { useMemo, useState } from 'react';

export default function GradientGenerator() {
  const [type, setType] = useState<'linear' | 'radial'>('linear');
  const [angle, setAngle] = useState(90);
  const [color1, setColor1] = useState('#3b82f6');
  const [color2, setColor2] = useState('#8b5cf6');
  const [color3, setColor3] = useState('#ec4899');
  const [use3, setUse3] = useState(false);

  const css = useMemo(() => {
    const stops = use3 ? `${color1}, ${color2}, ${color3}` : `${color1}, ${color2}`;
    return type === 'linear'
      ? `linear-gradient(${angle}deg, ${stops})`
      : `radial-gradient(circle, ${stops})`;
  }, [type, angle, color1, color2, color3, use3]);

  const [copied, setCopied] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(`background: ${css};`); setCopied(true); setTimeout(()=>setCopied(false),1500); } catch {} };

  return (
    <div className="space-y-4">
      <div className="h-48 rounded-xl border border-slate-200 dark:border-slate-700" style={{ background: css }} />
      <div className="flex gap-2">
        {(['linear', 'radial'] as const).map(t => (
          <button key={t} onClick={() => setType(t)}
            className={`px-3 py-1.5 rounded-lg text-sm capitalize ${type === t ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>
            {t}
          </button>
        ))}
      </div>
      {type === 'linear' && (
        <label className="block">
          <span className="text-sm font-medium">Angle: {angle}°</span>
          <input type="range" min={0} max={360} value={angle} onChange={e => setAngle(+e.target.value)} className="mt-1 w-full" />
        </label>
      )}
      <div className="grid grid-cols-3 gap-2">
        <label className="block">
          <span className="text-xs font-medium">Color 1</span>
          <input type="color" value={color1} onChange={e => setColor1(e.target.value)} className="mt-1 h-10 w-full" />
        </label>
        <label className="block">
          <span className="text-xs font-medium">Color 2</span>
          <input type="color" value={color2} onChange={e => setColor2(e.target.value)} className="mt-1 h-10 w-full" />
        </label>
        {use3 && (
          <label className="block">
            <span className="text-xs font-medium">Color 3</span>
            <input type="color" value={color3} onChange={e => setColor3(e.target.value)} className="mt-1 h-10 w-full" />
          </label>
        )}
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={use3} onChange={e => setUse3(e.target.checked)} /> Use 3 colors
      </label>
      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2">
        <code className="text-xs break-all">background: {css};</code>
        <button onClick={copy} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs shrink-0">{copied ? '✓ Copied' : 'Copy CSS'}</button>
      </div>
    </div>
  );
}
