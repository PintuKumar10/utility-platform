import { describe, it, expect } from 'vitest';
import { calculateIncomeTaxNewRegime, slabTaxFor } from '../utils/tax';

describe('FY 2025-26 India new tax regime', () => {
  it('gives zero tax at 12,00,000 salary (rebate threshold)', () => {
    const r = calculateIncomeTaxNewRegime(1_200_000);
    expect(r.taxable).toBe(1_125_000);
    expect(r.slabTax).toBe(52_500);
    expect(r.rebate).toBe(52_500);
    expect(r.tax).toBe(0);
    expect(r.total).toBe(0);
  });

  it('gives zero tax at taxable income exactly 12,00,000', () => {
    const r = calculateIncomeTaxNewRegime(1_275_000);
    expect(r.taxable).toBe(1_200_000);
    expect(r.slabTax).toBe(60_000);
    expect(r.tax).toBe(0);
    expect(r.total).toBe(0);
  });

  it('computes 20,00,000 salary with standard deduction and 4% cess', () => {
    const r = calculateIncomeTaxNewRegime(2_000_000);
    expect(r.taxable).toBe(1_925_000);
    expect(r.slabTax).toBe(185_000);
    expect(r.tax).toBe(185_000);
    expect(r.cess).toBe(7_400);
    expect(r.total).toBe(192_400);
  });

  it('applies marginal relief just above 12,00,000', () => {
    const r = calculateIncomeTaxNewRegime(1_285_000); // taxable 12,10,000
    expect(r.taxable).toBe(1_210_000);
    expect(r.slabTax).toBe(61_500);
    expect(r.marginalRelief).toBe(51_500);
    expect(r.tax).toBe(10_000);
    expect(r.total).toBe(10_400);
  });

  it('stops marginal relief once slab tax drops below the excess', () => {
    const r = calculateIncomeTaxNewRegime(1_350_000); // taxable 12,75,000
    expect(r.slabTax).toBe(71_250);
    expect(r.marginalRelief).toBe(0);
    expect(r.total).toBe(74_100);
  });

  it('handles above 24L slab and other income', () => {
    const r = calculateIncomeTaxNewRegime(2_000_000, 750_000); // taxable 2,700,000
    expect(r.gross).toBe(2_750_000);
    expect(r.taxable).toBe(2_675_000);
    expect(r.slabTax).toBe(382_500);
    expect(r.total).toBe(397_800);
  });

  it('handles zero/negative inputs', () => {
    const r = calculateIncomeTaxNewRegime(-500, -100);
    expect(r.gross).toBe(0);
    expect(r.tax).toBe(0);
    expect(r.total).toBe(0);
    expect(slabTaxFor(0)).toBe(0);
  });
});
