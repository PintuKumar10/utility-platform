import { canvasToBlob, loadImage } from './image';
import { runImageWorker, type FilterMsg } from './runImageWorker';

export const MAX_EXPORT_DIM = 8000;
export const MAX_EXPORT_PIXELS = 24_000_000; // 24 megapixels

export type FilterKind = 'sharpen' | 'median' | 'edge';
export interface FilterSettings {
  amount?: number;
  threshold?: number;
}

export async function exportFullResFilter(file: File, kind: FilterKind, settings: FilterSettings = {}): Promise<Blob> {
  const img = await loadImage(file);
  const w = img.width;
  const h = img.height;
  if (Math.max(w, h) > MAX_EXPORT_DIM || w * h > MAX_EXPORT_PIXELS) {
    throw new Error(
      `Full-resolution export supports up to ${MAX_EXPORT_DIM}px per side / 24 MP (` +
      `this image is ${w}×${h}). Use the downscaled preview download instead.`
    );
  }

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(img, 0, 0);
  const src = ctx.getImageData(0, 0, w, h);
  const data = src.data.buffer.slice(0);

  const msg: FilterMsg = kind === 'sharpen'
    ? { type: 'sharpen', data, width: w, height: h, amount: settings.amount ?? 1 }
    : kind === 'edge'
      ? { type: 'edge', data, width: w, height: h, threshold: settings.threshold ?? 100 }
      : { type: 'median', data, width: w, height: h };

  const out = await runImageWorker(msg);
  ctx.putImageData(out, 0, 0);
  return canvasToBlob(canvas, 'image/png');
}
