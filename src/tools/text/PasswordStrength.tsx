import { useMemo, useState } from 'react';

function score(pw: string): { score: number; label: string; tips: string[]; } {
  let s = 0;
  const tips: string[] = [];
  if (pw.length >= 8) s += 15; else tips.push('Use at least 8 characters');
  if (pw.length >= 12) s += 10;
  if (pw.length >= 16) s += 10;
  if (/[a-z]/.test(pw)) s += 10; else tips.push('Add lowercase letters');
  if (/[A-Z]/.test(pw)) s += 15; else tips.push('Add uppercase letters');
  if (/\d/.test(pw)) s += 15; else tips.push('Add numbers');
  if (/[^a-zA-Z0-9]/.test(pw)) s += 20; else tips.push('Add special characters');
  if (/^(.+)\1+$/.test(pw)) { s = Math.min(s, 20); tips.push('Avoid repeated patterns'); }
  if (/^[a-z]+$/.test(pw) || /^\d+$/.test(pw)) { s = Math.min(s, 20); tips.push('Mix character types'); }
  const common = ['password', '123456', 'qwerty', 'admin', 'welcome', 'letmein'];
  if (common.some(c => pw.toLowerCase().includes(c))) { s = Math.min(s, 15); tips.push('Avoid common passwords'); }

  let label = 'Very weak';
  if (s >= 80) label = 'Very strong';
  else if (s >= 60) label = 'Strong';
  else if (s >= 40) label = 'Fair';
  else if (s >= 20) label = 'Weak';

  return { score: Math.min(100, s), label, tips };
}

export default function PasswordStrength() {
  const [pw, setPw] = useState('');
  const result = useMemo(() => score(pw), [pw]);

  const color =
    result.score >= 80 ? 'bg-emerald-500' :
    result.score >= 60 ? 'bg-lime-500' :
    result.score >= 40 ? 'bg-amber-500' :
    result.score >= 20 ? 'bg-orange-500' : 'bg-red-500';

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Password to test</span>
        <input type="text" value={pw} onChange={e => setPw(e.target.value)}
          placeholder="Type or paste a password..."
          className="mt-1 w-full px-3 py-2 font-mono rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {pw && (
        <>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{result.label}</span>
              <span className="text-slate-500">{result.score}/100</span>
            </div>
            <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded overflow-hidden">
              <div className={`h-full ${color} transition-all`} style={{ width: `${result.score}%` }} />
            </div>
          </div>
          {result.tips.length > 0 && (
            <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/30">
              <div className="text-sm font-medium mb-1">Suggestions</div>
              <ul className="text-sm list-disc pl-5 space-y-0.5">
                {result.tips.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          )}
        </>
      )}
      <div className="text-xs text-slate-500">
        Runs entirely in your browser — nothing is sent or stored. Never test real passwords you care about on unknown sites.
      </div>
    </div>
  );
}
