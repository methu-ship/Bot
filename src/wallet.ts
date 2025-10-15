import bs58 from 'bs58';
import { Connection, Keypair, PublicKey } from '@solana/web3.js';
import { CONFIG } from './config.js';

export function loadWallet(): Keypair {
  // PRIVATE_KEY can be base58 or comma-separated byte array
  const key = CONFIG.PRIVATE_KEY.trim();
  try {
    const secret = bs58.decode(key);
    return Keypair.fromSecretKey(secret);
  } catch {
    const bytes = key
      .replace('[', '')
      .replace(']', '')
      .split(',')
      .map((x) => Number(x.trim()));
    return Keypair.fromSecretKey(Uint8Array.from(bytes));
  }
}

export function getConnection(): Connection {
  return new Connection(CONFIG.RPC_URL, 'confirmed');
}

export function getPublicKey(): PublicKey {
  return loadWallet().publicKey;
}
