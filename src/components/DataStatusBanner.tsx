import type { SignalSource } from "@/lib/signals";

export function DataStatusBanner({ source }: { source: SignalSource }) {
  if (source === "github-raw" || source === "github-api" || source === "file") {
    return null;
  }

  if (source === "mock") {
    return (
      <div className="mb-6 rounded-lg border border-yellow-500/30 bg-yellow-500/5 px-4 py-2.5 text-xs text-yellow-200">
        Mode contoh (mock) aktif. Data ini bukan sinyal produksi dan hanya untuk
        pratinjau lokal.
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-lg border border-signal-short/40 bg-signal-short/5 px-4 py-2.5 text-xs text-signal-short">
      Data sinyal sedang tidak tersedia. Situs tidak menampilkan data contoh
      sebagai pengganti. Coba beberapa saat lagi.
    </div>
  );
}

export function dataSourceLabel(source: SignalSource): string {
  switch (source) {
    case "github-raw":
    case "github-api":
      return "GitHub data repo";
    case "file":
      return "file lokal";
    case "mock":
      return "mock";
    default:
      return "tidak tersedia";
  }
}
