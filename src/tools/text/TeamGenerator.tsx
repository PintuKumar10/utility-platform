import { useState } from 'react';

export default function TeamGenerator() {
  const [input, setInput] = useState('');
  const [teams, setTeams] = useState<string[][]>([]);
  const [count, setCount] = useState(2);

  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const split = () => {
    const names = input.split('\n').map(s => s.trim()).filter(Boolean);
    if (names.length === 0) return;
    const shuffled = shuffle(names);
    const teamCount = Math.max(1, Math.min(count, names.length));
    const result: string[][] = Array.from({ length: teamCount }, () => []);
    shuffled.forEach((name, i) => result[i % teamCount].push(name));
    setTeams(result);
  };

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)} placeholder="One name per line..."
        className="w-full h-40 p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2 items-end">
        <label className="block">
          <span className="text-sm font-medium">Number of teams</span>
          <input type="number" min={1} max={20} value={count} onChange={e => setCount(+e.target.value || 2)}
            className="mt-1 w-24 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <button onClick={split} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate teams</button>
        {teams.length > 0 && <button onClick={() => setTeams([])} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>}
      </div>
      {teams.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {teams.map((team, i) => (
            <div key={i} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              <div className="text-sm font-medium mb-2">Team {i + 1} ({team.length})</div>
              <ul className="space-y-1 text-sm">
                {team.map((name, j) => <li key={j}>{name}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
