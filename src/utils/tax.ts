// India FY 2025-26 New Tax Regime (individual below 60 years).
// Standard deduction of ₹75,000 applies to salary income.
// Rebate u/s 87A makes tax zero when taxable income ≤ ₹12,00,000.
// Marginal relief caps income tax at (taxable - ₹12,00,000) just above the rebate threshold.
// Surcharge and deductions beyond the standard deduction are not modeled.

export const STANDARD_DEDUCTION = 75_000;
export const REBATE_THRESHOLD = 1_200_000;
export const CESS_RATE = 0.04;

const SLABS = [
  { upTo: 400_000, rate: 0 },
  { upTo: 800_000, rate: 0.05 },
  { upTo: 1_200_000, rate: 0.10 },
  { upTo: 1_600_000, rate: 0.15 },
  { upTo: 2_000_000, rate: 0.20 },
  { upTo: 2_400_000, rate: 0.25 },
  { upTo: Infinity, rate: 0.30 },
];

export interface IncomeTaxResult {
  gross: number;
  standardDeduction: number;
  taxable: number;
  slabTax: number;
  rebate: number;
  marginalRelief: number;
  tax: number;
  cess: number;
  total: number;
}

export function slabTaxFor(taxable: number): number {
  let tax = 0;
  let prev = 0;
  for (const slab of SLABS) {
    if (taxable <= prev) break;
    const slice = Math.min(taxable, slab.upTo) - prev;
    tax += slice * slab.rate;
    prev = slab.upTo;
  }
  return tax;
}

export function calculateIncomeTaxNewRegime(salary: number, otherIncome = 0): IncomeTaxResult {
  const salaryIncome = Math.max(0, salary);
  const gross = salaryIncome + Math.max(0, otherIncome);
  const standardDeduction = Math.min(STANDARD_DEDUCTION, salaryIncome);
  const taxable = Math.max(0, gross - standardDeduction);
  const slabTax = slabTaxFor(taxable);

  let rebate = 0;
  let marginalRelief = 0;
  let tax = slabTax;

  if (taxable <= REBATE_THRESHOLD) {
    rebate = slabTax;
    tax = 0;
  } else {
    const capped = taxable - REBATE_THRESHOLD;
    if (slabTax > capped) {
      marginalRelief = slabTax - capped;
      tax = capped;
    }
  }

  const cess = tax * CESS_RATE;
  return {
    gross,
    standardDeduction,
    taxable,
    slabTax,
    rebate,
    marginalRelief,
    tax,
    cess,
    total: tax + cess,
  };
}
