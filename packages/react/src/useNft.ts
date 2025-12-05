import { useEffect, useState } from 'react';
import { readMetadata } from '@sonner/modules';

export function useNft(mint?: string, url?: string) {
  const [metadata, setMetadata] = useState<any | null>(null);
  useEffect(() => {
    if (!mint) return;
    let mounted = true;
    readMetadata(mint, url).then((m) => { if (mounted) setMetadata(m); }).catch(() => {});
    return () => { mounted = false; };
  }, [mint, url]);
  return { metadata };
}
