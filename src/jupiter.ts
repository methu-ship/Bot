import { Connection, PublicKey, Transaction, VersionedTransaction } from '@solana/web3.js';
import { CONFIG } from './config.js';
import { loadWallet } from './wallet.js';

// Minimal Jupiter v6 quote+swap via API routes
// We avoid adding heavy SDK; use fetch to POST to quote/swap endpoints

export type SwapRequest = {
  inputMint: string;
  outputMint: string;
  amount: string; // in smallest units
  slippageBps: number;
  swapMode?: 'ExactIn' | 'ExactOut';
  onlyDirectRoutes?: boolean;
};

export async function getQuote(req: SwapRequest) {
  const params = new URLSearchParams({
    inputMint: req.inputMint,
    outputMint: req.outputMint,
    amount: req.amount,
    slippageBps: String(req.slippageBps),
    swapMode: req.swapMode ?? 'ExactIn',
    onlyDirectRoutes: String(req.onlyDirectRoutes ?? false),
    platformFeeBps: '0',
  });

  const url = `https://quote-api.jup.ag/v6/quote?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Quote failed: ${res.status} ${await res.text()}`);
  return res.json();
}

export async function swapExactIn(
  connection: Connection,
  inputMint: string,
  outputMint: string,
  amount: string,
): Promise<string> {
  const wallet = loadWallet();
  const quote = await getQuote({
    inputMint,
    outputMint,
    amount,
    slippageBps: CONFIG.SLIPPAGE_BPS,
  });

  const swapRes = await fetch('https://quote-api.jup.ag/v6/swap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      quoteResponse: quote,
      userPublicKey: wallet.publicKey.toBase58(),
      wrapAndUnwrapSol: true,
      dynamicComputeUnitLimit: true,
      useSharedAccounts: true,
    }),
  });

  if (!swapRes.ok) throw new Error(`Swap route failed: ${swapRes.status} ${await swapRes.text()}`);
  const swapJson = await swapRes.json();

  const swapTransactionBase64 = swapJson.swapTransaction as string;
  const txBuffer = Buffer.from(swapTransactionBase64, 'base64');
  const versionedTx = VersionedTransaction.deserialize(txBuffer);

  versionedTx.sign([wallet]);
  const sig = await connection.sendTransaction(versionedTx, { skipPreflight: true });
  await connection.confirmTransaction(sig, 'confirmed');
  return sig;
}
