import type pino from 'pino';

export type TokenEvent = {
  mint: string;
  symbol?: string;
  name?: string;
  // Add more fields based on Goldrush payload
  initialLiquidityUsd?: number;
};

export type DetectionConfig = {
  minLiquidityUsd: number;
};

export function createDetector(cfg: DetectionConfig, log: pino.Logger) {
  return {
    shouldBuy(event: TokenEvent): boolean {
      if (event.initialLiquidityUsd !== undefined && event.initialLiquidityUsd < cfg.minLiquidityUsd) {
        log.debug({ liq: event.initialLiquidityUsd }, 'Below min liquidity');
        return false;
      }
      return true;
    },
  };
}
