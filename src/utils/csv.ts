export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cur = '';
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') inQ = false;
      else cur += c;
    } else {
      if (c === '"') inQ = true;
      else if (c === ',') { row.push(cur); cur = ''; }
      else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else if (c !== '\r') cur += c;
    }
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(c => c !== ''));
}

export function toCsv(rows: string[][]): string {
  return rows.map(r => r.map(c => /[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c).join(',')).join('\n');
}

export function csvToJson(text: string): Record<string, string>[] {
  const rows = parseCsv(text);
  if (rows.length < 2) throw new Error('CSV needs a header row plus at least one data row');
  const headers = rows[0];
  return rows.slice(1).map(vals => {
    const obj: Record<string, string> = Object.create(null);
    headers.forEach((h, i) => { if (h) obj[h] = vals[i] ?? ''; });
    return obj;
  });
}
