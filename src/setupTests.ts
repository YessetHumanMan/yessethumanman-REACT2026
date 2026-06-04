import '@testing-library/jest-dom/vitest';
import { afterEach, vi } from 'vitest';
import { useFormsStore } from './store/formsStore';

afterEach(() => {
  useFormsStore.getState().clearSubmissions();
  vi.restoreAllMocks();
});
