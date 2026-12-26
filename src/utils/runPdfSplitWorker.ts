export async function runPdfSplitWorker(
  bytes: ArrayBuffer,
  start: number,
  end: number
): Promise<{ bytes: ArrayBuffer; count: number }> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('../workers/pdfSplit.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<any>) => {
      const d = e.data;
      if (d.kind === 'done') { worker.terminate(); resolve({ bytes: d.bytes, count: d.count }); }
      else if (d.kind === 'error') { worker.terminate(); reject(new Error(d.error)); }
    };
    worker.onerror = (e) => { worker.terminate(); reject(new Error(e.message || 'PDF split worker failed')); };
    worker.postMessage({ bytes, start, end }, [bytes]);
  });
}
