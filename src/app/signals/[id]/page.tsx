import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { FactorBadge } from "@/components/FactorBadge";
import { getLivePrices } from "@/lib/prices";
import { getSignal } from "@/lib/signals";
import { cn, formatPrice, formatTimeAgo } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function SignalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const signal = await getSignal(id);
  if (!signal) notFound();

  const prices = await getLivePrices([signal.symbol]);
  const live = prices[signal.symbol.toUpperCase()];
  const isLong = signal.direction === "LONG";
  const vsEntry =
    live && signal.entry
      ? ((live.price - signal.entry) / signal.entry) * 100
      : null;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1 text-sm text-ink-400 transition-colors hover:text-ink-200"
        >
          ← Back to signals
        </Link>

        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-xl font-mono text-lg font-semibold",
                isLong
                  ? "bg-signal-long/15 text-signal-long"
                  : "bg-signal-short/15 text-signal-short"
              )}
            >
              {signal.symbol}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {signal.symbol}
                </h1>
                <span
                  className={cn(
                    "rounded px-2 py-0.5 font-mono text-xs font-medium uppercase",
                    isLong
                      ? "bg-signal-long/20 text-signal-long"
                      : "bg-signal-short/20 text-signal-short"
                  )}
                >
                  {signal.direction}
                </span>
              </div>
              <p className="text-ink-300">{signal.name}</p>
            </div>
          </div>
          <div className="text-right font-mono text-sm">
            {live ? (
              <>
                <div className="text-lg font-medium text-ink-100">
                  ${formatPrice(live.price)}
                </div>
                <div
                  className={cn(
                    "mt-0.5",
                    live.change24h != null && live.change24h >= 0
                      ? "text-signal-long"
                      : "text-signal-short"
                  )}
                >
                  {live.change24h != null
                    ? `${live.change24h >= 0 ? "+" : ""}${live.change24h.toFixed(2)}% 24h`
                    : live.source ?? "live"}
                </div>
                {vsEntry != null && (
                  <div
                    className={cn(
                      "mt-1 text-xs",
                      (isLong && vsEntry >= 0) || (!isLong && vsEntry <= 0)
                        ? "text-signal-long"
                        : "text-signal-short"
                    )}
                  >
                    {vsEntry >= 0 ? "+" : ""}
                    {vsEntry.toFixed(2)}% vs entry
                  </div>
                )}
                {live.source && (
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-ink-400">
                    {live.source}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="text-ink-400">{formatTimeAgo(signal.createdAt)}</div>
                <div className="mt-1 text-ink-200">
                  {signal.confidence}% confidence
                </div>
              </>
            )}
          </div>
        </div>

        <section className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {live && (
            <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
              <div className="text-xs uppercase tracking-wider text-ink-400">
                Live
              </div>
              <div className="mt-1 font-mono text-lg font-medium text-ink-100">
                {formatPrice(live.price)}
              </div>
            </div>
          )}
          <div className="rounded-lg border border-base-700 bg-base-800/50 p-4">
            <div className="text-xs uppercase tracking-wider text-ink-400">Entry</div>
            <div className="mt-1 font-mono text-lg font-medium">
              {formatPrice(signal.entry)}
            </div>
          </div>
          <div className="rounded-lg border border-base-700 bg-base-800/50 p-4">
            <div className="text-xs uppercase tracking-wider text-ink-400">Stop Loss</div>
            <div className="mt-1 font-mono text-lg font-medium text-signal-short">
              {formatPrice(signal.stopLoss)}
            </div>
          </div>
          {signal.takeProfit.map((tp, i) => (
            <div
              key={i}
              className="rounded-lg border border-base-700 bg-base-800/50 p-4"
            >
              <div className="text-xs uppercase tracking-wider text-ink-400">
                TP{i + 1}
              </div>
              <div className="mt-1 font-mono text-lg font-medium text-signal-long">
                {formatPrice(tp)}
              </div>
            </div>
          ))}
        </section>

        <div className="mb-8 flex flex-wrap gap-6 font-mono text-sm text-ink-300">
          <span>TF {signal.timeframe}</span>
          <span>R:R {signal.riskReward.toFixed(1)}</span>
          <span className="capitalize">{signal.status}</span>
          <span>{signal.confidence}% conf</span>
        </div>

        <section className="mb-10">
          <h2 className="mb-3 text-sm font-medium uppercase tracking-wider text-ink-400">
            Thesis
          </h2>
          <p className="text-base leading-relaxed text-ink-200">{signal.summary}</p>
        </section>

        <section>
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-ink-400">
            Factor breakdown
          </h2>
          <div className="space-y-3">
            {signal.factors.map((f) => (
              <div
                key={f.key}
                className="flex flex-col gap-2 rounded-lg border border-base-700 bg-base-800/40 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-3">
                  <FactorBadge factor={f} />
                  <span className="font-mono text-xs text-ink-400">
                    weight {(f.weight * 100).toFixed(0)}%
                  </span>
                </div>
                <p className="text-sm text-ink-300 sm:max-w-md sm:text-right">
                  {f.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 rounded-lg border border-base-700 bg-base-800/30 p-4 text-sm text-ink-400">
          <strong className="text-ink-300">Disclaimer:</strong> Ini bukan saran
          investasi. Sinyal bersifat edukatif / informatif. Harga live dari
          Binance (fallback CoinGecko). Trading crypto berisiko tinggi.
        </div>
      </main>
    </>
  );
}
