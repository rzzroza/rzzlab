import { MOCK_SIGNALS, getSignalById as getMockById } from "./mock-signals";
import { getSupabase, isSupabaseConfigured, mapRowToSignal } from "./supabase";
import type { Signal } from "./types";

/**
 * Fetch active signals.
 * Uses Supabase when env is set, otherwise falls back to mock data.
 */
export async function getActiveSignals(): Promise<Signal[]> {
  if (!isSupabaseConfigured) {
    return MOCK_SIGNALS.filter((s) => s.status === "active");
  }

  const supabase = getSupabase();
  if (!supabase) return MOCK_SIGNALS.filter((s) => s.status === "active");

  const { data, error } = await supabase
    .from("signals")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    if (error) {
      console.error("[signals] Supabase error, falling back to mock:", error?.message);
    }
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
    // fallback to mock in case of missing env or row
    return getMockById(id) ?? null;
  }

  return mapRowToSignal(data);
}
