import { Connection, Keypair, PublicKey, clusterApiUrl, Commitment } from '@solana/web3.js';

export function createConnection(rpcUrl: string, commitment: Commitment) {
  return new Connection(rpcUrl, { commitment });
}

export function createKeypairFromSecret(secret: Uint8Array): Keypair {
  return Keypair.fromSecretKey(secret);
}

export function toPubkey(address: string): PublicKey {
  return new PublicKey(address);
}
