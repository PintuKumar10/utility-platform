const BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export function base32Encode(bytes: Uint8Array): string {
  let bits = 0;
  let value = 0;
  let out = '';
  for (let i = 0; i < bytes.length; i++) {
    value = (value << 8) | bytes[i];
    bits += 8;
    while (bits >= 5) {
      out += BASE32_ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) out += BASE32_ALPHABET[(value << (5 - bits)) & 31];
  while (out.length % 8 !== 0) out += '=';
  return out;
}

export function base32Decode(input: string): Uint8Array {
  const clean = input.toUpperCase().replace(/=+$/g, '').replace(/\s+/g, '');
  let bits = 0;
  let value = 0;
  const out: number[] = [];
  for (const ch of clean) {
    const idx = BASE32_ALPHABET.indexOf(ch);
    if (idx === -1) throw new Error(`Invalid base32 character: ${ch}`);
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/\s+/g, '');
  if (clean.length % 2 !== 0) throw new Error('Hex length must be even');
  if (!/^[0-9a-fA-F]*$/.test(clean)) throw new Error('Invalid hex');
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  bytes.forEach(b => { binary += String.fromCharCode(b); });
  return btoa(binary);
}

export function base64ToUtf8(b64: string): string {
  const binary = atob(b64);
  const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const ASCII85_ALPHABET = '!"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~';

/** Ascii85 (RFC 1924 style): partial final groups keep their exact byte length. */
export function encode85(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i += 4) {
    const len = Math.min(4, bytes.length - i);
    const num = ((bytes[i] << 24) >>> 0) + ((bytes[i + 1] || 0) << 16) + ((bytes[i + 2] || 0) << 8) + (bytes[i + 3] || 0);
    const chars = new Array<string>(5);
    let n = num;
    for (let j = 4; j >= 0; j--) {
      chars[j] = ASCII85_ALPHABET[n % 85];
      n = Math.floor(n / 85);
    }
    out += chars.slice(0, len + 1).join('');
  }
  return out;
}

export function decode85(str: string): Uint8Array {
  const clean = str.replace(/\s/g, '');
  if (clean.length % 5 === 1) throw new Error('Length must be a multiple of 5');
  const out: number[] = [];
  for (let i = 0; i < clean.length; i += 5) {
    const group = clean.slice(i, i + 5);
    const full = group.length === 5;
    const padded = full ? group : group + 'u'.repeat(5 - group.length);
    let num = 0;
    for (const ch of padded) {
      const idx = ASCII85_ALPHABET.indexOf(ch);
      if (idx === -1) throw new Error(`Invalid character: ${ch}`);
      num = num * 85 + idx;
    }
    if (num > 0xffffffff) throw new Error('Base85 value out of range');
    const bytes = [(num >>> 24) & 0xff, (num >>> 16) & 0xff, (num >>> 8) & 0xff, num & 0xff];
    out.push(...bytes.slice(0, full ? 4 : group.length - 1));
  }
  return new Uint8Array(out);
}

/** Treat text as UTF-8 bytes so non-ASCII characters round-trip cleanly. */
export function textToBinary(text: string): string {
  return Array.from(new TextEncoder().encode(text)).map(b => b.toString(2).padStart(8, '0')).join(' ');
}

export function binaryToText(input: string): string {
  const tokens = input.trim().split(/\s+/).filter(Boolean);
  const bytes: number[] = [];
  for (const t of tokens) {
    if (!/^[01]{1,8}$/.test(t)) throw new Error('Invalid binary');
    bytes.push(parseInt(t, 2));
  }
  return new TextDecoder().decode(new Uint8Array(bytes));
}
