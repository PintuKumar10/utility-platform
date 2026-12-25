import { useState } from 'react';

function validate(isbn: string): { valid: boolean; type: string; reason?: string } {
  const clean = isbn.replace(/[-\s]/g, '');
  if (clean.length === 10) {
    if (!/^\d{9}[\dXx]$/.test(clean)) return { valid: false, type: 'ISBN-10', reason: 'Invalid characters' };
    let sum = 0;
    for (let i = 0; i < 10; i++) {
      const v = clean[i].toUpperCase() === 'X' ? 10 : parseInt(clean[i]);
      sum += v * (10 - i);
    }
    return { valid: sum % 11 === 0, type: 'ISBN-10', reason: sum % 11 === 0 ? undefined : 'Checksum failed' };
  }
  if (clean.length === 13) {
    if (!/^\d{13}$/.test(clean)) return { valid: false, type: 'ISBN-13', reason: 'Invalid characters' };
    let sum = 0;
    for (let i = 0; i < 13; i++) {
      sum += parseInt(clean[i]) * (i % 2 === 0 ? 1 : 3);
    }
    return { valid: sum % 10 === 0, type: 'ISBN-13', reason: sum % 10 === 0 ? undefined : 'Checksum failed' };
  }
  return { valid: false, type: 'Unknown', reason: 'Must be 10 or 13 digits' };
}

export default function IsbnValidator() {
  const [isbn, setIsbn] = useState('');
  const result = isbn ? validate(isbn) : null;

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">ISBN</span>
        <input value={isbn} onChange={e => setIsbn(e.target.value)} placeholder="978-0-306-40615-7"
          className="mt-1 w-full px-3 py-2 font-mono text-lg rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </label>
      {result && (
        <div className={`p-4 rounded-lg ${result.valid ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
          <div className={`text-xl font-bold ${result.valid ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
            {result.valid ? '✓ Valid' : '✗ Invalid'} {result.type}
          </div>
          {result.reason && <div className="text-sm mt-1">{result.reason}</div>}
        </div>
      )}
      <button onClick={() => setIsbn('')} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
    </div>
  );
}
