export async function runPdfMergeWorker(buffers: ArrayBuffer[], onProgress?: (i: number, total: number) => void): Promise<ArrayBuffer> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('../workers/pdfMerge.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<any>) => {
      const d = e.data;
      if (d.kind === 'progress') onProgress?.(d.i, d.total);
      else if (d.kind === 'done') { worker.terminate(); resolve(d.bytes as ArrayBuffer); }
      else if (d.kind === 'error') { worker.terminate(); reject(new Error(d.error)); }
    };
    worker.onerror = (e) => { worker.terminate(); reject(new Error(e.message || 'PDF merge worker failed')); };
    worker.postMessage(buffers, buffers);
  });
}
