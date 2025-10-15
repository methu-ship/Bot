import { Connection, Keypair, PublicKey, clusterApiUrl, Commitment } from '@solana/web3.js';
export function createConnection(rpcUrl, commitment) {
    return new Connection(rpcUrl, { commitment });
}
export function createKeypairFromSecret(secret) {
    return Keypair.fromSecretKey(secret);
}
export function toPubkey(address) {
    return new PublicKey(address);
}
//# sourceMappingURL=solana.js.map