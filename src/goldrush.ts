import WebSocket from 'ws';
import { CONFIG } from './config.js';
import { TokenListingEvent } from './types.js';

export type GoldrushSubscription = {
  method: string;
  params: Record<string, unknown>;
};

export class GoldrushClient {
  private ws?: WebSocket;
  private readonly url: string;

  constructor(url = CONFIG.GOLDUSH_WS) {
    this.url = url;
  }

  connect(onMessage: (e: TokenListingEvent) => void, onOpen?: () => void, onClose?: () => void) {
    this.ws = new WebSocket(this.url);

    this.ws.on('open', () => {
      onOpen?.();
    });

    this.ws.on('message', (data: WebSocket.RawData) => {
      try {
        const payload = JSON.parse(data.toString());
        // Normalize to our TokenListingEvent shape when relevant
        if (payload?.event === 'token_listing' || payload?.type === 'token_listing') {
          const evt: TokenListingEvent = {
            chain_id: 'solana',
            mint: payload.mint || payload.token || payload.token_address,
            program_id: payload.program_id,
            signer: payload.signer,
            tx_signature: payload.tx_signature,
          };
          onMessage(evt);
        }
      } catch (e) {
        console.error('Failed to parse Goldrush message', e);
      }
    });

    this.ws.on('close', () => {
      onClose?.();
      // simple reconnect
      setTimeout(() => this.connect(onMessage, onOpen, onClose), 1000);
    });

    this.ws.on('error', (err) => {
      console.error('Goldrush WS error', err);
    });
  }

  send(sub: GoldrushSubscription) {
    this.ws?.send(JSON.stringify(sub));
  }

  subscribeNewTokenListings() {
    // NOTE: The exact subscription payload depends on Goldrush's Solana stream API.
    // Replace with the correct method/params per their docs.
    this.send({
      method: 'subscribe',
      params: {
        chain_id: 'solana',
        stream: 'token_listings',
      },
    });
  }
}
