import { describe, it, expect } from 'vitest';
import { parseCsv, toCsv } from '../utils/csv';

describe('CSV parser', () => {
  it('parses simple rows', () => {
    expect(parseCsv('a,b,c\n1,2,3\n4,5,6')).toEqual([['a', 'b', 'c'], ['1', '2', '3'], ['4', '5', '6']]);
  });
  it('handles quoted commas and quotes', () => {
    const rows = parseCsv('name,note\n"Smith, John","He said ""hi"""');
    expect(rows[1]).toEqual(['Smith, John', 'He said "hi"']);
  });
  it('handles newlines in quotes', () => {
    const rows = parseCsv('text\n"line1\nline2"');
    expect(rows[1][0]).toBe('line1\nline2');
  });
  it('round-trips', () => {
    const original = [['a', 'b'], ['1', '2'], ['Smith, John', 'He said "hi"']];
    expect(parseCsv(toCsv(original))).toEqual(original);
  });
});
