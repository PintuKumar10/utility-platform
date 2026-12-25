import { useState } from 'react';

const COMPAT: Record<string, { donate: string[]; receive: string[] }> = {
  'O-': { donate: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'], receive: ['O-'] },
  'O+': { donate: ['O+', 'A+', 'B+', 'AB+'], receive: ['O-', 'O+'] },
  'A-': { donate: ['A-', 'A+', 'AB-', 'AB+'], receive: ['O-', 'A-'] },
  'A+': { donate: ['A+', 'AB+'], receive: ['O-', 'O+', 'A-', 'A+'] },
  'B-': { donate: ['B-', 'B+', 'AB-', 'AB+'], receive: ['O-', 'B-'] },
  'B+': { donate: ['B+', 'AB+'], receive: ['O-', 'O+', 'B-', 'B+'] },
  'AB-': { donate: ['AB-', 'AB+'], receive: ['O-', 'A-', 'B-', 'AB-'] },
  'AB+': { donate: ['AB+'], receive: ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'] },
};
const TYPES = Object.keys(COMPAT);

export default function BloodTypeCompatibility() {
  const [donor, setDonor] = useState('O-');
  const [recipient, setRecipient] = useState('AB+');
  const compatible = COMPAT[donor].donate.includes(recipient);

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Donor blood type</span>
          <select value={donor} onChange={e => setDonor(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">Recipient blood type</span>
          <select value={recipient} onChange={e => setRecipient(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      <div className={`p-4 rounded-lg text-center ${compatible ? 'bg-emerald-50 dark:bg-emerald-950/30' : 'bg-red-50 dark:bg-red-950/30'}`}>
        <div className={`text-2xl font-bold ${compatible ? 'text-emerald-700 dark:text-emerald-300' : 'text-red-700 dark:text-red-300'}`}>
          {compatible ? '✓ Compatible' : '✗ Not compatible'}
        </div>
        <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {donor} → {recipient} {compatible ? 'is safe' : 'is NOT safe'} for red blood cell transfusion
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-4 text-sm">
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="font-medium mb-1">{donor} can donate to:</div>
          <div className="text-slate-600 dark:text-slate-400">{COMPAT[donor].donate.join(', ')}</div>
        </div>
        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
          <div className="font-medium mb-1">{recipient} can receive from:</div>
          <div className="text-slate-600 dark:text-slate-400">{COMPAT[recipient].receive.join(', ')}</div>
        </div>
      </div>
      <div className="text-xs text-slate-500">
        Red blood cell compatibility only. Plasma compatibility works differently. Always confirm with medical staff.
      </div>
    </div>
  );
}
