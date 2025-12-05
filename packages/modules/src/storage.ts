import { PublicKey } from '@solana/web3.js';

/** PDA storage helper - placeholder for on-chain PDA read/write helpers. */
export function derivePda(seed: string, programId: PublicKey) {
  // lightweight deterministic derivation imitation - real code should use PublicKey.findProgramAddress
  return `${programId.toBase58()}:${seed}`;
}
