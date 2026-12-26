import { useState } from 'react';
import FileDropzone from '../../components/FileDropzone';

export default function PdfMetadataViewer() {
  const [meta, setMeta] = useState<[string, string][] | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const load = async (files: File[]) => {
    setErr(null); setMeta(null);
    try {
      const { PDFDocument } = await import('pdf-lib');
      const pdf = await PDFDocument.load(await files[0].arrayBuffer());
      setMeta([
        ['Page count', String(pdf.getPageCount())],
        ['Title', pdf.getTitle() || '(none)'],
        ['Author', pdf.getAuthor() || '(none)'],
        ['Subject', pdf.getSubject() || '(none)'],
        ['Creator', pdf.getCreator() || '(none)'],
        ['Producer', pdf.getProducer() || '(none)'],
        ['Creation date', pdf.getCreationDate()?.toString() || '(none)'],
        ['Modification date', pdf.getModificationDate()?.toString() || '(none)'],
      ]);
    } catch (e) { setErr((e as Error).message); }
  };

  return (
    <div className="space-y-4">
      <FileDropzone accept="application/pdf" onFiles={load} label="Drop a PDF to view metadata" />
      {err && <p className="text-red-600 text-sm">{err}</p>}
      {meta && (
        <table className="w-full text-sm">
          <tbody>
            {meta.map(([k, v]) => (
              <tr key={k} className="border-b border-slate-200 dark:border-slate-700">
                <td className="py-2 font-medium w-1/3">{k}</td>
                <td className="py-2 text-slate-600 dark:text-slate-400 break-all">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
