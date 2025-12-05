import type { Transaction } from '@solana/web3.js';
import { getConnection } from '@sonner/core';

/** Bundled transaction executor - signs and sends a batch of transactions */
export class BundledExecutor {
  constructor(public url?: string) {}

  async send(tx: Transaction, signer?: { signTransaction(tx: Transaction): Promise<Transaction> }) {
    const conn = getConnection(this.url);
    const signed = signer ? await signer.signTransaction(tx) : tx;
    const raw = signed.serialize();
    return conn.sendRawTransaction(raw);
  }
}
