import { Connection, Keypair, PublicKey, Commitment } from '@solana/web3.js';
export declare function createConnection(rpcUrl: string, commitment: Commitment): Connection;
export declare function createKeypairFromSecret(secret: Uint8Array): Keypair;
export declare function toPubkey(address: string): PublicKey;
//# sourceMappingURL=solana.d.ts.map