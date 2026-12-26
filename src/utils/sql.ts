type Chunk = { text: string; code: boolean };

// Longest first so multi-word clauses match before their component words.
const KEYWORDS = [
  'LEFT OUTER JOIN', 'RIGHT OUTER JOIN', 'FULL OUTER JOIN', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN',
  'GROUP BY', 'ORDER BY', 'INSERT INTO', 'CREATE TABLE', 'ALTER TABLE', 'DROP TABLE',
  'SELECT', 'FROM', 'WHERE', 'JOIN', 'OUTER', 'ON', 'HAVING', 'LIMIT', 'OFFSET', 'UNION',
  'VALUES', 'UPDATE', 'SET', 'DELETE', 'AND', 'OR',
].sort((a, b) => b.length - a.length);

const BREAK_BEFORE = KEYWORDS.filter(k =>
  /^(SELECT|FROM|WHERE|GROUP BY|ORDER BY|HAVING|LIMIT|OFFSET|UNION|INSERT INTO|VALUES|UPDATE|SET|DELETE|.*JOIN|CREATE TABLE|ALTER TABLE|DROP TABLE)$/.test(k),
);

function tokenize(sql: string): Chunk[] {
  const chunks: Chunk[] = [];
  let buf = '';
  const flush = () => { if (buf) { chunks.push({ text: buf, code: true }); buf = ''; } };
  let i = 0;
  while (i < sql.length) {
    const c = sql[i];
    if (c === "'" || c === '"' || c === '`') {
      flush();
      let j = i + 1;
      while (j < sql.length) {
        if (sql[j] === c) {
          if (sql[j + 1] === c) { j += 2; continue; }
          j++; break;
        }
        j++;
      }
      chunks.push({ text: sql.slice(i, j), code: false });
      i = j;
    } else if (c === '-' && sql[i + 1] === '-') {
      flush();
      const nl = sql.indexOf('\n', i + 2);
      const j = nl === -1 ? sql.length : nl;
      chunks.push({ text: sql.slice(i, j), code: false });
      i = j;
    } else if (c === '/' && sql[i + 1] === '*') {
      flush();
      const end = sql.indexOf('*/', i + 2);
      const j = end === -1 ? sql.length : end + 2;
      chunks.push({ text: sql.slice(i, j), code: false });
      i = j;
    } else {
      buf += c;
      i++;
    }
  }
  flush();
  return chunks;
}

const KW_RE = new RegExp(`\\b(${KEYWORDS.map(k => k.replace(/ /g, '\\s+')).join('|')})\\b`, 'gi');
const BREAK_RE = new RegExp(`\\s*\\b(${BREAK_BEFORE.join('|')})\\b`, 'g');

/** Uppercase keywords and break clauses without touching string literals or comments. */
export function formatSql(sql: string): string {
  const out = tokenize(sql).map(chunk => {
    if (!chunk.code) return chunk.text;
    let code = chunk.text.replace(/\s+/g, ' ');
    code = code.replace(KW_RE, kw => kw.replace(/\s+/g, ' ').toUpperCase());
    code = code.replace(BREAK_RE, '\n$1');
    return code;
  }).join('');
  return out.replace(/^\n+/, '').trim();
}
