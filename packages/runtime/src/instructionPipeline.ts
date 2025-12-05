import type { TransactionInstruction } from '@solana/web3.js';

/** Instruction pipeline - transforms, validates and orders instructions. */
export type InstructionTransform = (ix: TransactionInstruction) => Promise<TransactionInstruction> | TransactionInstruction;

export class InstructionPipeline {
  private transforms: InstructionTransform[] = [];

  use(transform: InstructionTransform) {
    this.transforms.push(transform);
    return this;
  }

  async run(instructions: TransactionInstruction[]) {
    const out: TransactionInstruction[] = [];
    for (const ix of instructions) {
      let current = ix;
      for (const t of this.transforms) {
        // allow transforms to return sync/async
        // eslint-disable-next-line no-await-in-loop
        current = await t(current);
      }
      out.push(current);
    }
    return out;
  }
}
