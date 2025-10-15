import type pino from 'pino';
import { Connection, Keypair } from '@solana/web3.js';
import { type TokenEvent } from '../core/detection.js';
export type BasicStrategyConfig = {
    minLiquidityUsd: number;
    maxBuySol: number;
    slippageBps: number;
};
export declare function createBasicStrategy(cfg: BasicStrategyConfig, deps: {
    connection: Connection;
    wallet: Keypair;
    log: pino.Logger;
}): {
    maybeBuy: (event: TokenEvent) => Promise<void>;
};
//# sourceMappingURL=basic.d.ts.map