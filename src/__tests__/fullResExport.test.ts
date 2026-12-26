import { describe, it, expect, vi, beforeEach } from 'vitest';
import { cropTileHalo, exportFullResFilter, TILE_SIZE } from '../utils/fullResFilter';
import { loadImage, canvasToBlob } from '../utils/image';

const getImageData = vi.fn();
const putImageData = vi.fn();
const drawImage = vi.fn();

vi.mock('../utils/image', () => ({
  loadImage: vi.fn(),
  canvasToBlob: vi.fn(),
}));

vi.mock('../utils/runImageWorker', () => ({
  createImageWorker: () => ({
    run: vi.fn(async (msg: { data: ArrayBuffer; width: number; height: number }) =>
      new ImageData(new Uint8ClampedArray(msg.data), msg.width, msg.height)),
    terminate: vi.fn(),
  }),
}));

beforeEach(() => {
  vi.mocked(loadImage).mockResolvedValue({ width: 1044, height: 1034 } as HTMLImageElement);
  vi.mocked(canvasToBlob).mockResolvedValue(new Blob(['png'], { type: 'image/png' }));
  getImageData.mockReset();
  putImageData.mockReset();
  drawImage.mockReset();
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    drawImage,
    getImageData,
    putImageData,
  } as unknown as CanvasRenderingContext2D);
  getImageData.mockImplementation((_x: number, _y: number, w: number, h: number) =>
    new ImageData(new Uint8ClampedArray(w * h * 4), w, h));
});

describe('tiled full-resolution export', () => {
  it('crops halo pixels from worker tiles', () => {
    const tile = new ImageData(new Uint8ClampedArray(4 * 4 * 4), 4, 4);
    for (let i = 0; i < tile.data.length; i += 4) tile.data[i] = (i / 4) + 1;
    const cropped = cropTileHalo(tile, 2, 2, 1, 1);
    expect(cropped.width).toBe(2);
    expect(cropped.height).toBe(2);
    expect(cropped.data[0]).toBe(6); // tile pixel at (1, 1)
    expect(cropped.data[4]).toBe(7); // (2, 1)
  });

  it('exports images larger than the old 24 MP cap in halo-padded tiles', async () => {
    const file = new File(['x'], 'big.png', { type: 'image/png' });
    const progress: number[] = [];
    const blob = await exportFullResFilter(file, 'posterize', { levels: 5 }, p => progress.push(p));
    expect(blob.type).toBe('image/png');
    expect(progress[progress.length - 1]).toBe(1);
    // 2×2 tiles with a 1px halo at the interior tile boundaries.
    expect(getImageData).toHaveBeenCalledTimes(4);
    expect(getImageData).toHaveBeenCalledWith(TILE_SIZE - 1, TILE_SIZE - 1, 21, 11);
    expect(putImageData).toHaveBeenCalledTimes(4);
    const written = putImageData.mock.calls.reduce((sum, [img]: any[]) => sum + img.width * img.height, 0);
    expect(written).toBe((TILE_SIZE + 20) * (TILE_SIZE + 10));
  });
});
