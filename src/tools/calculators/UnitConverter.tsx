import { useState } from 'react';

type Unit = { label: string; toBase: (n: number) => number; fromBase: (n: number) => number };

const CATEGORIES: Record<string, Record<string, Unit>> = {
  Length: {
    Meter: { label: 'm', toBase: n => n, fromBase: n => n },
    Kilometer: { label: 'km', toBase: n => n * 1000, fromBase: n => n / 1000 },
    Centimeter: { label: 'cm', toBase: n => n / 100, fromBase: n => n * 100 },
    Millimeter: { label: 'mm', toBase: n => n / 1000, fromBase: n => n * 1000 },
    Mile: { label: 'mi', toBase: n => n * 1609.344, fromBase: n => n / 1609.344 },
    Yard: { label: 'yd', toBase: n => n * 0.9144, fromBase: n => n / 0.9144 },
    Foot: { label: 'ft', toBase: n => n * 0.3048, fromBase: n => n / 0.3048 },
    Inch: { label: 'in', toBase: n => n * 0.0254, fromBase: n => n / 0.0254 },
  },
  Weight: {
    Kilogram: { label: 'kg', toBase: n => n, fromBase: n => n },
    Gram: { label: 'g', toBase: n => n / 1000, fromBase: n => n * 1000 },
    Milligram: { label: 'mg', toBase: n => n / 1e6, fromBase: n => n * 1e6 },
    Pound: { label: 'lb', toBase: n => n * 0.453592, fromBase: n => n / 0.453592 },
    Ounce: { label: 'oz', toBase: n => n * 0.0283495, fromBase: n => n / 0.0283495 },
    Tonne: { label: 't', toBase: n => n * 1000, fromBase: n => n / 1000 },
  },
  Area: {
    'Square meter': { label: 'm²', toBase: n => n, fromBase: n => n },
    'Square kilometer': { label: 'km²', toBase: n => n * 1e6, fromBase: n => n / 1e6 },
    'Square foot': { label: 'ft²', toBase: n => n * 0.092903, fromBase: n => n / 0.092903 },
    'Square yard': { label: 'yd²', toBase: n => n * 0.836127, fromBase: n => n / 0.836127 },
    Acre: { label: 'acre', toBase: n => n * 4046.86, fromBase: n => n / 4046.86 },
    Hectare: { label: 'ha', toBase: n => n * 10000, fromBase: n => n / 10000 },
  },
  Volume: {
    Liter: { label: 'L', toBase: n => n, fromBase: n => n },
    Milliliter: { label: 'mL', toBase: n => n / 1000, fromBase: n => n * 1000 },
    'Cubic meter': { label: 'm³', toBase: n => n * 1000, fromBase: n => n / 1000 },
    'Gallon (US)': { label: 'gal', toBase: n => n * 3.78541, fromBase: n => n / 3.78541 },
    'Quart (US)': { label: 'qt', toBase: n => n * 0.946353, fromBase: n => n / 0.946353 },
    'Cup (US)': { label: 'cup', toBase: n => n * 0.236588, fromBase: n => n / 0.236588 },
    'Fluid ounce (US)': { label: 'fl oz', toBase: n => n * 0.0295735, fromBase: n => n / 0.0295735 },
  },
  Speed: {
    'Meters/second': { label: 'm/s', toBase: n => n, fromBase: n => n },
    'Kilometers/hour': { label: 'km/h', toBase: n => n / 3.6, fromBase: n => n * 3.6 },
    'Miles/hour': { label: 'mph', toBase: n => n * 0.44704, fromBase: n => n / 0.44704 },
    Knot: { label: 'kn', toBase: n => n * 0.514444, fromBase: n => n / 0.514444 },
    'Feet/second': { label: 'ft/s', toBase: n => n * 0.3048, fromBase: n => n / 0.3048 },
  },
  'Data storage': {
    Byte: { label: 'B', toBase: n => n, fromBase: n => n },
    Kilobyte: { label: 'KB', toBase: n => n * 1000, fromBase: n => n / 1000 },
    Megabyte: { label: 'MB', toBase: n => n * 1e6, fromBase: n => n / 1e6 },
    Gigabyte: { label: 'GB', toBase: n => n * 1e9, fromBase: n => n / 1e9 },
    Terabyte: { label: 'TB', toBase: n => n * 1e12, fromBase: n => n / 1e12 },
    Bit: { label: 'bit', toBase: n => n / 8, fromBase: n => n * 8 },
  },
  Time: {
    Second: { label: 's', toBase: n => n, fromBase: n => n },
    Millisecond: { label: 'ms', toBase: n => n / 1000, fromBase: n => n * 1000 },
    Minute: { label: 'min', toBase: n => n * 60, fromBase: n => n / 60 },
    Hour: { label: 'h', toBase: n => n * 3600, fromBase: n => n / 3600 },
    Day: { label: 'd', toBase: n => n * 86400, fromBase: n => n / 86400 },
    Week: { label: 'wk', toBase: n => n * 604800, fromBase: n => n / 604800 },
  },
};

export default function UnitConverter() {
  const [category, setCategory] = useState('Length');
  const [from, setFrom] = useState('Meter');
  const [to, setTo] = useState('Kilometer');
  const [value, setValue] = useState(1);

  const units = CATEGORIES[category];
  const result = units[from] && units[to]
    ? units[to].fromBase(units[from].toBase(value))
    : 0;

  const changeCategory = (c: string) => {
    setCategory(c);
    const keys = Object.keys(CATEGORIES[c]);
    setFrom(keys[0]); setTo(keys[1] || keys[0]);
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="text-sm font-medium">Category</span>
        <select value={category} onChange={e => changeCategory(e.target.value)}
          className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
          {Object.keys(CATEGORIES).map(c => <option key={c}>{c}</option>)}
        </select>
      </label>
      <div className="grid sm:grid-cols-3 gap-4">
        <label className="block">
          <span className="text-sm font-medium">Value</span>
          <input type="number" value={value} onChange={e => setValue(+e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        </label>
        <label className="block">
          <span className="text-sm font-medium">From</span>
          <select value={from} onChange={e => setFrom(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {Object.keys(units).map(u => <option key={u}>{u}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium">To</span>
          <select value={to} onChange={e => setTo(e.target.value)}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900">
            {Object.keys(units).map(u => <option key={u}>{u}</option>)}
          </select>
        </label>
      </div>
      <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/30">
        <div className="text-xs uppercase text-slate-500">Result</div>
        <div className="text-2xl font-bold mt-1">
          {value} {units[from]?.label} = {result.toLocaleString('en-US', { maximumFractionDigits: 6 })} {units[to]?.label}
        </div>
      </div>
    </div>
  );
}
