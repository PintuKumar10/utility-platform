import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ImageToAvif from '../tools/image/ImageToAvif';
import SpeechToText from '../tools/text/SpeechToText';
import ImageAnnotation from '../tools/image/ImageAnnotation';
import { ToastProvider } from '../components/Toast';

beforeEach(() => {
  localStorage.clear();
  delete (window as any).SpeechRecognition;
  delete (window as any).webkitSpeechRecognition;
});

describe('browser-dependent tool fallbacks', () => {
  it('ImageToAvif offers a WebP fallback when AVIF encoding is unsupported', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation(cb =>
      cb?.(new Blob(['png'], { type: 'image/png' })));
    render(<MemoryRouter><ImageToAvif /></MemoryRouter>);
    const link = await screen.findByRole('link', { name: /Image Format Converter/ });
    expect(link).toHaveAttribute('href', '/tools/image-format-converter');
  });

  it('SpeechToText exposes a copy button and language selector when supported', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    (window as any).SpeechRecognition = class {
      onresult: any;
      onend: any;
      onerror: any;
      start() { this.onresult({ resultIndex: 0, results: [[{ transcript: 'hello world' }]] }); }
      stop() {}
    };
    render(<ToastProvider><SpeechToText /></ToastProvider>);
    fireEvent.click(screen.getByRole('button', { name: 'Start' }));
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Copied!'));
    expect(writeText).toHaveBeenCalledWith('hello world');
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'hi-IN' } });
    expect(localStorage.getItem('ps:speech-to-text:lang')).toBe('"hi-IN"');
  });

  it('SpeechToText explains browser support when the API is missing', () => {
    render(<SpeechToText />);
    expect(screen.getByText(/not supported in this browser/)).toBeInTheDocument();
  });
});

describe('ImageAnnotation standardizations', () => {
  it('persists label settings', async () => {
    render(<ImageAnnotation />);
    const fileInput = document.querySelector('input[type="file"]')!;
    fireEvent.change(fileInput, { target: { files: [new File(['x'], 'a.png', { type: 'image/png' })] } });
    const input = await screen.findByDisplayValue('Label');
    fireEvent.change(input, { target: { value: 'Sale' } });
    expect(localStorage.getItem('ps:image-annotation:text')).toBe('"Sale"');
    const color = document.querySelector('input[type="color"]')!;
    fireEvent.change(color, { target: { value: '#00ff00' } });
    expect(localStorage.getItem('ps:image-annotation:color')).toBe('"#00ff00"');
  });
});
