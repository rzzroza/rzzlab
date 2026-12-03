import { cache } from "react";
import { MOCK_CLOSED, MOCK_SIGNALS } from "./mock-signals";
import {
  getSignalsRepository,
  type SignalsRepositorySource,
} from "./signals-repository";
import type { Signal } from "./types";

export type SignalStatus = Signal["status"];
export type SignalSource = SignalsRepositorySource | "mock" | "unavailable";

export interface SignalsSnapshot {
  signals: Signal[];
  source: SignalSource;
  updatedAt?: string;
  error?: string;
}

const CLOSED_STATUSES: SignalStatus[] = ["hit_tp", "hit_sl", "expired"];

function mockSnapshot(): SignalsSnapshot {
  return {
    signals: [...MOCK_SIGNALS, ...MOCK_CLOSED],
    source: "mock",
  };
}

/**
 * One read per server render. The GitHub raw fetch is revalidated for 30s,
 * so page views do not each create a new upstream request.
 */
export const getSignalsSnapshot = cache(async (): Promise<SignalsSnapshot> => {
  const repository = getSignalsRepository();
  try {
    const file = await repository.read();
    return {
      signals: file.signals,
      source: repository.source,
      updatedAt: file.updatedAt,
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("[signals] data source unavailable:", message);

    // Never silently replace production data with samples. Mock mode is
    // opt-in for local development, or can be forced for UI work.
    const allowMock =
      process.env.NODE_ENV !== "production" ||
      process.env.SIGNALS_ALLOW_MOCK === "1";
    if (allowMock) return mockSnapshot();

    return { signals: [], source: "unavailable", error: message };
  }
});

export async function getActiveSignals(): Promise<Signal[]> {
  const snapshot = await getSignalsSnapshot();
  return snapshot.signals
    .filter((signal) => signal.status === "active")
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export async function getClosedSignals(): Promise<Signal[]> {
  const snapshot = await getSignalsSnapshot();
  return snapshot.signals
    .filter((signal) => CLOSED_STATUSES.includes(signal.status))
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export async function getSignal(id: string): Promise<Signal | null> {
  const snapshot = await getSignalsSnapshot();
  return snapshot.signals.find((signal) => signal.id === id) ?? null;
}

export { CLOSED_STATUSES };
