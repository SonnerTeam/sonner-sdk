import type { WalletAdapter } from '@sonner/core';

/** Basic wallet module that wraps an adapter. */
export function connect(adapter: WalletAdapter) {
  return adapter.connect();
}

export async function signAndSend(adapter: WalletAdapter, data: Uint8Array) {
  const signed = await adapter.signTransaction(data);
  // In a real world binding we'd send a raw tx; return the signed bytes for example purposes
  return signed;
}
