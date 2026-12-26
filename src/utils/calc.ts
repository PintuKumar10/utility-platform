export function calcEmi(principal: number, annualRatePct: number, years: number) {
  const months = years * 12;
  if (!Number.isFinite(months) || months <= 0) throw new Error('Tenure must be greater than 0 years');
  if (!Number.isFinite(principal) || principal < 0) throw new Error('Loan amount must be non-negative');
  const r = annualRatePct / 12 / 100;
  const emi = r === 0 ? principal / months : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const total = emi * months;
  return { emi, totalInterest: total - principal, total };
}

export function calculateSalaryInHand(ctc: number, basicPct: number) {
  const basic = (ctc * basicPct) / 100;
  const hra = basic * 0.4;
  const employeePf = basic * 0.12;
  const employerPf = basic * 0.12;
  const special = ctc - basic - hra - employerPf;
  const gross = basic + hra + special;
  const professionalTax = 200 * 12;
  const annualNet = gross - employeePf - professionalTax;
  return { basic, hra, employeePf, employerPf, special, gross, professionalTax, annualNet, monthlyInHand: annualNet / 12 };
}

export function gst(amount: number, rate: number, mode: 'add' | 'remove') {
  if (mode === 'add') return { base: amount, gst: (amount * rate) / 100, total: amount * (1 + rate / 100) };
  return { base: amount / (1 + rate / 100), gst: amount - amount / (1 + rate / 100), total: amount };
}

export function percentageOf(a: number, b: number) { return (a / 100) * b; }
export function whatPercent(a: number, b: number) { return b === 0 ? NaN : (a / b) * 100; }

export function levenshtein(a: string, b: string): number {
  const m = a.length, n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const cost = a[i - 1] === b[j - 1] ? 0 : 1;
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
  }
  return dp[m][n];
}

export function numberToWords(n: number): string {
  if (n === 0) return 'zero';
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const chunk = (num: number): string => {
    if (num < 20) return ones[num];
    if (num < 100) return tens[Math.floor(num / 10)] + (num % 10 ? ' ' + ones[num % 10] : '');
    return ones[Math.floor(num / 100)] + ' hundred' + (num % 100 ? ' ' + chunk(num % 100) : '');
  };
  const parts: string[] = [];
  const crore = Math.floor(n / 10000000); n %= 10000000;
  const lakh = Math.floor(n / 100000); n %= 100000;
  const thousand = Math.floor(n / 1000); n %= 1000;
  if (crore) parts.push(chunk(crore) + ' crore');
  if (lakh) parts.push(chunk(lakh) + ' lakh');
  if (thousand) parts.push(chunk(thousand) + ' thousand');
  if (n) parts.push(chunk(n));
  return parts.join(' ');
}
