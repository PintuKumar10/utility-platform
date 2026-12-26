import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { useLiveImagePreview } from '../hooks/useLiveImagePreview';
import { useLiveImageSplit } from '../hooks/useLiveImageSplit';
import { useLiveImageMultiInput } from '../hooks/useLiveImageMultiInput';
import { useMultiFileList } from '../hooks/useMultiFileList';
import ImagePreviewCard from '../components/ImagePreviewCard';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import ResultsGrid from '../components/ResultsGrid';
import { loadImage } from '../utils/image';
import type { OriginalImage, ProcessedImage } from '../hooks/useLiveImagePreview';
import type { ResultTile } from '../hooks/useLiveImageSplit';

vi.mock('../utils/image', () => ({
  loadImage: vi.fn(async (file: File) => ({ width: 200, height: 100, name: file.name }) as unknown as HTMLImageElement),
  canvasToBlob: vi.fn(async () => new Blob(['data'], { type: 'image/png' })),
}));

const makeFile = (name: string, size = 1000) =>
  new File([new Uint8Array(size)], name, { type: 'image/png', lastModified: 1 });

beforeEach(() => {
  vi.mocked(loadImage).mockClear();
});

describe('useMultiFileList', () => {
  it('adds, reorders, removes and clears files', () => {
    const { result } = renderHook(() => useMultiFileList());
    const a = makeFile('a.png'), b = makeFile('b.png'), c = makeFile('c.png');
    act(() => result.current.add([a, b, c]));
    expect(result.current.files.map(f => f.name)).toEqual(['a.png', 'b.png', 'c.png']);
    act(() => result.current.move(2, -1));
    expect(result.current.files.map(f => f.name)).toEqual(['a.png', 'c.png', 'b.png']);
    act(() => result.current.move(0, -1)); // no-op at boundary
    expect(result.current.files[0].name).toBe('a.png');
    act(() => result.current.remove(1));
    expect(result.current.files.map(f => f.name)).toEqual(['a.png', 'b.png']);
    act(() => result.current.clear());
    expect(result.current.files).toHaveLength(0);
  });
});

describe('useLiveImagePreview', () => {
  it('loads original and debounces processing, revoking previous result url on settings change', async () => {
    const revoke = vi.spyOn(URL, 'revokeObjectURL');
    const process = vi.fn(async () => ({ blob: new Blob(['out']), width: 150, height: 75 }));
    const file = makeFile('photo.png', 2000);
    const { result, rerender } = renderHook(
      ({ settings }) => useLiveImagePreview(file, settings, process, 10),
      { initialProps: { settings: { angle: 0 } } }
    );

    await waitFor(() => expect(result.current.result).not.toBeNull());
    expect(result.current.original).toMatchObject({ width: 200, height: 100, size: 2000 });
    expect(result.current.result).toMatchObject({ width: 150, height: 75 });
    expect(result.current.processing).toBe(false);
    const firstUrl = result.current.result!.url;
    expect(process).toHaveBeenCalledTimes(1);

    rerender({ settings: { angle: 90 } });
    await waitFor(() => expect(result.current.result?.url).not.toBe(firstUrl));
    expect(process).toHaveBeenCalledTimes(2);
    expect(revoke).toHaveBeenCalledWith(firstUrl);
  });

  it('surfaces processing errors without blanking the previous result', async () => {
    const process = vi.fn()
      .mockResolvedValueOnce({ blob: new Blob(['ok']), width: 200, height: 100 })
      .mockRejectedValueOnce(new Error('Boom'));
    const file = makeFile('a.png');
    const { result, rerender } = renderHook(
      ({ n }) => useLiveImagePreview(file, { n }, process, 10),
      { initialProps: { n: 1 } }
    );
    await waitFor(() => expect(result.current.result).not.toBeNull());
    rerender({ n: 2 });
    await waitFor(() => expect(result.current.error).toBe('Boom'));
    expect(result.current.result).not.toBeNull();
  });
});

describe('useLiveImageSplit', () => {
  it('returns N live tiles and replaces them on settings change', async () => {
    const revoke = vi.spyOn(URL, 'revokeObjectURL');
    const file = makeFile('grid.png');
    const split = vi.fn(async (_img, _file, s: { cols: number }) =>
      Array.from({ length: s.cols }, (_, i) => ({ blob: new Blob([`t${i}`]), label: `t${i}`, width: 100, height: 100 }))
    );
    const { result, rerender } = renderHook(
      ({ cols }) => useLiveImageSplit(file, { cols }, split, 10),
      { initialProps: { cols: 2 } }
    );
    await waitFor(() => expect(result.current.results).toHaveLength(2));
    expect(result.current.results[0].label).toBe('t0');
    const oldUrls = result.current.results.map(t => t.url);
    rerender({ cols: 3 });
    await waitFor(() => expect(result.current.results).toHaveLength(3));
    oldUrls.forEach(u => expect(revoke).toHaveBeenCalledWith(u));
  });
});

describe('useLiveImageMultiInput', () => {
  it('reprocesses when file order changes', async () => {
    const a = makeFile('a.png'), b = makeFile('b.png');
    const process = vi.fn(async (imgs: HTMLImageElement[]) => ({
      blob: new Blob([imgs.map(i => (i as unknown as { name: string }).name).join(',')]),
      width: 100, height: 100,
    }));
    const { result, rerender } = renderHook(
      ({ files }) => useLiveImageMultiInput(files, {}, process, 10),
      { initialProps: { files: [a, b] } }
    );
    await waitFor(() => expect(result.current.result).not.toBeNull());
    expect(process).toHaveBeenCalledTimes(1);
    rerender({ files: [b, a] });
    await waitFor(() => expect(process).toHaveBeenCalledTimes(2));
    expect(result.current.processing).toBe(false);
  });
});

describe('ImagePreviewCard + BeforeAfterSlider', () => {
  const original: OriginalImage = { url: 'blob:orig', width: 200, height: 100, size: 1000 };
  const result: ProcessedImage = { blob: new Blob(['1234567890']), url: 'blob:res', width: 100, height: 50 };

  it('toggles Result/Original/Compare and supports keyboard on the compare handle', () => {
    render(<ImagePreviewCard original={original} result={result} processing={false} error={null} downloadName="out.png" />);
    expect(screen.getByAltText('Processed result')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Result' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Original' }));
    expect(screen.getByAltText('Original image')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Original' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Compare' }));
    const slider = screen.getByRole('slider', { name: 'Comparison slider' });
    expect(slider).toHaveAttribute('aria-valuenow', '50');
    fireEvent.keyDown(slider, { key: 'ArrowRight' });
    expect(slider).toHaveAttribute('aria-valuenow', '55');
    fireEvent.keyDown(slider, { key: 'Home' });
    expect(slider).toHaveAttribute('aria-valuenow', '0');
    expect(screen.getByRole('button', { name: /Download/ })).toBeInTheDocument();
  });

  it('renders a standalone BeforeAfterSlider with corner labels', () => {
    render(<BeforeAfterSlider before="blob:a" after="blob:b" beforeAlt="Result" afterAlt="Original" />);
    expect(screen.getByText('Result')).toBeInTheDocument();
    expect(screen.getByText('Original')).toBeInTheDocument();
  });
});

describe('ResultsGrid', () => {
  const tiles: ResultTile[] = [
    { blob: new Blob(['a']), url: 'blob:1', label: 'r1c1', width: 100, height: 100 },
    { blob: new Blob(['b']), url: 'blob:2', label: 'r1c2', width: 100, height: 100 },
  ];

  it('renders tiles and a download-all action', () => {
    render(<ResultsGrid results={tiles} processing={false} error={null} downloadAllPrefix="split" />);
    expect(screen.getByText('2 results')).toBeInTheDocument();
    expect(screen.getByAltText('r1c1')).toBeInTheDocument();
    expect(screen.getByText('Download all (.zip)')).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Download r1c1' })).toHaveLength(2);
  });
});
