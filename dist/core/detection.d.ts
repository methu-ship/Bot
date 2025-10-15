import type pino from 'pino';
export type TokenEvent = {
    mint: string;
    symbol?: string;
    name?: string;
    initialLiquidityUsd?: number;
};
export type DetectionConfig = {
    minLiquidityUsd: number;
};
export declare function createDetector(cfg: DetectionConfig, log: pino.Logger): {
    shouldBuy(event: TokenEvent): boolean;
};
//# sourceMappingURL=detection.d.ts.map