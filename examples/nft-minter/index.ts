import { mintNft } from '@sonner/modules';
import { Keypair } from '@solana/web3.js';

async function main() {
  const payer = Keypair.generate();
  const metadata = { name: 'Demo NFT', description: 'An example NFT minted by sonner SDK' };
  const res = await mintNft(undefined, payer.publicKey, metadata as any);
  console.log('Mint result:', res);
}

main().catch((e) => { console.error(e); process.exit(1); });
