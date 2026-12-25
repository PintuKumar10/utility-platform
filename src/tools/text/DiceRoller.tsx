import { useState } from 'react';

function rollDice(notation: string): { rolls: number[]; total: number; modifier: number } {
  const m = notation.trim().match(/^(\d+)d(\d+)([+-]\d+)?$/i);
  if (!m) throw new Error('Use format like "2d6" or "3d20+5"');
  const count = parseInt(m[1]), sides = parseInt(m[2]);
  const modifier = m[3] ? parseInt(m[3]) : 0;
  if (count < 1 || count > 100) throw new Error('Between 1 and 100 dice');
  if (sides < 2 || sides > 1000) throw new Error('Between 2 and 1000 sides');
  const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1);
  const total = rolls.reduce((a, b) => a + b, 0) + modifier;
  return { rolls, total, modifier };
}

export default function DiceRoller() {
  const [notation, setNotation] = useState('2d6');
  const [history, setHistory] = useState<{ notation: string; rolls: number[]; total: number }[]>([]);
  const [err, setErr] = useState<string | null>(null);

  const roll = () => {
    try {
      const result = rollDice(notation);
      setHistory(prev => [{ notation, rolls: result.rolls, total: result.total }, ...prev].slice(0, 20));
      setErr(null);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={notation} onChange={e => setNotation(e.target.value)} placeholder="2d6+3"
          className="flex-1 px-3 py-2 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <button onClick={roll} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Roll</button>
      </div>
      <div className="flex flex-wrap gap-2 text-xs">
        {['1d6', '1d20', '2d6', '3d6', '2d20', '4d6+2'].map(p => (
          <button key={p} onClick={() => setNotation(p)}
            className="px-2 py-1 bg-slate-100 dark:bg-slate-700 rounded font-mono">{p}</button>
        ))}
      </div>
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {history.length > 0 && (
        <div className="space-y-2">
          {history.map((h, i) => (
            <div key={i} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="flex justify-between">
                <span className="font-mono text-sm text-slate-600 dark:text-slate-400">{h.notation}</span>
                <span className="font-bold">= {h.total}</span>
              </div>
              <div className="text-xs text-slate-500 mt-1 flex flex-wrap gap-1">
                {h.rolls.map((r, j) => <span key={j} className="px-1.5 py-0.5 bg-white dark:bg-slate-800 rounded font-mono">{r}</span>)}
              </div>
            </div>
          ))}
          <button onClick={() => setHistory([])} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Clear history</button>
        </div>
      )}
    </div>
  );
}
