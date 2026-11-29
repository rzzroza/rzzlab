import { Header } from "@/components/Header";
import { SignalCard } from "@/components/SignalCard";
import { getLivePrices } from "@/lib/prices";
import { getActiveSignals } from "@/lib/signals";
import { isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const active = await getActiveSignals();
  const prices = await getLivePrices(active.map((s) => s.symbol));
  const hasLive = Object.keys(prices).length > 0;
  const sources = new Set(
    Object.values(prices).map((p) => p.source).filter(Boolean)
  );
  const sourceLabel =
    sources.size === 0
      ? null
      : sources.has("binance") && sources.has("coingecko")
        ? "Binance + CoinGecko"
        : sources.has("binance")
          ? "Binance"
          : "CoinGecko";

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <section className="mb-10 max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-tight text-ink-100 sm:text-3xl">
            Active signals
          </h1>
          <p className="mt-2 text-ink-300">
            Entry, SL, TP untuk BTC dan top crypto. Setiap sinyal punya breakdown
            teknikal, orderflow, on-chain, liquidity, dan makro.
          </p>
          <p className="mt-1 text-sm text-ink-400">
            Bukan saran keuangan. Selalu kelola risiko sendiri.
          </p>
        </section>

        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-base-700 px-3 py-1 font-medium text-ink-100">
            All
          </span>
          <span className="rounded-full px-3 py-1 text-ink-400">BTC</span>
          <span className="rounded-full px-3 py-1 text-ink-400">Majors</span>
          <span className="ml-auto flex items-center gap-2 font-mono text-xs text-ink-400">
            <span>{active.length} active</span>
            {hasLive && (
              <span className="rounded bg-signal-long/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-signal-long">
                live
              </span>
            )}
            {!isSupabaseConfigured && (
              <span className="rounded bg-base-700 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-ink-300">
                mock signals
              </span>
            )}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {active.map((signal, i) => (
            <SignalCard
              key={signal.id}
              signal={signal}
              index={i}
              live={prices[signal.symbol.toUpperCase()] ?? null}
            />
          ))}
        </div>

        {active.length === 0 && (
          <p className="py-16 text-center text-ink-400">
            Belum ada sinyal aktif.
          </p>
        )}

        <footer className="mt-16 border-t border-base-700 pt-8 text-center text-sm text-ink-400">
          <p>rzzLAB · public signals</p>
          <p className="mt-1">
            Harga: {sourceLabel ?? "—"}
            {isSupabaseConfigured ? " · Sinyal: Supabase" : " · Sinyal: mock"}
          </p>
        </footer>
      </main>
    </>
  );
}
