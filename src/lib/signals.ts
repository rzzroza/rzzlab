import { MOCK_SIGNALS, getSignalById as getMockById } from "./mock-signals";
import { getSupabase, isSupabaseConfigured, mapRowToSignal } from "./supabase";
import type { Signal } from "./types";

export type SignalStatus = Signal["status"];

const CLOSED_STATUSES: SignalStatus[] = ["hit_tp", "hit_sl", "expired"];

/**
 * Fetch active signals.
 * Uses Supabase when env is set, otherwise falls back to mock data.
 */
export async function getActiveSignals(): Promise<Signal[]> {
  return getSignalsByStatus(["active"]);
}

/** Closed / resolved signals for history UI */
export async function getClosedSignals(): Promise<Signal[]> {
  return getSignalsByStatus(CLOSED_STATUSES);
}

export async function getSignalsByStatus(
  statuses: SignalStatus[]
): Promise<Signal[]> {
  if (!isSupabaseConfigured) {
    return MOCK_SIGNALS.filter((s) => statuses.includes(s.status)).sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  const supabase = getSupabase();
  if (!supabase) {
    return MOCK_SIGNALS.filter((s) => statuses.includes(s.status));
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
    return MOCK_SIGNALS.filter((s) => statuses.includes(s.status));
  }

  if (data.length === 0 && statuses.includes("active")) {
    // Prefer seeded DB; if empty active, show mock so UI never blank during setup
    return MOCK_SIGNALS.filter((s) => s.status === "active");
  }

  return data.map(mapRowToSignal);
}

export async function getSignal(id: string): Promise<Signal | null> {
  if (!isSupabaseConfigured) {
    return getMockById(id) ?? null;
  }

  const supabase = getSupabase();
  if (!supabase) return getMockById(id) ?? null;

  const { data, error } = await supabase
    .from("signals")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return getMockById(id) ?? null;
  }

  return mapRowToSignal(data);
}
