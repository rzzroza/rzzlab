/**
 * Auto-close active signals when live price hits TP1 or SL.
 * The full snapshot is read and written through the configured repository:
 * - local file in GitHub Actions jobs
 * - GitHub Contents API when a write token is configured
 * - read-only raw GitHub for the public site
 */

import { getLivePrices } from "./prices";
import { getSignalsRepository, type SignalsRepositorySource } from "./signals-repository";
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

export interface StatusUpdateSummary {
  checked: number;
  updated: StatusUpdateResult[];
  dryRun: boolean;
  source: SignalsRepositorySource;
  errors: string[];
}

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

function statusUpdatesFor(
  signals: Signal[],
  prices: Awaited<ReturnType<typeof getLivePrices>>,
  errors: string[]
): StatusUpdateResult[] {
  const updates: StatusUpdateResult[] = [];
  const seenSymbols = new Set<string>();

  for (const signal of signals) {
    const symbol = signal.symbol.toUpperCase();
    const live = prices[symbol];
    if (!live || !Number.isFinite(live.price)) {
      if (!seenSymbols.has(symbol)) {
        errors.push(`${symbol}: harga live tidak tersedia`);
        seenSymbols.add(symbol);
      }
      continue;
    }

    if (!Number.isFinite(signal.takeProfit[0])) {
      errors.push(`${signal.id}: TP1 tidak valid, status tidak diperiksa`);
      continue;
    }

    const next = evaluateStatus(signal, live.price);
    if (!next) continue;

    updates.push({
      signalId: signal.id,
      symbol: signal.symbol,
      direction: signal.direction,
      previousStatus: signal.status,
      newStatus: next,
      price: live.price,
      entry: signal.entry,
      stopLoss: signal.stopLoss,
      takeProfit1: signal.takeProfit[0],
    });
  }

  return updates;
}

/**
 * Scan active signals and persist status changes in one snapshot write.
 * With a read-only repository this returns the computed updates with dryRun=true.
 */
export async function updateSignalStatuses(options?: {
  dryRun?: boolean;
}): Promise<StatusUpdateSummary> {
  const repository = getSignalsRepository();
  const errors: string[] = [];
  const current = await repository.read();
  const active = current.signals.filter((signal) => signal.status === "active");
  const prices = await getLivePrices(active.map((signal) => signal.symbol));
  const updates = statusUpdatesFor(active, prices, errors);
  const dryRun = options?.dryRun ?? repository.source === "github-raw";

  if (dryRun || updates.length === 0) {
    return {
      checked: active.length,
      updated: updates,
      dryRun,
      source: repository.source,
      errors,
    };
  }

  try {
    const applied = await repository.update((latest) => {
      const latestActive = latest.signals.filter(
        (signal) => signal.status === "active"
      );
      const latestUpdates = statusUpdatesFor(latestActive, prices, errors);
      if (latestUpdates.length === 0) {
        return { next: latest, result: [] };
      }
      const statusById = new Map(
        latestUpdates.map((update) => [update.signalId, update.newStatus])
      );
      const now = new Date().toISOString();
      const signals = latest.signals.map((signal) => {
        const nextStatus = statusById.get(signal.id);
        return nextStatus
          ? { ...signal, status: nextStatus, updatedAt: now }
          : signal;
      });

      return {
        next: { ...latest, updatedAt: now, signals },
        result: latestUpdates,
      };
    });

    return {
      checked: active.length,
      updated: applied,
      dryRun: false,
      source: repository.source,
      errors,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    errors.push(`write: ${message}`);
    return {
      checked: active.length,
      updated: [],
      dryRun: true,
      source: repository.source,
      errors,
    };
  }
}
