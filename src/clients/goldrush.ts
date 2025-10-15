import WebSocket from 'ws';
import type pino from 'pino';

export type GoldrushClientOptions = {
  baseUrl: string; // e.g. wss://goldrush.dev/streams
  apiKey: string;
  minLiqUsd: number;
  onNewToken: (event: unknown) => Promise<void>;
  onError?: (err: unknown) => void;
  log: pino.Logger;
};

// NOTE: This is a minimal client scaffold. You will likely need to
// refine message types, auth handshake, and subscription payloads based
// on Goldrush Streaming API docs.

export async function startGoldrushClient(opts: GoldrushClientOptions): Promise<void> {
  const { baseUrl, apiKey, onNewToken, log } = opts;

  const url = new URL(baseUrl);
  // If auth via header is not supported by WS, include token in query if required by API
  url.searchParams.set('apiKey', apiKey);

  const ws = new WebSocket(url.toString());

  function send(json: unknown) {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(json));
    }
  }

  ws.on('open', () => {
    log.info('Goldrush WS connected');
    // Example subscription skeleton; adjust to match API
    // Subscribe to new token listings or liquidity events on Solana
    const subscribePayload = {
      jsonrpc: '2.0',
      id: 'sub-1',
      method: 'subscribe',
      params: {
        network: 'solana',
        channels: [
          // replace with the actual stream name for new token or liquidity events
          { name: 'tokens:new' },
          { name: 'liquidity:pool_updates' },
        ],
      },
    } as const;
    send(subscribePayload);
  });

  ws.on('message', async (data) => {
    try {
      const msg = JSON.parse(data.toString());
      // Shape messages to detect new token events or liquidity above threshold
      if (isNewTokenEvent(msg)) {
        await onNewToken(msg);
      }
    } catch (err) {
      log.error({ err }, 'Failed processing Goldrush message');
    }
  });

  ws.on('error', (err) => {
    opts.onError?.(err);
  });

  ws.on('close', (code, reason) => {
    log.warn({ code, reason: reason.toString() }, 'Goldrush WS closed');
    // Optional: reconnect strategy
  });
}

function isNewTokenEvent(_msg: any): boolean {
  // TODO: implement based on actual Goldrush streaming event payloads
  return false;
}
