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
  POL: "polygon-ecosystem-token",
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
  RENDER: "render-token",
  FET: "fetch-ai",
  TAO: "bittensor",
  KAS: "kaspa",
  TIA: "celestia",
  SEI: "sei-network",
  STX: "blockstack",
  IMX: "immutable-x",
  RUNE: "thorchain",
  FTM: "fantom",
  ALGO: "algorand",
  HBAR: "hedera-hashgraph",
  VET: "vechain",
  XLM: "stellar",
  ETC: "ethereum-classic",
  XMR: "monero",
  GRT: "the-graph",
  PYTH: "pyth-network",
  WLD: "worldcoin-wld",
  JUP: "jupiter-exchange-solana",
  BONK: "bonk",
  WIF: "dogwifcoin",
  FLOKI: "floki",
  ONDO: "ondo-finance",
  PENDLE: "pendle",
  ENA: "ethena",
  CRV: "curve-dao-token",
  SNX: "havven",
  LDO: "lido-dao",
  DYDX: "dydx-chain",
  BLUR: "blur",
};

// Inverted map supporting multiple symbols pointing to the same id
const ID_TO_SYMBOLS: Record<string, string[]> = {};
for (const [sym, id] of Object.entries(SYMBOL_TO_ID)) {
  if (!ID_TO_SYMBOLS[id]) {
    ID_TO_SYMBOLS[id] = [];
  }
  ID_TO_SYMBOLS[id].push(sym);
}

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
  const unique = Array.from(new Set(symbols.map((s) => s.toUpperCase())));
  const ids = Array.from(
    new Set(unique.map((s) => SYMBOL_TO_ID[s]).filter(Boolean) as string[])
  );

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
      const syms = ID_TO_SYMBOLS[id];
      if (!syms || typeof row.usd !== "number") continue;
      for (const symbol of syms) {
        out[symbol] = {
          symbol,
          price: row.usd,
          change24h:
            typeof row.usd_24h_change === "number" ? row.usd_24h_change : null,
          updatedAt: now,
          source: "coingecko",
        };
      }
    }

    return out;
  } catch (err) {
    console.error("[coingecko] fetch failed:", err);
    return {};
  }
}
