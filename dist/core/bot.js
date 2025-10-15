import { loadConfig } from '../config/index.js';
import { createLogger } from '../utils/logger.js';
import { createConnection, createKeypairFromSecret } from '../utils/solana.js';
import { startGoldrushClient } from '../clients/goldrush.js';
import { createBasicStrategy } from '../strategies/basic.js';
export async function startBot() {
    const cfg = await loadConfig();
    const logger = createLogger(cfg.LOG_LEVEL);
    const connection = createConnection(cfg.SOLANA_RPC_URL, cfg.COMMITMENT);
    const wallet = createKeypairFromSecret(cfg.walletSecret);
    logger.info({ pubkey: wallet.publicKey.toBase58() }, 'Wallet loaded');
    const strategy = createBasicStrategy({ minLiquidityUsd: cfg.MIN_LIQ_USD, maxBuySol: cfg.MAX_BUY_SOL, slippageBps: cfg.SLIPPAGE_BPS }, { connection, wallet, log: logger });
    await startGoldrushClient({
        baseUrl: cfg.GOLD_URL,
        apiKey: cfg.GOLD_API_KEY,
        minLiqUsd: cfg.MIN_LIQ_USD,
        onNewToken: async (event) => {
            logger.info({ event }, 'New token detected');
            // Route to strategy
            await strategy.maybeBuy(event);
        },
        onError: (err) => logger.error({ err }, 'Goldrush stream error'),
        log: logger,
    });
}
//# sourceMappingURL=bot.js.map