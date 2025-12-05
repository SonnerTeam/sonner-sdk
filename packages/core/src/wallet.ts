import type { PublicKey } from '@solana/web3.js';

/** Wallet adapter interface exposed by packages */
export interface WalletAdapter {
  publicKey?: PublicKey | null;
  connect(): Promise<void>;
  disconnect(): Promise<void>;
  signTransaction(data: Uint8Array): Promise<Uint8Array>;
}
