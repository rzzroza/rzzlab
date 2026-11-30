/**
 * Unified live prices: Binance first (exchange), CoinGecko fallback.
 */

import { getBinancePrices } from "./binance";
import { getLivePrices as getCoinGeckoPrices } from "./coingecko";
import type { LivePrice } from "./types";

export type { LivePrice };

/**
 * Resolve live prices for trading symbols (BTC, ETH, …).
 * Prefer Binance spot USDT; fill gaps from CoinGecko.
 */
export async function getLivePrices(
  symbols: string[]
): Promise<Record<string, LivePrice>> {
  const unique = Array.from(new Set(symbols.map((s) => s.toUpperCase())));
  if (unique.length === 0) return {};

  const binance = await getBinancePrices(unique);
  const missing = unique.filter((s) => !binance[s]);

  if (missing.length === 0) return binance;

  const gecko = await getCoinGeckoPrices(missing);
  // tag source if missing
  for (const [k, v] of Object.entries(gecko)) {
    if (!v.source) gecko[k] = { ...v, source: "coingecko" };
  }

  return { ...gecko, ...binance };
}
