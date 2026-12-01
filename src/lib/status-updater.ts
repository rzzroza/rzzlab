/**
 * Auto-close active signals when live price hits TP1 or SL.
 * Free-tier: Binance → CoinGecko via getLivePrices.
 */

import { getLivePrices } from "./prices";
import { getActiveSignals } from "./signals";
import { getSupabaseAdmin, isSupabaseAdminConfigured } from "./supabase-admin";
import type { Signal } from "./types";

export type StatusUpdateResult = {
  signalId: string;
  symbol: string;
  direction: string;
  previousStatus: string;
  newStatus: "hit_tp" | "hit_sl";
  price: number;
  entry: number;
  stopLoss: number;
  takeProfit1: number;
};

function evaluateStatus(
  signal: Signal,
  price: number
): "hit_tp" | "hit_sl" | null {
  const tp1 = signal.takeProfit[0];
  if (signal.direction === "LONG") {
    if (typeof tp1 === "number" && price >= tp1) return "hit_tp";
    if (price <= signal.stopLoss) return "hit_sl";
  } else {
    if (typeof tp1 === "number" && price <= tp1) return "hit_tp";
    if (price >= signal.stopLoss) return "hit_sl";
  }
  return null;
}

/**
 * Scan active signals, compare to live price, update status in Supabase when configured.
 * Without admin env, returns dry-run results only (no write).
 */
export async function updateSignalStatuses(): Promise<{
  checked: number;
  updated: StatusUpdateResult[];
  dryRun: boolean;
  errors: string[];
}> {
  const active = await getActiveSignals();
  const symbols = active.map((s) => s.symbol);
  const prices = await getLivePrices(symbols);

  const updated: StatusUpdateResult[] = [];
  const errors: string[] = [];
  const admin = getSupabaseAdmin();
  const dryRun = !admin;

  for (const signal of active) {
    const live = prices[signal.symbol.toUpperCase()];
    if (!live || !Number.isFinite(live.price)) continue;

    const next = evaluateStatus(signal, live.price);
    if (!next) continue;

    const row: StatusUpdateResult = {
      signalId: signal.id,
      symbol: signal.symbol,
      direction: signal.direction,
      previousStatus: signal.status,
      newStatus: next,
      price: live.price,
      entry: signal.entry,
      stopLoss: signal.stopLoss,
      takeProfit1: signal.takeProfit[0] ?? 0,
    };

    if (admin) {
      const { error } = await admin
        .from("signals")
        .update({ status: next, updated_at: new Date().toISOString() })
        .eq("id", signal.id)
        .eq("status", "active");

      if (error) {
        errors.push(`${signal.id}: ${error.message}`);
        continue;
      }
    }

    updated.push(row);
  }

  return {
    checked: active.length,
    updated,
    dryRun,
    errors,
  };
}

export { isSupabaseAdminConfigured };
