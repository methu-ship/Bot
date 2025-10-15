import { Connection, Keypair, LAMPORTS_PER_SOL, PublicKey } from '@solana/web3.js';
import { createDetector } from '../core/detection.js';
import { executeSwap } from '../clients/jupiter.js';
export function createBasicStrategy(cfg, deps) {
    const detector = createDetector({ minLiquidityUsd: cfg.minLiquidityUsd }, deps.log);
    async function maybeBuy(event) {
        if (!detector.shouldBuy(event))
            return;
        const inputMint = 'So11111111111111111111111111111111111111112'; // WSOL
        const outputMint = new PublicKey(event.mint).toBase58();
        const amountInLamports = BigInt(Math.floor(cfg.maxBuySol * LAMPORTS_PER_SOL));
        deps.log.info({ outputMint, amountInLamports: amountInLamports.toString() }, 'Executing buy via Jupiter');
        const sig = await executeSwap({
            connection: deps.connection,
            wallet: deps.wallet,
            inputMint,
            outputMint,
            amountInLamports,
            slippageBps: cfg.slippageBps,
        });
        deps.log.info({ sig }, 'Buy submitted');
    }
    return { maybeBuy };
}
//# sourceMappingURL=basic.js.map