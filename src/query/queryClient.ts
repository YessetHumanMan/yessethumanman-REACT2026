import { QueryClient } from '@tanstack/react-query';

const DEFAULT_CACHE_TTL = 5 * 60 * 1000;

function getCacheTtl() {
  const value = Number(import.meta.env.VITE_QUERY_CACHE_TTL);

  return Number.isFinite(value) && value >= 0 ? value : DEFAULT_CACHE_TTL;
}

export const queryCacheTtl = getCacheTtl();

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: queryCacheTtl,
      gcTime: queryCacheTtl,
      retry: false,
    },
  },
});
