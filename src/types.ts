export type RequiredEnv = {
  PRIVATE_KEY: string;
  RPC_URL: string;
  GOLDUSH_WS: string;
  QUOTE_MINT: string; // USDC or SOL mint to spend
  SLIPPAGE_BPS: number; // e.g. 100 = 1%
  MAX_BUY_LAMPORTS: string; // amount of SOL to spend in lamports or quote mint amount as string
};

export type TokenListingEvent = {
  // Simplified shape we care about from Goldrush Streaming
  chain_id: string; // 'solana'
  program_id?: string;
  mint: string; // token mint
  signer?: string;
  tx_signature?: string;
  // additional fields as needed
};
