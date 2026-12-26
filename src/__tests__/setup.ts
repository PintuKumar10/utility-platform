import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

let blobCounter = 0;

if (!URL.createObjectURL) {
  URL.createObjectURL = vi.fn(() => `blob:mock-${++blobCounter}`);
  URL.revokeObjectURL = vi.fn();
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
