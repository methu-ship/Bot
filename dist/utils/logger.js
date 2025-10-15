import pino from 'pino';
export function createLogger(level = 'info') {
    return pino({
        level,
        base: undefined,
        transport: process.env.NODE_ENV !== 'production' ? { target: 'pino-pretty', options: { colorize: true } } : undefined,
    });
}
//# sourceMappingURL=logger.js.map