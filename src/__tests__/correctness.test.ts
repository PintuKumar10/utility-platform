import { describe, it, expect } from 'vitest';
import { calcEmi, calculateSalaryInHand } from '../utils/calc';
import { calculateIncomeTaxNewRegime } from '../utils/tax';
import { binaryToText, decode85, encode85, textToBinary } from '../utils/encoders';
import { cssSpecificity } from '../utils/css';
import { csvToJson } from '../utils/csv';
import { findRegexMatches } from '../utils/regex';
import { vttToSrt } from '../utils/subtitles';
import { formatSql } from '../utils/sql';
import { escapeAttr, escapeMarkupText } from '../utils/markup';
import { ageYmd, calendarDaysBetween, parseLocalDate } from '../utils/date';

describe('salary and loan calculations', () => {
  it('deducts employee PF exactly once', () => {
    const r = calculateSalaryInHand(1_200_000, 40);
    expect(r.employeePf).toBe(57_600);
    expect(r.employerPf).toBe(57_600);
    expect(r.monthlyInHand).toBeCloseTo(90_200, 5);
  });

  it('rejects zero or negative loan tenure instead of dividing by zero', () => {
    expect(() => calcEmi(500_000, 8.5, 0)).toThrow(/Tenure/);
    expect(() => calcEmi(500_000, 0, 0)).toThrow(/Tenure/);
    expect(() => calcEmi(500_000, 8.5, -1)).toThrow(/Tenure/);
  });
});

describe('standard deduction only applies to salary income', () => {
  it('does not apply standard deduction when there is no salary', () => {
    const r = calculateIncomeTaxNewRegime(0, 1_300_000);
    expect(r.standardDeduction).toBe(0);
    expect(r.taxable).toBe(1_300_000);
    expect(r.slabTax).toBe(75_000);
    expect(r.total).toBeCloseTo(78_000, 5);
  });

  it('caps standard deduction at salary income', () => {
    const r = calculateIncomeTaxNewRegime(30_000, 500_000);
    expect(r.standardDeduction).toBe(30_000);
    expect(r.taxable).toBe(500_000);
  });
});

describe('Ascii85 and UTF-8 binary', () => {
  it('round-trips inputs of every partial group length', () => {
    for (const s of ['', 'A', 'AB', 'ABC', 'ABCD', 'Hello, world! €']) {
      const bytes = new TextEncoder().encode(s);
      const encoded = encode85(bytes);
      expect(new TextDecoder().decode(decode85(encoded))).toBe(s);
    }
  });

  it('rejects invalid length or characters', () => {
    expect(() => decode85('a')).toThrow(/multiple of 5/);
    expect(() => decode85('\u0001abcd')).toThrow(/Invalid character/);
  });

  it('round-trips non-ASCII text as UTF-8 bytes', () => {
    const bin = textToBinary('€');
    expect(bin).toBe('11100010 10000010 10101100');
    expect(binaryToText(bin)).toBe('€');
  });

  it('rejects invalid binary tokens', () => {
    expect(() => binaryToText('0101 9999')).toThrow(/Invalid binary/);
  });
});

describe('CSS specificity', () => {
  it('counts simple selectors', () => {
    expect(cssSpecificity('nav ul li a.active:hover')).toEqual([0, 2, 4]);
    expect(cssSpecificity('#header .nav > ul li#main')).toEqual([2, 1, 2]);
    expect(cssSpecificity('p::first-line')).toEqual([0, 0, 2]);
  });

  it('uses the maximum specificity for :is/:not/:has and zero for :where', () => {
    expect(cssSpecificity(':is(#id, .cls)')).toEqual([1, 0, 0]);
    expect(cssSpecificity(':where(#id, .cls)')).toEqual([0, 0, 0]);
    expect(cssSpecificity(':not(.foo)')).toEqual([0, 1, 0]);
    expect(cssSpecificity('a:has(#x, .y)')).toEqual([1, 0, 1]);
    expect(cssSpecificity('li:nth-child(2n+1 of .active)')).toEqual([0, 1, 1]);
    expect(cssSpecificity('li:nth-child(2n+1)')).toEqual([0, 0, 1]);
  });
});

describe('CSV to JSON', () => {
  it('handles quoted newlines, escaped quotes, and blank lines', () => {
    const csv = 'name,note\nAlice,"line1\nline2"\n\nBob,ok';
    expect(csvToJson(csv)).toEqual([
      { name: 'Alice', note: 'line1\nline2' },
      { name: 'Bob', note: 'ok' },
    ]);
  });

  it('does not collide with Object.prototype keys', () => {
    expect(csvToJson('word,count\nconstructor,2\n__proto__,3')).toEqual([
      { word: 'constructor', count: '2' },
      { word: '__proto__', count: '3' },
    ]);
  });
});

describe('regex finding', () => {
  it('finds all matches even without the g flag', () => {
    const r = findRegexMatches('\\d+', '', 'There are 42 apples and 17 oranges.');
    expect(r.matches.map(m => m.text)).toEqual(['42', '17']);
    expect(r.highlighted).toBe('There are ⟦42⟧ apples and ⟦17⟧ oranges.');
  });

  it('does not hang on zero-length matches', () => {
    const r = findRegexMatches('a*', 'g', 'bab');
    expect(r.matches.length).toBeGreaterThan(0);
    expect(r.highlighted).toContain('⟦⟧');
  });
});

describe('subtitles, SQL, and markup', () => {
  it('changes only timestamp separators in VTT to SRT', () => {
    const vtt = 'WEBVTT\n\n00:00:01.000 --> 00:00:03.000\nDr. Smith says "Next..." at 3.5s';
    expect(vttToSrt(vtt)).toBe('1\n00:00:01,000 --> 00:00:03,000\nDr. Smith says "Next..." at 3.5s\n');
  });

  it('formats SQL without rewriting string literals', () => {
    const sql = "select name from users where name = 'select id, name from users'";
    const out = formatSql(sql);
    expect(out).toContain("'select id, name from users'");
    expect(out).toMatch(/^SELECT name/);
    expect(out).toContain('\nFROM users');
  });

  it('escapes attribute values and text', () => {
    expect(escapeAttr('say "hi" & <bye>')).toBe('say &quot;hi&quot; &amp; &lt;bye&gt;');
    expect(escapeMarkupText('a < b & c')).toBe('a &lt; b &amp; c');
  });
});

describe('local calendar dates', () => {
  it('parses YYYY-MM-DD as local date and rejects rollover dates', () => {
    const d = parseLocalDate('2024-03-02');
    expect(d?.getFullYear()).toBe(2024);
    expect(d?.getMonth()).toBe(2);
    expect(d?.getDate()).toBe(2);
    expect(parseLocalDate('2024-02-31')).toBeNull();
  });

  it('computes calendar days across DST and age y/m/d', () => {
    const a = parseLocalDate('2024-03-09')!;
    const b = parseLocalDate('2024-03-11')!;
    expect(calendarDaysBetween(a, b)).toBe(2);
    const age = ageYmd(parseLocalDate('2000-03-01')!, parseLocalDate('2026-12-26')!);
    expect(age).toEqual({ y: 26, m: 9, d: 25, totalDays: 9796 });
  });
});
