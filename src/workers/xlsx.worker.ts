type XlsxMsg =
  | { type: 'read-csv'; data: ArrayBuffer }
  | { type: 'json-xlsx'; data: string }
  | { type: 'aoa-xlsx'; data: string };

self.onmessage = async (e: MessageEvent<XlsxMsg>) => {
  try {
    const XLSX: any = await import('xlsx');
    const msg = e.data;
    if (msg.type === 'read-csv') {
      const wb = XLSX.read(msg.data, { type: 'array' });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      (self as unknown as Worker).postMessage({
        kind: 'done',
        csv: XLSX.utils.sheet_to_csv(sheet),
        sheet: wb.SheetNames[0],
      });
    } else {
      const rows = JSON.parse(msg.data);
      const ws = msg.type === 'json-xlsx' ? XLSX.utils.json_to_sheet(rows) : XLSX.utils.aoa_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
      const buf = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer;
      (self as unknown as Worker).postMessage({ kind: 'done', bytes: buf }, [buf]);
    }
  } catch (err: any) {
    (self as unknown as Worker).postMessage({ kind: 'error', error: err?.message || String(err) });
  }
};
