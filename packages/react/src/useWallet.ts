import { useEffect, useState } from 'react';
import type { WalletAdapter } from '@sonner/core';

export function useWallet(adapter?: WalletAdapter | null) {
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!adapter) return;
    let mounted = true;
    adapter.connect().then(() => {
      if (mounted) setConnected(true);
    }).catch(() => {});
    return () => { mounted = false; };
  }, [adapter]);

  return { adapter, connected };
}
