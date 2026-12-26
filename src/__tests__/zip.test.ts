import { describe, it, expect } from 'vitest';
import { createZip, crc32 } from '../utils/zip';
import { assertImageLimits, MAX_IMAGE_PIXELS, MAX_IMAGE_FILE_BYTES } from '../utils/image';

const crc32Slow = (bytes: Uint8Array) => {
  let c = 0xffffffff;
  for (const b of bytes) {
    c ^= b;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
};

describe('createZip', () => {
  it('produces a valid STORE archive with local headers, central directory and EOCD', async () => {
    const data1 = new TextEncoder().encode('hello world');
    const data2 = new TextEncoder().encode('tile-data');
    expect(crc32(data1)).toBe(crc32Slow(data1));

    const blob = createZip([
      { name: 'a/r1c1.png', data: data1 },
      { name: 'a/r1c2.png', data: data2 },
    ]);
    expect(blob.type).toBe('application/zip');
    const buf = new Uint8Array(await blob.arrayBuffer());
    const dv = new DataView(buf.buffer);

    // first local header
    expect(dv.getUint32(0, true)).toBe(0x04034b50);
    expect(dv.getUint16(8, true)).toBe(0); // STORE
    expect(dv.getUint32(14, true)).toBe(crc32Slow(data1));
    expect(dv.getUint32(18, true)).toBe(data1.length);
    expect(new TextDecoder().decode(buf.slice(30, 30 + 'a/r1c1.png'.length))).toBe('a/r1c1.png');
    const firstDataStart = 30 + 'a/r1c1.png'.length;
    expect(new TextDecoder().decode(buf.slice(firstDataStart, firstDataStart + data1.length))).toBe('hello world');

    // EOCD at the end
    const eocd = buf.length - 22;
    expect(dv.getUint32(eocd, true)).toBe(0x06054b50);
    expect(dv.getUint16(eocd + 8, true)).toBe(2);
    expect(dv.getUint16(eocd + 10, true)).toBe(2);
    const cdOffset = dv.getUint32(eocd + 16, true);
    const cdSize = dv.getUint32(eocd + 12, true);
    expect(cdOffset + cdSize).toBe(eocd);
    expect(dv.getUint32(cdOffset, true)).toBe(0x02014b50);
  });
});

describe('assertImageLimits', () => {
  const fakeFile = (size: number) => ({ size }) as File;

  it('accepts normal images', () => {
    expect(() => assertImageLimits(fakeFile(1024), 4000, 3000)).not.toThrow();
  });

  it('rejects oversized files and dimensions with clear errors', () => {
    expect(() => assertImageLimits(fakeFile(MAX_IMAGE_FILE_BYTES + 1), 100, 100)).toThrow(/File too large/);
    expect(() => assertImageLimits(fakeFile(1024), 10000, 10000)).toThrow(/40 megapixels/);
    expect(10000 * 10000).toBeGreaterThan(MAX_IMAGE_PIXELS);
  });
});
