export interface RegexMatch {
  text: string;
  index: number;
  groups: (string | undefined)[];
}

/** Find all matches regardless of whether the user supplied the `g` flag. */
export function findRegexMatches(pattern: string, flags: string, text: string, limit = 5000): {
  matches: RegexMatch[];
  highlighted: string;
} {
  const re = new RegExp(pattern, flags.includes('g') || flags.includes('y') ? flags : flags + 'g');
  const matches: RegexMatch[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null && matches.length < limit) {
    matches.push({ text: m[0], index: m.index, groups: m.slice(1) });
    if (m[0] === '') re.lastIndex++;
  }

  let highlighted = '';
  let last = 0;
  for (const match of matches) {
    if (match.index < last) continue;
    highlighted += text.slice(last, match.index) + `⟦${match.text}⟧`;
    last = match.index + match.text.length;
  }
  highlighted += text.slice(last);
  return { matches, highlighted };
}
