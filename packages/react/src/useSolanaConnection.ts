import { useMemo } from 'react';
import { getConnection } from '@sonner/core';

export function useSolanaConnection(url?: string) {
  // memoize to be edge/SSR friendly
  return useMemo(() => getConnection(url), [url]);
}
