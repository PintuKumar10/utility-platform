import { describe, it, expect } from 'vitest';
import { cidrInfo, luhn, validateIsbn } from '../utils/validators';

describe('cidrInfo', () => {
  it('computes /24', () => {
    const r = cidrInfo('192.168.1.0/24');
    expect(r.network).toBe('192.168.1.0');
    expect(r.broadcast).toBe('192.168.1.255');
    expect(r.firstHost).toBe('192.168.1.1');
    expect(r.lastHost).toBe('192.168.1.254');
    expect(r.hostCount).toBe(254);
    expect(r.mask).toBe('255.255.255.0');
  });
  it('computes /32', () => {
    const r = cidrInfo('10.0.0.1/32');
    expect(r.hostCount).toBe(1);
    expect(r.network).toBe('10.0.0.1');
  });
});

describe('luhn', () => {
  it('validates test cards', () => {
    expect(luhn('4242424242424242')).toBe(true);
    expect(luhn('5555555555554444')).toBe(true);
    expect(luhn('4242424242424241')).toBe(false);
  });
});

describe('isbn', () => {
  it('validates ISBN-10/13', () => {
    expect(validateIsbn('0-306-40615-2')).toEqual({ valid: true, type: 'ISBN-10' });
    expect(validateIsbn('0-306-40615-3')).toEqual({ valid: false, type: 'ISBN-10' });
    expect(validateIsbn('978-0-306-40615-7')).toEqual({ valid: true, type: 'ISBN-13' });
    expect(validateIsbn('978-0-306-40615-6')).toEqual({ valid: false, type: 'ISBN-13' });
  });
});
