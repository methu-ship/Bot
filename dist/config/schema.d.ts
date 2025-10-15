import { z } from 'zod';
export declare const configSchema: z.ZodObject<{
    SOLANA_RPC_URL: z.ZodString;
    SOLANA_WS_URL: z.ZodString;
    WALLET_SECRET_KEY: z.ZodString;
    COMMITMENT: z.ZodDefault<z.ZodEnum<{
        processed: "processed";
        confirmed: "confirmed";
        finalized: "finalized";
    }>>;
    LOG_LEVEL: z.ZodDefault<z.ZodEnum<{
        error: "error";
        debug: "debug";
        info: "info";
        warn: "warn";
    }>>;
    GOLD_URL: z.ZodString;
    GOLD_API_KEY: z.ZodString;
    MIN_LIQ_USD: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    MAX_BUY_SOL: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    SLIPPAGE_BPS: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    AUTO_SELL: z.ZodDefault<z.ZodCoercedBoolean<unknown>>;
    TAKE_PROFIT_X: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    STOP_LOSS_X: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export type AppConfig = z.infer<typeof configSchema>;
//# sourceMappingURL=schema.d.ts.map