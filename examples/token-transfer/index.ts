import { PublicKey } from '@solana/web3.js';
import { getBalance } from '@sonner/modules';

async function main() {
  const owner = new PublicKey('11111111111111111111111111111111');
  const mint = 'So11111111111111111111111111111111111111112';
  const balance = await getBalance(mint, owner.toBase58());
  console.log('Token accounts count for owner:', balance);
}

main().catch((e) => { console.error(e); process.exit(1); });
