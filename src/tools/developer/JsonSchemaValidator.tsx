import { useState } from 'react';

function validateValue(value: any, schema: any, path = '$'): string[] {
  const errs: string[] = [];
  if (!schema) return errs;
  if (schema.type) {
    const actual = Array.isArray(value) ? 'array'
      : value === null ? 'null'
      : Number.isInteger(value) ? 'integer'
      : typeof value;
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const ok = allowed.some((t: string) =>
      t === actual || (t === 'number' && actual === 'integer')
    );
    if (!ok) { errs.push(`${path}: expected ${allowed.join('|')}, got ${actual}`); return errs; }
  }
  if (schema.required && typeof value === 'object' && value !== null) {
    for (const k of schema.required) if (!(k in value)) errs.push(`${path}: missing required '${k}'`);
  }
  if (schema.properties && typeof value === 'object' && value !== null) {
    for (const [k, sub] of Object.entries(schema.properties)) {
      if (k in value) errs.push(...validateValue(value[k], sub, `${path}.${k}`));
    }
  }
  if (schema.type === 'array' && schema.items && Array.isArray(value)) {
    value.forEach((v, i) => errs.push(...validateValue(v, schema.items, `${path}[${i}]`)));
  }
  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) errs.push(`${path}: ${value} < minimum ${schema.minimum}`);
    if (schema.maximum !== undefined && value > schema.maximum) errs.push(`${path}: ${value} > maximum ${schema.maximum}`);
  }
  if (typeof value === 'string' && schema.minLength !== undefined && value.length < schema.minLength)
    errs.push(`${path}: length ${value.length} < minLength ${schema.minLength}`);
  return errs;
}

export default function JsonSchemaValidator() {
  const [data, setData] = useState('');
  const [schema, setSchema] = useState('');
  const [result, setResult] = useState<{ ok: boolean; errors: string[] } | null>(null);

  const validate = () => {
    try {
      const d = JSON.parse(data);
      const s = JSON.parse(schema);
      const errors = validateValue(d, s);
      setResult({ ok: errors.length === 0, errors });
    } catch (e) { setResult({ ok: false, errors: [(e as Error).message] }); }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <textarea value={data} onChange={e => setData(e.target.value)} placeholder='{"name":"Alice","age":30}'
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
        <textarea value={schema} onChange={e => setSchema(e.target.value)}
          placeholder='{"type":"object","required":["name"],"properties":{"name":{"type":"string"},"age":{"type":"integer","minimum":0}}}'
          className="w-full h-40 p-3 font-mono text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900" />
      </div>
      <div className="flex gap-2">
        <button onClick={validate} className="px-4 py-2 bg-blue-600 text-white rounded-lg">Validate</button>
        <button onClick={() => { setData(''); setSchema(''); setResult(null); }} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-lg">Reset</button>
      </div>
      {result && (
        <div className={`p-4 rounded-lg ${result.ok ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200' : 'bg-red-50 dark:bg-red-950/30 text-red-800 dark:text-red-200'}`}>
          {result.ok ? '✓ Valid against schema' : (
            <div>
              <div className="font-medium mb-1">✗ Validation failed</div>
              <ul className="list-disc pl-5 text-sm space-y-0.5">
                {result.errors.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
