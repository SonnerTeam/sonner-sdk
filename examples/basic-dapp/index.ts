import { RpcClient, getConnection } from '@sonner/core';
import { Keypair, SystemProgram, Transaction } from '@solana/web3.js';

async function main() {
  const client = new RpcClient();
  const keypair = Keypair.generate();
  const balance = await client.getBalance(keypair.publicKey.toBase58());
  console.log('Balance:', balance);

  // build a simple transfer (this will fail on mainnet without funded accounts; example only)
  const tx = new Transaction().add(
    SystemProgram.transfer({ fromPubkey: keypair.publicKey, toPubkey: keypair.publicKey, lamports: 1 })
  );
  console.log('Built tx, sign & send with your wallet adapter in real app');
}

main().catch((e) => { console.error(e); process.exit(1); });
