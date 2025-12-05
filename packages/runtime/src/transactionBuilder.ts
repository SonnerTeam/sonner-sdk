import type { Transaction, TransactionInstruction } from '@solana/web3.js';

/** High-performance transaction builder optimized for bundling */
export class TransactionBuilder {
  private instructions: TransactionInstruction[] = [];

  add(instruction: TransactionInstruction) {
    this.instructions.push(instruction);
    return this;
  }

  build(recentBlockhash?: string) : Transaction {
    const tx = new Transaction({ recentBlockhash });
    tx.add(...this.instructions);
    return tx;
  }

  clear() {
    this.instructions = [];
    return this;
  }
}
