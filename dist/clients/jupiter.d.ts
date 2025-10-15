import { Connection, Keypair } from '@solana/web3.js';
export type JupiterSwapOptions = {
    connection: Connection;
    wallet: Keypair;
    inputMint: string;
    outputMint: string;
    amountInLamports: bigint;
    slippageBps: number;
};
export declare function executeSwap(opts: JupiterSwapOptions): Promise<string>;
//# sourceMappingURL=jupiter.d.ts.map