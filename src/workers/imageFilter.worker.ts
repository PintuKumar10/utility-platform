type Msg =
  | { type: 'median'; width: number; height: number; data: ArrayBuffer }
  | { type: 'edge'; width: number; height: number; data: ArrayBuffer; threshold: number }
  | { type: 'sharpen'; width: number; height: number; data: ArrayBuffer; amount: number }
  | { type: 'posterize'; width: number; height: number; data: ArrayBuffer; levels: number };

self.onmessage = (e: MessageEvent<Msg>) => {
  const msg = e.data;
  const src = new Uint8ClampedArray(msg.data);
  const w = msg.width, h = msg.height;
  const dst = new Uint8ClampedArray(src.length);

  if (msg.type === 'median') {
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        for (let ch = 0; ch < 3; ch++) {
          const vals: number[] = [];
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++)
              vals.push(src[((y + dy) * w + (x + dx)) * 4 + ch]);
          vals.sort((a, b) => a - b);
          dst[(y * w + x) * 4 + ch] = vals[4];
        }
        dst[(y * w + x) * 4 + 3] = src[(y * w + x) * 4 + 3];
      }
    }
  } else if (msg.type === 'edge') {
    const gray = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const p = i * 4;
      gray[i] = 0.299 * src[p] + 0.587 * src[p + 1] + 0.114 * src[p + 2];
    }
    const threshold = msg.threshold;
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        const gx =
          -gray[(y - 1) * w + (x - 1)] + gray[(y - 1) * w + (x + 1)]
          - 2 * gray[y * w + (x - 1)] + 2 * gray[y * w + (x + 1)]
          - gray[(y + 1) * w + (x - 1)] + gray[(y + 1) * w + (x + 1)];
        const gy =
          -gray[(y - 1) * w + (x - 1)] - 2 * gray[(y - 1) * w + x] - gray[(y - 1) * w + (x + 1)]
          + gray[(y + 1) * w + (x - 1)] + 2 * gray[(y + 1) * w + x] + gray[(y + 1) * w + (x + 1)];
        const mag = Math.sqrt(gx * gx + gy * gy);
        const v = mag > threshold ? 255 : 0;
        const p = i * 4;
        dst[p] = dst[p + 1] = dst[p + 2] = v;
        dst[p + 3] = 255;
      }
    }
  } else if (msg.type === 'sharpen') {
    const a = msg.amount;
    dst.set(src);
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        for (let ch = 0; ch < 3; ch++) {
          const idx = (y * w + x) * 4 + ch;
          const up = ((y - 1) * w + x) * 4 + ch;
          const dn = ((y + 1) * w + x) * 4 + ch;
          const lt = (y * w + x - 1) * 4 + ch;
          const rt = (y * w + x + 1) * 4 + ch;
          const v = src[idx] * (1 + 4 * a) - src[up] * a - src[dn] * a - src[lt] * a - src[rt] * a;
          dst[idx] = Math.max(0, Math.min(255, v));
        }
        dst[(y * w + x) * 4 + 3] = src[(y * w + x) * 4 + 3];
      }
    }
  } else if (msg.type === 'posterize') {
    const step = 255 / Math.max(1, msg.levels - 1);
    dst.set(src);
    for (let i = 0; i < dst.length; i += 4) {
      for (let ch = 0; ch < 3; ch++) {
        dst[i + ch] = Math.round(Math.round(src[i + ch] / step) * step);
      }
    }
  }

  (self as any).postMessage({ data: dst.buffer, width: w, height: h }, [dst.buffer]);
};
