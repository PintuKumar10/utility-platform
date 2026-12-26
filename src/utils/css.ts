type Specificity = [number, number, number];

function add(a: Specificity, b: Specificity): Specificity {
  return [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
}

function maxOf(list: Specificity[]): Specificity {
  return list.reduce<Specificity>((best, cur) =>
    cur[0] > best[0] || (cur[0] === best[0] && cur[1] > best[1]) ||
    (cur[0] === best[0] && cur[1] === best[1] && cur[2] > best[2]) ? cur : best,
  [0, 0, 0]);
}

/** Split a selector list on top-level commas (ignoring commas inside () or []). */
function splitSelectorList(s: string): string[] {
  const parts: string[] = [];
  let depth = 0, bracket = 0, quote = '', start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quote) { if (c === quote && s[i - 1] !== '\\') quote = ''; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '(') depth++;
    else if (c === ')') depth = Math.max(0, depth - 1);
    else if (c === '[') bracket++;
    else if (c === ']') bracket = Math.max(0, bracket - 1);
    else if (c === ',' && depth === 0 && bracket === 0) { parts.push(s.slice(start, i)); start = i + 1; }
  }
  parts.push(s.slice(start));
  return parts.map(p => p.trim()).filter(Boolean);
}

function readIdent(s: string, i: number): [string, number] {
  let j = i;
  while (j < s.length && /[\w-]/.test(s[j])) j++;
  return [s.slice(i, j), j];
}

function readBalanced(s: string, open: number): [string, number] {
  let depth = 0, quote = '';
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (quote) { if (c === quote && s[i - 1] !== '\\') quote = ''; continue; }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '(') depth++;
    else if (c === ')') { depth--; if (depth === 0) return [s.slice(open + 1, i), i + 1]; }
  }
  return [s.slice(open + 1), s.length];
}

function specificityOfList(s: string): Specificity {
  return maxOf(splitSelectorList(s).map(specificityOfCompound));
}

function specificityOfCompound(sel: string): Specificity {
  let score: Specificity = [0, 0, 0];
  for (let i = 0; i < sel.length;) {
    const c = sel[i];
    if (/\s|[>+~]/.test(c)) { i++; continue; }
    if (c === '*') { i++; continue; }
    if (c === '#') {
      const [, next] = readIdent(sel, i + 1);
      if (next > i + 1) score = add(score, [1, 0, 0]);
      i = Math.max(next, i + 1);
      continue;
    }
    if (c === '.') {
      const [, next] = readIdent(sel, i + 1);
      if (next > i + 1) score = add(score, [0, 1, 0]);
      i = Math.max(next, i + 1);
      continue;
    }
    if (c === '[') {
      let j = i + 1, quote = '';
      while (j < sel.length) {
        if (quote) { if (sel[j] === quote && sel[j - 1] !== '\\') quote = ''; }
        else if (sel[j] === '"' || sel[j] === "'") quote = sel[j];
        else if (sel[j] === ']') break;
        j++;
      }
      score = add(score, [0, 1, 0]);
      i = Math.min(j + 1, sel.length);
      continue;
    }
    if (c === ':') {
      if (sel[i + 1] === ':') {
        const [, next] = readIdent(sel, i + 2);
        score = add(score, [0, 0, 1]);
        i = Math.max(next, i + 2);
        continue;
      }
      const [name, afterName] = readIdent(sel, i + 1);
      if (sel[afterName] === '(') {
        const [inner, afterParen] = readBalanced(sel, afterName);
        if (!['where', 'lang', 'dir'].includes(name)) {
          // :nth-child(2n+1 of .foo) — only the "of ..." portion contributes.
          const nth = /^nth-(?:last-)?(?:child|of-type)$/.test(name);
          const ofMatch = nth ? /^.*\bof\s+(.+)$/is.exec(inner) : null;
          if (!nth || ofMatch) score = add(score, specificityOfList(ofMatch ? ofMatch[1] : inner));
        }
        i = afterParen;
      } else {
        score = add(score, [0, 1, 0]);
        i = Math.max(afterName, i + 1);
      }
      continue;
    }
    const [, next] = readIdent(sel, i);
    if (next > i) { score = add(score, [0, 0, 1]); i = next; }
    else i++;
  }
  return score;
}

/** CSS selector specificity as (a, b, c): IDs, classes/attrs/pseudo-classes, elements/pseudo-elements. */
export function cssSpecificity(selector: string): Specificity {
  const cleaned = selector.replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
  return specificityOfList(cleaned);
}
