export type Direction = "LONG" | "SHORT";

export type FactorKey =
  | "technical"
  | "fundamental"
  | "onchain"
  | "liquidity"
  | "orderflow"
  | "macro"
  | "squeeze"
  | "btcd";

export interface Factor {
  key: FactorKey;
  label: string;
  bias: "bullish" | "bearish" | "neutral";
  note: string;
  weight: number; // 0-1
}

export interface Signal {
  id: string;
  symbol: string;
  name: string;
  direction: Direction;
  entry: number;
  stopLoss: number;
  takeProfit: number[];
  riskReward: number;
  confidence: number; // 0-100
  timeframe: string;
  status: "active" | "hit_tp" | "hit_sl" | "expired";
  createdAt: string;
  factors: Factor[];
  summary: string;
}

export interface LivePrice {
  symbol: string;
  price: number;
  change24h: number | null;
  updatedAt: string;
  /** Where the quote came from */
  source?: "binance" | "coingecko";
}
