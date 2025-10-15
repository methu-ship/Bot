import dotenv from 'dotenv';
dotenv.config();

import { RequiredEnv } from './types.js';

function requireEnv(name: keyof RequiredEnv): string {
  const value = process.env[name as string];
  if (!value || value.trim() === '') {
    throw new Error(`Missing required environment variable ${name}`);
  }
  return value;
}

export const CONFIG = {
  PRIVATE_KEY: requireEnv('PRIVATE_KEY'),
  RPC_URL: requireEnv('RPC_URL'),
  GOLDUSH_WS: requireEnv('GOLDUSH_WS'),
  QUOTE_MINT: requireEnv('QUOTE_MINT'),
  SLIPPAGE_BPS: Number(requireEnv('SLIPPAGE_BPS')),
  MAX_BUY_LAMPORTS: requireEnv('MAX_BUY_LAMPORTS'),
} as const satisfies RequiredEnv;
