import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll, vi } from 'vitest';
import { expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);

// Cleanup after each test case
afterEach(() => {
  cleanup();
});

// Mock framer-motion to avoid animation issues in tests
beforeAll(() => {
  vi.mock('framer-motion', () => ({
    motion: {
      div: 'div',
    },
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  }));

  // Mock @use-gesture/react
  vi.mock('@use-gesture/react', () => ({
    useDrag: () => () => ({}),
  }));
});

// Mock ResizeObserver
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));

// Mock IntersectionObserver
global.IntersectionObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn(),
}));
