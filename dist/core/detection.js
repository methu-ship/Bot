export function createDetector(cfg, log) {
    return {
        shouldBuy(event) {
            if (event.initialLiquidityUsd !== undefined && event.initialLiquidityUsd < cfg.minLiquidityUsd) {
                log.debug({ liq: event.initialLiquidityUsd }, 'Below min liquidity');
                return false;
            }
            return true;
        },
    };
}
//# sourceMappingURL=detection.js.map