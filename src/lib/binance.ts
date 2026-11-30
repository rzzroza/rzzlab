/**
 * Binance public market data — no API key required.
 * Endpoint: /api/v3/ticker/24hr
 * Cache 15s (exchange prices move fast).
 * If Binance is blocked/unavailable, caller should fall back to CoinGecko.
 */

import type { LivePrice } from "./types";

/** Base asset → Binance USDT pair */
function toPair(symbol: string): string {
  return `${symbol.toUpperCase()}USDT`;
}

function pairToSymbol(pair: string): string {
  return pair.replace(/USDT$/i, "").toUpperCase();
}

const BASE =
  process.env.BINANCE_API_BASE?.replace(/\/$/, "") ||
  "https://api.binance.com";

/**
 * Fetch live USDT prices from Binance spot.
 * Returns empty object on failure (geo-block, network, rate limit).
 */
export async function getBinancePrices(
  symbols: string[]
): Promise<Record<string, LivePrice>> {
  const unique = Array.from(new Set(symbols.map((s) => s.toUpperCase())));
  if (unique.length === 0) return {};

  const pairs = unique.map(toPair);
  // Binance expects JSON array in query: symbols=["BTCUSDT","ETHUSDT"]
  const symbolsParam = encodeURIComponent(JSON.stringify(pairs));
  const url = `${BASE}/api/v3/ticker/24hr?symbols=${symbolsParam}`;

  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      next: { revalidate: 15 },
    });

    if (!res.ok) {
      console.error("[binance] HTTP", res.status, await res.text());
      return {};
    }

    const data = (await res.json()) as Array<{
      symbol: string;
      lastPrice: string;
      priceChangePercent: string;
    }>;

    if (!Array.isArray(data)) {
      console.error("[binance] unexpected payload");
      return {};
    }

    const now = new Date().toISOString();
    const out: Record<string, LivePrice> = {};

    for (const row of data) {
      const sym = pairToSymbol(row.symbol);
      const price = parseFloat(row.lastPrice);
      const change24h = parseFloat(row.priceChangePercent);
      if (!Number.isFinite(price)) continue;
      out[sym] = {
        symbol: sym,
        price,
        change24h: Number.isFinite(change24h) ? change24h : null,
        updatedAt: now,
        source: "binance",
      };
    }

    return out;
  } catch (err) {
    console.error("[binance] fetch failed:", err);
    return {};
  }
}
