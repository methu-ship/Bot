import { Connection, PublicKey, Keypair, VersionedTransaction } from '@solana/web3.js';
import { createJupiterApiClient, QuoteGetRequest } from '@jup-ag/api';

export type JupiterSwapOptions = {
  connection: Connection;
  wallet: Keypair;
  inputMint: string; // SOL (wrapped) or other
  outputMint: string; // target token mint
  amountInLamports: bigint;
  slippageBps: number;
};

export async function executeSwap(opts: JupiterSwapOptions): Promise<string> {
  const jup = createJupiterApiClient();

  const quoteReq: QuoteGetRequest = {
    inputMint: opts.inputMint,
    outputMint: opts.outputMint,
    amount: Number(opts.amountInLamports),
    slippageBps: opts.slippageBps,
    onlyDirectRoutes: false,
    asLegacyTransaction: false,
  };

  const quote = await jup.quoteGet(quoteReq);
  if (!quote || !quote.data[0]) {
    throw new Error('No route found');
  }

  const { swapTransaction } = await jup.swapPost({
    swapRequest: {
      quoteResponse: quote.data[0],
      userPublicKey: opts.wallet.publicKey.toBase58(),
      dynamicComputeUnitLimit: true,
      prioritizationFeeLamports: 'auto',
    },
  });

  const swapTxBuf = Buffer.from(swapTransaction, 'base64');
  const tx = VersionedTransaction.deserialize(swapTxBuf);
  tx.sign([opts.wallet]);
  const sig = await opts.connection.sendTransaction(tx, { skipPreflight: true, maxRetries: 3 });
  return sig;
}
