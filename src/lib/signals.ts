import { MOCK_SIGNALS, getSignalById as getMockById } from "./mock-signals";
import { getSupabase, isSupabaseConfigured, mapRowToSignal } from "./supabase";
import type { Signal } from "./types";

export type SignalStatus = Signal["status"];

const CLOSED_STATUSES: SignalStatus[] = ["hit_tp", "hit_sl", "expired"];

/** Sample closed rows for UI when DB empty / mock mode */
const MOCK_CLOSED: Signal[] = [
  {
    id: "hist-btc-tp-001",
    symbol: "BTC",
    name: "Bitcoin",
    direction: "LONG",
    entry: 56000,
    stopLoss: 54500,
    takeProfit: [58500, 60200, 62000],
    riskReward: 2.5,
    confidence: 78,
    winRate: 76,
    timeframe: "4H",
    status: "hit_tp",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    summary:
      "[Riwayat] LONG BTC dari support — TP1 tercapai. Contoh status hit_tp untuk UI history.",
    factors: [],
  },
  {
    id: "hist-eth-sl-001",
    symbol: "ETH",
    name: "Ethereum",
    direction: "LONG",
    entry: 1720,
    stopLoss: 1680,
    takeProfit: [1800, 1850],
    riskReward: 2.0,
    confidence: 64,
    winRate: 62,
    timeframe: "1H",
    status: "hit_sl",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    summary:
      "[Riwayat] LONG ETH gagal — SL tertembus. Contoh status hit_sl untuk UI history.",
    factors: [],
  },
  {
    id: "hist-sol-tp-001",
    symbol: "SOL",
    name: "Solana",
    direction: "SHORT",
    entry: 78,
    stopLoss: 81,
    takeProfit: [72, 68],
    riskReward: 2.0,
    confidence: 70,
    winRate: 69,
    timeframe: "4H",
    status: "hit_tp",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(),
    summary: "[Riwayat] SHORT SOL dari resistensi — TP1 tercapai.",
    factors: [],
  },
  {
    id: "hist-bnb-exp-001",
    symbol: "BNB",
    name: "BNB",
    direction: "LONG",
    entry: 530,
    stopLoss: 510,
    takeProfit: [560, 580],
    riskReward: 2.0,
    confidence: 66,
    winRate: 64,
    timeframe: "1D",
    status: "expired",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    summary:
      "[Riwayat] Setup BNB tidak mencapai TP maupun SL dalam window — expired.",
    factors: [],
  },
];

function mockPool(): Signal[] {
  return [...MOCK_SIGNALS, ...MOCK_CLOSED];
}

export async function getActiveSignals(): Promise<Signal[]> {
  return getSignalsByStatus(["active"]);
}

export async function getClosedSignals(): Promise<Signal[]> {
  return getSignalsByStatus(CLOSED_STATUSES);
}

export async function getSignalsByStatus(
  statuses: SignalStatus[]
): Promise<Signal[]> {
  if (!isSupabaseConfigured) {
    return mockPool()
      .filter((s) => statuses.includes(s.status))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
  }

  const supabase = getSupabase();
  if (!supabase) {
    return mockPool().filter((s) => statuses.includes(s.status));
  }

  const { data, error } = await supabase
    .from("signals")
    .select("*")
    .in("status", statuses)
    .order("created_at", { ascending: false })
    .limit(100);

  if (error || !data) {
    if (error) {
      console.error("[signals] Supabase error, falling back to mock:", error.message);
    }
    return mockPool().filter((s) => statuses.includes(s.status));
  }

  if (data.length === 0) {
    return mockPool().filter((s) => statuses.includes(s.status));
  }

  return data.map(mapRowToSignal);
}

export async function getSignal(id: string): Promise<Signal | null> {
  if (!isSupabaseConfigured) {
    return getMockById(id) ?? MOCK_CLOSED.find((s) => s.id === id) ?? null;
  }

  const supabase = getSupabase();
  if (!supabase) {
    return getMockById(id) ?? MOCK_CLOSED.find((s) => s.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from("signals")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return getMockById(id) ?? MOCK_CLOSED.find((s) => s.id === id) ?? null;
  }

  return mapRowToSignal(data);
}
