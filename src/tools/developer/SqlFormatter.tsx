import { useState } from 'react';

const KEYWORDS = ['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'OUTER', 'ON', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET', 'UNION', 'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE TABLE', 'ALTER TABLE', 'DROP TABLE', 'AND', 'OR'];

function formatSql(sql: string): string {
  let out = sql.replace(/\s+/g, ' ').trim();
  for (const kw of KEYWORDS) {
    const re = new RegExp(`\\b${kw.replace(/ /g, '\\s+')}\\b`, 'gi');
    out = out.replace(re, kw);
  }
  out = out.replace(/\b(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|UNION|INSERT INTO|VALUES|UPDATE|SET|DELETE|JOIN|LEFT JOIN|RIGHT JOIN|INNER JOIN)\b/g, '\n$1');
  return out.replace(/^\n/, '');
}

export default function SqlFormatter() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  return (
    <div className="space-y-4">
      <textarea value={input} onChange={e => setInput(e.target.value)}
        placeholder="select id, name from users where active=1 order by name"
        className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      <div className="flex gap-2">
        <button onClick={() => setOutput(formatSql(input))} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Format</button>
        <button onClick={() => { setInput(''); setOutput(''); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {output && (
        <textarea readOnly value={output}
          className="w-full h-56 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900" />
      )}
    </div>
  );
}
