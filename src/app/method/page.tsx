import { Header } from "@/components/Header";

const factors = [
  {
    title: "Technical",
    desc: "Struktur harga, support/resistance, momentum, volume profile, multi-timeframe confluence.",
  },
  {
    title: "Orderflow",
    desc: "Delta, CVD, absorption, aggressive buy/sell, footprint, liquidity grabs.",
  },
  {
    title: "On-chain",
    desc: "Exchange flows, whale activity, active addresses, realized profit/loss, MVRV-style metrics.",
  },
  {
    title: "Liquidity",
    desc: "Order book depth, liquidity voids, stop clusters, funding & open interest.",
  },
  {
    title: "Macro",
    desc: "Global liquidity, interest rates, yields, inflation, unemployment, risk appetite.",
  },
  {
    title: "Squeeze & BTC.D",
    desc: "Short/long squeeze potential, Bitcoin dominance shift, alt relative strength.",
  },
];

export default function MethodPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight text-ink-100">
          How signals are built
        </h1>
        <p className="mt-3 text-ink-300 leading-relaxed">
          Setiap sinyal di rzzLAB bukan hasil satu indikator. Kami gabungkan
          beberapa lensa supaya konteks lebih lengkap — meski di free tier data
          masih terbatas dan sebagian masih mock.
        </p>

        <div className="mt-10 space-y-6">
          {factors.map((f) => (
            <div key={f.title} className="border-l-2 border-base-600 pl-4">
              <h2 className="font-medium text-ink-100">{f.title}</h2>
              <p className="mt-1 text-sm text-ink-300">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-base-700 bg-base-800/40 p-5 text-sm text-ink-300">
          <p className="font-medium text-ink-100">Catatan penting</p>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            <li>Ini bukan financial advice.</li>
            <li>Free tier = data & frekuensi update terbatas.</li>
            <li>Selalu pakai position sizing & risk management sendiri.</li>
            <li>MVP saat ini memakai mock data realistis untuk struktur UI.</li>
          </ul>
        </div>
      </main>
    </>
  );
}