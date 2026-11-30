import { createClient, SupabaseClient } from "@supabase/supabase-js";
import type { Signal } from "./types";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(url!, anonKey!);
  }
  return client;
}

/** Map DB row → Signal type used by the UI */
export function mapRowToSignal(row: Record<string, unknown>): Signal {
  return {
    id: String(row.id),
    symbol: String(row.symbol),
    name: String(row.name),
    direction: row.direction as Signal["direction"],
    entry: Number(row.entry),
    stopLoss: Number(row.stop_loss),
    takeProfit: (row.take_profit as number[]) || [],
    riskReward: Number(row.risk_reward),
    confidence: Number(row.confidence),
    winRate: row.win_rate != null ? Number(row.win_rate) : undefined,
    timeframe: String(row.timeframe),
    status: row.status as Signal["status"],
    createdAt: String(row.created_at),
    summary: String(row.summary || ""),
    factors: (row.factors as Signal["factors"]) || [],
  };
}
