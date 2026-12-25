import { useState } from 'react';

function makeCard(): (number | 'FREE')[][] {
  const ranges = [[1, 15], [16, 30], [31, 45], [46, 60], [61, 75]];
  const cols = ranges.map(([min, max]) => {
    const nums: number[] = [];
    while (nums.length < 5) {
      const n = min + Math.floor(Math.random() * (max - min + 1));
      if (!nums.includes(n)) nums.push(n);
    }
    return nums;
  });
  return Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 5 }, (_, col) =>
      row === 2 && col === 2 ? 'FREE' : cols[col][row]
    )
  );
}

export default function BingoCard() {
  const [card, setCard] = useState<(number | 'FREE')[][]>([]);
  const [marked, setMarked] = useState<Set<string>>(new Set());

  const generate = () => { setCard(makeCard()); setMarked(new Set()); };
  const toggle = (row: number, col: number) => {
    const key = `${row}-${col}`;
    const next = new Set(marked);
    if (next.has(key)) next.delete(key); else next.add(key);
    setMarked(next);
  };

  const headers = ['B', 'I', 'N', 'G', 'O'];

  return (
    <div className="space-y-4">
      <button onClick={generate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Generate new card</button>
      {card.length > 0 && (
        <div className="inline-block p-4 rounded-lg bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700">
          <table className="border-collapse">
            <thead>
              <tr>{headers.map(h => (
                <th key={h} className="w-16 h-12 text-2xl font-bold text-blue-600">{h}</th>
              ))}</tr>
            </thead>
            <tbody>
              {card.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (
                    <td key={c} className="p-0">
                      <button onClick={() => toggle(r, c)}
                        className={`w-16 h-16 text-2xl font-bold rounded-lg m-1 border-2 transition-colors ${marked.has(`${r}-${c}`) ? 'bg-red-500 text-white border-red-700' : 'bg-slate-50 dark:bg-slate-800 border-slate-300 dark:border-slate-600 hover:border-blue-500'}`}>
                        {cell === 'FREE' ? '★' : cell}
                      </button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {card.length > 0 && marked.size > 0 && (
        <button onClick={() => setMarked(new Set())} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Clear marks</button>
      )}
    </div>
  );
}
