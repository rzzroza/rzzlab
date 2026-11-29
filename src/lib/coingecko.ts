/**
 * CoinGecko free API — fallback when Binance is unavailable.
 * Optional: COINGECKO_API_KEY for higher limits.
 */

import type { LivePrice } from "./types";

const SYMBOL_TO_ID: Record<string, string> = {
  BTC: "bitcoin",
  ETH: "ethereum",
  SOL: "solana",
  BNB: "binancecoin",
  XRP: "ripple",
  ADA: "cardano",
  DOGE: "dogecoin",
  AVAX: "avalanche-2",
  DOT: "polkadot",
  LINK: "chainlink",
  MATIC: "matic-network",
  POL: "matic-network",
  TRX: "tron",
  LTC: "litecoin",
  BCH: "bitcoin-cash",
  UNI: "uniswap",
  ATOM: "cosmos",
  NEAR: "near",
  APT: "aptos",
  ARB: "arbitrum",
  OP: "optimism",
  SUI: "sui",
  PEPE: "pepe",
  SHIB: "shiba-inu",
  TON: "the-open-network",
  INJ: "injective-protocol",
  FIL: "filecoin",
  ICP: "internet-computer",
  AAVE: "aave",
  MKR: "maker",
};

const ID_TO_SYMBOL = Object.fromEntries(
  Object.entries(SYMBOL_TO_ID).map(([sym, id]) => [id, sym])
) as Record<string, string>;

function apiBase(): string {
  return process.env.COINGECKO_API_KEY
    ? "https://pro-api.coingecko.com/api/v3"
    : "https://api.coingecko.com/api/v3";
}

function headers(): HeadersInit {
  const h: HeadersInit = { Accept: "application/json" };
  const key = process.env.COINGECKO_API_KEY;
  if (key) h["x-cg-pro-api-key"] = key;
  return h;
}

export async function getLivePrices(
  symbols: string[]
): Promise<Record<string, LivePrice>> {
  const unique = [...new Set(symbols.map((s) => s.toUpperCase()))];
  const ids = unique
    .map((s) => SYMBOL_TO_ID[s])
    .filter(Boolean) as string[];

  if (ids.length === 0) return {};

  const url =
    `${apiBase()}/simple/price` +
    `?ids=${ids.join(",")}` +
    `&vs_currencies=usd` +
    `&include_24hr_change=true`;

  try {
    const res = await fetch(url, {
      headers: headers(),
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.error("[coingecko] HTTP", res.status, await res.text());
      return {};
    }

    const data = (await res.json()) as Record<
      string,
      { usd?: number; usd_24h_change?: number }
    >;

    const now = new Date().toISOString();
    const out: Record<string, LivePrice> = {};

    for (const [id, row] of Object.entries(data)) {
      const symbol = ID_TO_SYMBOL[id];
      if (!symbol || typeof row.usd !== "number") continue;
      out[symbol] = {
        symbol,
        price: row.usd,
        change24h:
          typeof row.usd_24h_change === "number" ? row.usd_24h_change : null,
        updatedAt: now,
        source: "coingecko",
      };
    }

    return out;
  } catch (err) {
    console.error("[coingecko] fetch failed:", err);
    return {};
  }
}
