import { useEffect, useState } from 'react';
import { getBalance } from '@sonner/modules';

export function useToken(mint?: string, owner?: string, url?: string) {
  const [balance, setBalance] = useState<number | null>(null);
  useEffect(() => {
    if (!mint || !owner) return;
    let mounted = true;
    getBalance(mint, owner, url).then((b) => { if (mounted) setBalance(b as number); }).catch(() => {});
    return () => { mounted = false; };
  }, [mint, owner, url]);
  return { balance };
}
