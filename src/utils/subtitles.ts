const VTT_TIMESTAMP = /\d{1,2}:\d{2}(?::\d{2})?\.\d{3}/g;
const TIMING_LINE = /-->/;

/** Convert WebVTT to SRT, changing only timestamp separators (not punctuation in cue text). */
export function vttToSrt(vtt: string): string {
  const lines = vtt.replace(/\r\n?/g, '\n').replace(/^\uFEFF/, '').split('\n');
  if (/^WEBVTT(\s|$)/.test(lines[0])) lines.shift();
  const converted = lines.map(line =>
    TIMING_LINE.test(line) ? line.replace(VTT_TIMESTAMP, ts => ts.replace('.', ',')) : line,
  );
  const blocks = converted.join('\n').split(/\n\s*\n/).filter(b => b.trim());
  return blocks.map((b, i) => `${i + 1}\n${b.trim()}`).join('\n\n') + '\n';
}
