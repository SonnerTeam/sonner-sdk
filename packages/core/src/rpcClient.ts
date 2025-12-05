import { getConnection } from './connectionManager';
import { RpcError } from './errors';
import type { Commitment } from '@solana/web3.js';

/** Minimal RPC client wrapper around solana Connection */
export class RpcClient {
  constructor(public url?: string, public commitment: Commitment = 'confirmed') {}

  private connection = getConnection(this.url);

  async getBalance(pubkey: string) {
    try {
      return await this.connection.getBalance(pubkey as any, this.commitment);
    } catch (err) {
      throw new RpcError(String(err));
    }
  }

  async getAccountInfo(pubkey: string) {
    try {
      return await this.connection.getAccountInfo(pubkey as any, this.commitment);
    } catch (err) {
      throw new RpcError(String(err));
    }
  }
}
