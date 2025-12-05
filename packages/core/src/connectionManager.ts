import { Connection } from '@solana/web3.js';
import { env } from './env';
import { logger } from './logger';

/** Simple connection manager that caches Connection instances. */
const cache = new Map<string, Connection>();

export function getConnection(url?: string) {
  const rpc = url ?? env.SOLANA_RPC;
  if (cache.has(rpc)) return cache.get(rpc)!;
  logger.debug('Creating new Connection for', rpc);
  const conn = new Connection(rpc, 'confirmed');
  cache.set(rpc, conn);
  return conn;
}
