export type XlsxResult = { csv: string; sheet: string } | { bytes: ArrayBuffer };

export function runXlsxWorker(msg: { type: 'read-csv'; data: ArrayBuffer } | { type: 'json-xlsx' | 'aoa-xlsx'; data: string }): Promise<XlsxResult> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('../workers/xlsx.worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<any>) => {
      const d = e.data;
      if (d.kind === 'done') {
        worker.terminate();
        resolve(d.bytes ? { bytes: d.bytes as ArrayBuffer } : { csv: d.csv as string, sheet: d.sheet as string });
      } else if (d.kind === 'error') {
        worker.terminate();
        reject(new Error(d.error));
      }
    };
    worker.onerror = (e) => { worker.terminate(); reject(new Error(e.message || 'Spreadsheet worker failed')); };
    const transfer = msg.type === 'read-csv' ? [msg.data] : [];
    worker.postMessage(msg, transfer);
  });
}
