import { getConnection } from './wallet.js';
import { GoldrushClient } from './goldrush.js';
import { swapExactIn } from './jupiter.js';
import { CONFIG } from './config.js';

// Common quote mints on Solana
const SOL_MINT = 'So11111111111111111111111111111111111111112';

async function handleNewToken(mint: string) {
  const connection = getConnection();
  const inputMint = CONFIG.QUOTE_MINT === 'SOL' ? SOL_MINT : CONFIG.QUOTE_MINT;
  const outputMint = mint;

  try {
    console.log(`[snipe] Attempting buy: input=${inputMint} output=${outputMint} amount=${CONFIG.MAX_BUY_LAMPORTS}`);
    const sig = await swapExactIn(connection, inputMint, outputMint, CONFIG.MAX_BUY_LAMPORTS);
    console.log(`[snipe] Buy tx: https://solscan.io/tx/${sig}`);
  } catch (e) {
    console.error('[snipe] Buy failed', e);
  }
}

function main() {
  const goldrush = new GoldrushClient();
  goldrush.connect((evt) => {
    if (evt.chain_id === 'solana' && evt.mint) {
      void handleNewToken(evt.mint);
    }
  }, () => {
    console.log('Goldrush connected. Subscribing...');
    goldrush.subscribeNewTokenListings();
  });
}

main();
