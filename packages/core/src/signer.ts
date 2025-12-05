import type { Transaction } from '@solana/web3.js';

/** Generic signer interface used by the runtime */
export interface Signer {
  signTransaction(tx: Transaction): Promise<Transaction>;
}
