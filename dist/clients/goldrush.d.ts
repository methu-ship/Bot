import type pino from 'pino';
export type GoldrushClientOptions = {
    baseUrl: string;
    apiKey: string;
    minLiqUsd: number;
    onNewToken: (event: unknown) => Promise<void>;
    onError?: (err: unknown) => void;
    log: pino.Logger;
};
export declare function startGoldrushClient(opts: GoldrushClientOptions): Promise<void>;
//# sourceMappingURL=goldrush.d.ts.map