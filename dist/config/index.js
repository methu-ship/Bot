import { configSchema } from './schema.js';
function parseWalletSecret(raw) {
    try {
        if (raw.trim().startsWith('[')) {
            const arr = JSON.parse(raw);
            return Uint8Array.from(arr);
        }
    }
    catch {
        // fall through to base58
    }
    // Try base58
    const { default: bs58 } = await import('bs58');
    return bs58.decode(raw);
}
export async function loadConfig() {
    const env = {
        SOLANA_RPC_URL: process.env.SOLANA_RPC_URL,
        SOLANA_WS_URL: process.env.SOLANA_WS_URL,
        WALLET_SECRET_KEY: process.env.WALLET_SECRET_KEY,
        COMMITMENT: process.env.COMMITMENT,
        LOG_LEVEL: process.env.LOG_LEVEL,
        GOLD_URL: process.env.GOLD_URL,
        GOLD_API_KEY: process.env.GOLD_API_KEY,
        MIN_LIQ_USD: process.env.MIN_LIQ_USD,
        MAX_BUY_SOL: process.env.MAX_BUY_SOL,
        SLIPPAGE_BPS: process.env.SLIPPAGE_BPS,
        AUTO_SELL: process.env.AUTO_SELL,
        TAKE_PROFIT_X: process.env.TAKE_PROFIT_X,
        STOP_LOSS_X: process.env.STOP_LOSS_X,
    };
    const parsed = configSchema.safeParse(env);
    if (!parsed.success) {
        console.error(parsed.error.format());
        throw new Error('Invalid configuration');
    }
    const walletSecret = await parseWalletSecret(parsed.data.WALLET_SECRET_KEY);
    return { ...parsed.data, walletSecret };
}
//# sourceMappingURL=index.js.map