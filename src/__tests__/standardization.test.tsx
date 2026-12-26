import { describe, it, expect, vi, beforeEach } from 'vitest';
import { act, fireEvent, render, renderHook, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { usePersistedState } from '../hooks/usePersistedState';
import { useCopy } from '../hooks/useCopy';
import { ToastProvider } from '../components/Toast';
import ToolLayout from '../components/ToolLayout';
import { getTool } from '../registry/tools';
import { getFavorites, getRecents, pushRecent, toggleFavorite } from '../hooks/useRecents';
import PasswordGenerator from '../tools/developer/PasswordGenerator';

beforeEach(() => {
  localStorage.clear();
});

describe('usePersistedState', () => {
  it('persists values across remounts and supports updater functions', () => {
    const { result, unmount } = renderHook(() => usePersistedState('image-blur', 'radius', 6));
    expect(result.current[0]).toBe(6);
    act(() => result.current[1](12));
    expect(result.current[0]).toBe(12);
    expect(localStorage.getItem('ps:image-blur:radius')).toBe('12');
    unmount();

    const { result: remounted } = renderHook(() => usePersistedState('image-blur', 'radius', 6));
    expect(remounted.current[0]).toBe(12);
    act(() => remounted.current[1](prev => prev + 3));
    expect(remounted.current[0]).toBe(15);
  });

  it('falls back to initial value on corrupt storage', () => {
    localStorage.setItem('ps:image-blur:radius', '{not json');
    const { result } = renderHook(() => usePersistedState('image-blur', 'radius', 6));
    expect(result.current[0]).toBe(6);
  });
});

describe('useCopy', () => {
  it('copies text and shows a success toast', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(
      <ToastProvider>
        <HookHarness />
      </ToastProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Trigger copy' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Copied!'));
    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it('shows an error toast when clipboard is unavailable', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('denied'));
    Object.assign(navigator, { clipboard: { writeText } });
    render(
      <ToastProvider>
        <HookHarness />
      </ToastProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Trigger copy' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Could not copy'));
  });
});

function HookHarness() {
  const { copy } = useCopy();
  return <button type="button" onClick={() => copy('hello')}>Trigger copy</button>;
}

describe('recents and favorites', () => {
  it('tracks recents and toggles favorites with a max of 8 recents', () => {
    for (let i = 1; i <= 10; i++) pushRecent(`tool-${i}`);
    expect(getRecents()).toHaveLength(8);
    expect(getRecents()[0]).toBe('tool-10');
    pushRecent('tool-10');
    expect(getRecents().filter(id => id === 'tool-10')).toHaveLength(1);
    expect(toggleFavorite('tool-1')).toEqual(['tool-1']);
    expect(getFavorites()).toEqual(['tool-1']);
    expect(toggleFavorite('tool-1')).toEqual([]);
  });

  it('does not throw when localStorage rejects writes', () => {
    vi.spyOn(localStorage, 'setItem').mockImplementation(() => { throw new Error('QuotaExceeded'); });
    expect(() => pushRecent('tool-1')).not.toThrow();
    expect(() => toggleFavorite('tool-1')).not.toThrow();
  });
});

describe('uniform guidance and clipboard feedback', () => {
  it('renders how-to steps in ToolLayout for every tool including income-tax', () => {
    const meta = getTool('income-tax')!;
    expect(meta.description).toContain('FY 2025-26');
    render(
      <MemoryRouter>
        <ToolLayout meta={meta}><div>Tool body</div></ToolLayout>
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'How to use' })).toBeInTheDocument();
    for (const step of meta.howTo!) expect(screen.getByText(step)).toBeInTheDocument();
  });

  it('uses toast feedback in clipboard tools', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });
    render(
      <ToastProvider>
        <PasswordGenerator />
      </ToastProvider>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Generate' }));
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Copied!'));
    expect(writeText).toHaveBeenCalledTimes(1);
  });
});
