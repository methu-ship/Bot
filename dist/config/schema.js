import { z } from 'zod';
export const configSchema = z.object({
    SOLANA_RPC_URL: z.string().url().describe('HTTPS RPC endpoint for Solana, e.g. Helius/QuickNode'),
    SOLANA_WS_URL: z.string().url().describe('WSS endpoint for Solana websockets'),
    WALLET_SECRET_KEY: z.string().min(32).describe('Base58 or JSON array of secret key'),
    COMMITMENT: z.enum(['processed', 'confirmed', 'finalized']).default('processed'),
    LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
    GOLD_URL: z.string().url().describe('Goldrush Streaming API base WebSocket URL'),
    GOLD_API_KEY: z.string().min(1).describe('Goldrush API key for auth'),
    // Strategy params
    MIN_LIQ_USD: z.coerce.number().default(2000),
    MAX_BUY_SOL: z.coerce.number().default(0.5),
    SLIPPAGE_BPS: z.coerce.number().int().min(1).max(5000).default(500),
    AUTO_SELL: z.coerce.boolean().default(false),
    TAKE_PROFIT_X: z.coerce.number().default(2),
    STOP_LOSS_X: z.coerce.number().default(0.5),
});
//# sourceMappingURL=schema.js.map