import { describe, it, expect } from 'vitest';
import { base32Encode, base32Decode, bytesToHex, hexToBytes, utf8ToBase64, base64ToUtf8 } from '../utils/encoders';

describe('base64 utf8', () => {
  it('round-trips ASCII', () => {
    expect(base64ToUtf8(utf8ToBase64('Hello, world!'))).toBe('Hello, world!');
  });
  it('round-trips unicode', () => {
    const text = 'héllo 世界 🎉';
    expect(base64ToUtf8(utf8ToBase64(text))).toBe(text);
  });
});

describe('base32 (RFC 4648)', () => {
  const cases: [string, string][] = [
    ['', ''],
    ['f', 'MY======'],
    ['fo', 'MZXQ===='],
    ['foo', 'MZXW6==='],
    ['foob', 'MZXW6YQ='],
    ['fooba', 'MZXW6YTB'],
    ['foobar', 'MZXW6YTBOI======'],
  ];
  it('encodes known vectors', () => {
    for (const [input, expected] of cases) {
      expect(base32Encode(new TextEncoder().encode(input))).toBe(expected);
    }
  });
  it('decodes known vectors', () => {
    for (const [expected, input] of cases) {
      expect(new TextDecoder().decode(base32Decode(input))).toBe(expected);
    }
  });
});

describe('hex', () => {
  it('round-trips bytes', () => {
    const bytes = new Uint8Array([0, 1, 15, 16, 255]);
    expect(hexToBytes(bytesToHex(bytes))).toEqual(bytes);
  });
  it('rejects invalid hex', () => {
    expect(() => hexToBytes('abc')).toThrow();
    expect(() => hexToBytes('zz')).toThrow();
  });
});
