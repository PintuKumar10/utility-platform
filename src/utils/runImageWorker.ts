export type FilterMsg =
  | { type: 'median'; width: number; height: number; data: ArrayBuffer }
  | { type: 'edge'; width: number; height: number; data: ArrayBuffer; threshold: number }
  | { type: 'sharpen'; width: number; height: number; data: ArrayBuffer; amount: number };

export function runImageWorker(msg: FilterMsg): Promise<ImageData> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('../workers/imageFilter.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<{ data: ArrayBuffer; width: number; height: number }>) => {
      worker.terminate();
      resolve(new ImageData(new Uint8ClampedArray(e.data.data), e.data.width, e.data.height));
    };
    worker.onerror = (e) => { worker.terminate(); reject(new Error(e.message || 'Worker failed')); };
    worker.postMessage(msg, [msg.data]);
  });
}
