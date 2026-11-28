import { Factor } from "@/lib/types";
import { cn } from "@/lib/utils";

const biasColor = {
  bullish: "bg-signal-long/15 text-signal-long border-signal-long/30",
  bearish: "bg-signal-short/15 text-signal-short border-signal-short/30",
  neutral: "bg-base-700 text-ink-300 border-base-600",
};

export function FactorBadge({ factor }: { factor: Factor }) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs font-medium",
        biasColor[factor.bias]
      )}
      title={factor.note}
    >
      <span>{factor.label}</span>
      <span className="opacity-70">·</span>
      <span className="font-mono opacity-80">{factor.bias}</span>
    </div>
  );
}