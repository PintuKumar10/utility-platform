import { canvasToBlob, loadImage } from './image';
import { createImageWorker, type FilterMsg } from './runImageWorker';

export const TILE_SIZE = 1024; // 1024×1024 RGBA = 4 MB per worker message
const HALO = 1; // 1px overlap for 3×3 neighborhood kernels

export type FilterKind = 'sharpen' | 'median' | 'edge' | 'posterize';
export interface FilterSettings {
  amount?: number;
  threshold?: number;
  levels?: number;
}

function filterMessage(kind: FilterKind, settings: FilterSettings, data: ArrayBuffer, width: number, height: number): FilterMsg {
  switch (kind) {
    case 'sharpen': return { type: 'sharpen', data, width, height, amount: settings.amount ?? 1 };
    case 'edge': return { type: 'edge', data, width, height, threshold: settings.threshold ?? 100 };
    case 'posterize': return { type: 'posterize', data, width, height, levels: settings.levels ?? 5 };
    default: return { type: 'median', data, width, height };
  }
}

/** Extract the interior (halo-free) pixels from a worker-processed tile. */
export function cropTileHalo(tile: ImageData, tw: number, th: number, offsetX: number, offsetY: number): ImageData {
  const out = new ImageData(tw, th);
  const rowBytes = tw * 4;
  for (let y = 0; y < th; y++) {
    const start = ((y + offsetY) * tile.width + offsetX) * 4;
    out.data.set(tile.data.subarray(start, start + rowBytes), y * rowBytes);
  }
  return out;
}

/**
 * Process the original image in worker-backed tiles, avoiding a single huge
 * ImageData transfer. Bounded only by the global image load limits (50 MB / 40 MP).
 */
export async function exportFullResFilter(
  file: File,
  kind: FilterKind,
  settings: FilterSettings = {},
  onProgress?: (fraction: number) => void,
): Promise<Blob> {
  const img = await loadImage(file);
  const w = img.width, h = img.height;

  const source = document.createElement('canvas');
  source.width = w; source.height = h;
  source.getContext('2d')!.drawImage(img, 0, 0);

  const output = document.createElement('canvas');
  output.width = w; output.height = h;
  const outCtx = output.getContext('2d')!;

  const worker = createImageWorker();
  try {
    const total = Math.ceil(w / TILE_SIZE) * Math.ceil(h / TILE_SIZE);
    let done = 0;
    for (let ty = 0; ty < h; ty += TILE_SIZE) {
      for (let tx = 0; tx < w; tx += TILE_SIZE) {
        const tw = Math.min(TILE_SIZE, w - tx);
        const th = Math.min(TILE_SIZE, h - ty);
        const hx = Math.max(0, tx - HALO);
        const hy = Math.max(0, ty - HALO);
        const hw = Math.min(w, tx + tw + HALO) - hx;
        const hh = Math.min(h, ty + th + HALO) - hy;
        const src = source.getContext('2d')!.getImageData(hx, hy, hw, hh);
        const data = src.data.buffer.slice(0);
        const processed = await worker.run(filterMessage(kind, settings, data, hw, hh));
        outCtx.putImageData(cropTileHalo(processed, tw, th, tx - hx, ty - hy), tx, ty);
        onProgress?.(++done / total);
      }
    }
  } finally {
    worker.terminate();
  }
  return canvasToBlob(output, 'image/png');
}
