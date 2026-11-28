import { Header } from "@/components/Header";
import { SignalCard } from "@/components/SignalCard";
import { MOCK_SIGNALS } from "@/lib/mock-signals";

export default function HomePage() {
  const active = MOCK_SIGNALS.filter((s) => s.status === "active");

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {/* intro — short & specific, not generic hero */}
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

        {/* filter strip — simple */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-base-700 px-3 py-1 font-medium text-ink-100">
            All
          </span>
          <span className="rounded-full px-3 py-1 text-ink-400 hover:text-ink-200">
            BTC
          </span>
          <span className="rounded-full px-3 py-1 text-ink-400 hover:text-ink-200">
            Majors
          </span>
          <span className="ml-auto font-mono text-xs text-ink-400">
            {active.length} active
          </span>
        </div>

        {/* signal grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {active.map((signal, i) => (
            <SignalCard key={signal.id} signal={signal} index={i} />
          ))}
        </div>

        {/* footer note */}
        <footer className="mt-16 border-t border-base-700 pt-8 text-center text-sm text-ink-400">
          <p>rzzLAB · free public signals · data mock for MVP</p>
          <p className="mt-1">
            Full multi-factor engine & Supabase live data coming next.
          </p>
        </footer>
      </main>
    </>
  );
}