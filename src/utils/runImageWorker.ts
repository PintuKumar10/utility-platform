export type FilterMsg =
  | { type: 'median'; width: number; height: number; data: ArrayBuffer }
  | { type: 'edge'; width: number; height: number; data: ArrayBuffer; threshold: number }
  | { type: 'sharpen'; width: number; height: number; data: ArrayBuffer; amount: number }
  | { type: 'posterize'; width: number; height: number; data: ArrayBuffer; levels: number };

/** Reusable worker for running image filters without blocking the main thread. */
export function createImageWorker() {
  const worker = new Worker(new URL('../workers/imageFilter.worker.ts', import.meta.url), { type: 'module' });
  let pending: {
    resolve: (data: ImageData) => void;
    reject: (err: Error) => void;
  } | null = null;

  worker.onmessage = (e: MessageEvent<{ data: ArrayBuffer; width: number; height: number }>) => {
    const cb = pending;
    pending = null;
    cb?.resolve(new ImageData(new Uint8ClampedArray(e.data.data), e.data.width, e.data.height));
  };
  worker.onerror = (e) => {
    const cb = pending;
    pending = null;
    cb?.reject(new Error(e.message || 'Worker failed'));
  };

  return {
    run(msg: FilterMsg): Promise<ImageData> {
      if (pending) return Promise.reject(new Error('Worker is busy'));
      return new Promise((resolve, reject) => {
        pending = { resolve, reject };
        worker.postMessage(msg, [msg.data]);
      });
    },
    terminate() { worker.terminate(); pending = null; },
  };
}

export function runImageWorker(msg: FilterMsg): Promise<ImageData> {
  const w = createImageWorker();
  return w.run(msg).finally(() => w.terminate());
}
