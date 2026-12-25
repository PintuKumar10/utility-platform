import { useEffect, useRef, useState } from 'react';

export default function Stopwatch() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);
  const startRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now() - elapsed;
    let raf = 0;
    const tick = () => {
      setElapsed(performance.now() - startRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  const fmt = (ms: number) => {
    const total = Math.floor(ms);
    const m = Math.floor(total / 60000);
    const s = Math.floor((total % 60000) / 1000);
    const cs = Math.floor((total % 1000) / 10);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4 text-center">
      <div className="text-6xl font-mono font-bold tabular-nums">{fmt(elapsed)}</div>
      <div className="flex justify-center gap-2">
        <button onClick={() => setRunning(!running)} className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium">
          {running ? 'Stop' : elapsed > 0 ? 'Resume' : 'Start'}
        </button>
        <button onClick={() => setLaps(prev => [...prev, elapsed])} disabled={!running} className="px-6 py-3 bg-slate-100 dark:bg-slate-700 rounded-lg disabled:opacity-40">Lap</button>
        <button onClick={() => { setRunning(false); setElapsed(0); setLaps([]); }} className="px-6 py-3 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {laps.length > 0 && (
        <div className="mt-4 max-w-sm mx-auto">
          <div className="text-sm font-medium mb-2">Laps</div>
          <div className="space-y-1 font-mono text-sm">
            {laps.map((l, i) => (
              <div key={i} className="flex justify-between p-2 rounded bg-slate-50 dark:bg-slate-900">
                <span>Lap {i + 1}</span>
                <span>{fmt(l)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
