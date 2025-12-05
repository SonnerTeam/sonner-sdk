import { useEffect, useState } from 'react';
import { RpcClient } from '@sonner/core';

export function useBalance(pubkey?: string, url?: string) {
  const [balance, setBalance] = useState<number | null>(null);

  useEffect(() => {
    if (!pubkey) return;
    let mounted = true;
    const client = new RpcClient(url);
    client.getBalance(pubkey).then((b) => {
      if (mounted) setBalance(b);
    }).catch(() => {});
    return () => { mounted = false; };
  }, [pubkey, url]);

  return { balance };
}
