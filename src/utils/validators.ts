export function cidrInfo(input: string) {
  const m = input.trim().match(/^(\d{1,3}(?:\.\d{1,3}){3})\/(\d{1,2})$/);
  if (!m) throw new Error('Invalid CIDR (e.g. 192.168.1.0/24)');
  const parts = m[1].split('.').map(Number);
  if (parts.some(n => n < 0 || n > 255)) throw new Error('Invalid IP');
  const prefix = Number(m[2]);
  if (prefix < 0 || prefix > 32) throw new Error('Prefix must be 0-32');
  const ip = ((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + (parts[3] >>> 0);
  const mask = prefix === 0 ? 0 : ((0xffffffff << (32 - prefix)) >>> 0);
  const network = (ip & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const toIp = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
  const hostCount = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.pow(2, 32 - prefix) - 2;
  const firstHost = prefix >= 31 ? network : (network + 1) >>> 0;
  const lastHost = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;
  return {
    network: toIp(network),
    broadcast: toIp(broadcast),
    firstHost: toIp(firstHost),
    lastHost: toIp(lastHost),
    mask: toIp(mask),
    hostCount,
    prefix,
  };
}

export function luhn(num: string): boolean {
  const digits = num.replace(/\D/g, '');
  if (digits.length < 2) return false;
  let sum = 0;
  let dbl = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = Number(digits[i]);
    if (dbl) { d *= 2; if (d > 9) d -= 9; }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

export function validateIsbn(input: string): { valid: boolean; type: 'ISBN-10' | 'ISBN-13' | 'unknown' } {
  const s = input.replace(/[-\s]/g, '').toUpperCase();
  if (/^\d{9}[\dX]$/.test(s)) {
    const sum = s.split('').reduce((acc, ch, i) => acc + (ch === 'X' ? 10 : Number(ch)) * (10 - i), 0);
    return { valid: sum % 11 === 0, type: 'ISBN-10' };
  }
  if (/^\d{13}$/.test(s)) {
    const sum = s.split('').reduce((acc, ch, i) => acc + Number(ch) * (i % 2 === 0 ? 1 : 3), 0);
    return { valid: sum % 10 === 0, type: 'ISBN-13' };
  }
  return { valid: false, type: 'unknown' };
}
