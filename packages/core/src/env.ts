import dotenv from 'dotenv';
import { resolve } from 'path';

dotenv.config({ path: resolve(process.cwd(), '.env') });

/** Read environment variables with simple helpers. */
export const env = {
  SOLANA_RPC: process.env.SOLANA_RPC ?? 'https://api.mainnet-beta.solana.com',
  NETWORK: process.env.NETWORK ?? 'mainnet-beta'
};
