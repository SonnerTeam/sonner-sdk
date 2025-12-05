import { describe, it, expect } from 'vitest';
import { TransactionBuilder } from '../src/transactionBuilder';
import { SystemProgram } from '@solana/web3.js';

describe('TransactionBuilder', () => {
  it('builds a transaction with instructions', () => {
    const b = new TransactionBuilder();
    b.add(SystemProgram.transfer({ fromPubkey: undefined as any, toPubkey: undefined as any, lamports: 1 }));
    const tx = b.build();
    expect(tx.instructions.length).toBe(1);
  });
});
