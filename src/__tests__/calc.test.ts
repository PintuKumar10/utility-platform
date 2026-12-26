import { describe, it, expect } from 'vitest';
import { calcEmi, gst, percentageOf, whatPercent, levenshtein, numberToWords } from '../utils/calc';

describe('calcEmi', () => {
  it('calculates EMI for standard loan', () => {
    const r = calcEmi(500000, 8.5, 5);
    expect(r.emi).toBeCloseTo(10258.34, 0);
    expect(r.total).toBeCloseTo(r.emi * 60, 0);
    expect(r.totalInterest).toBeCloseTo(r.total - 500000, 0);
  });
  it('handles zero interest', () => {
    const r = calcEmi(12000, 0, 1);
    expect(r.emi).toBeCloseTo(1000, 5);
    expect(r.totalInterest).toBeCloseTo(0, 5);
  });
});

describe('gst', () => {
  it('adds GST', () => {
    const r = gst(1000, 18, 'add');
    expect(r.gst).toBeCloseTo(180, 5);
    expect(r.total).toBeCloseTo(1180, 5);
  });
  it('removes GST', () => {
    const r = gst(1180, 18, 'remove');
    expect(r.base).toBeCloseTo(1000, 5);
    expect(r.gst).toBeCloseTo(180, 5);
  });
});

describe('percentage', () => {
  it('percent of', () => { expect(percentageOf(25, 200)).toBe(50); });
  it('what percent', () => { expect(whatPercent(50, 200)).toBe(25); });
  it('what percent of zero', () => { expect(Number.isNaN(whatPercent(1, 0))).toBe(true); });
});

describe('levenshtein', () => {
  it('kitten/sitting', () => { expect(levenshtein('kitten', 'sitting')).toBe(3); });
  it('same', () => { expect(levenshtein('abc', 'abc')).toBe(0); });
  it('empty', () => { expect(levenshtein('', 'abc')).toBe(3); });
});

describe('numberToWords', () => {
  it('basic', () => { expect(numberToWords(0)).toBe('zero'); });
  it('indian grouping', () => { expect(numberToWords(12345)).toBe('twelve thousand three hundred forty five'); });
  it('lakh/crore', () => { expect(numberToWords(100000)).toBe('one lakh'); });
});
