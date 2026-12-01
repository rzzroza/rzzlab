/**
 * Semi-otomatis pipeline (keputusan 3B).
 * Membangun kandidat sinyal dengan SEMUA 20 faktor wajib dari data publik free-tier.
 * Bukan black-box: setiap faktor punya bias + note + weight; publish hanya jika konfluensi cukup.
 */

import { calculateConfluence, getLiveFearAndGreed } from "./evaluator";
import { getLivePrices } from "./prices";
import { getSupabaseAdmin } from "./supabase-admin";
import {
  MANDATORY_FACTORS,
  type Direction,
  type Factor,
  type Signal,
} from "./types";

const WATCHLIST = ["BTC", "ETH", "SOL", "BNB"] as const;

const NAMES: Record<string, string> = {
  BTC: "Bitcoin",
  ETH: "Ethereum",
  SOL: "Solana",
  BNB: "BNB",
};

/** Min estimated winrate to auto-publish a candidate */
const MIN_WR_PUBLISH = 68;
/** Min absolute confluence score */
const MIN_ABS_SCORE = 0.35;

type Bias = Factor["bias"];

function factor(
  key: Factor["key"],
  label: string,
  bias: Bias,
  note: string,
  weight: number,
  category?: string
): Factor {
  return { key, label, bias, note, weight, category };
}

/**
 * Build the mandatory 20-factor set from public signals (F&G, 24h change, symbol heuristics).
 * Factors that cannot be measured live stay neutral with an explicit reason (not omitted).
 */
function buildFactors(
  symbol: string,
  change24h: number | null,
  fng: { value: number; classification: string } | null
): Factor[] {
  const ch = change24h ?? 0;
  const momBias: Bias =
    ch >= 2 ? "bullish" : ch <= -2 ? "bearish" : "neutral";
  const momNote =
    change24h == null
      ? "Perubahan 24h tidak tersedia dari sumber harga"
      : `Perubahan 24h ${change24h >= 0 ? "+" : ""}${change24h.toFixed(2)}% — momentum ${momBias}`;

  let fngBias: Bias = "neutral";
  let fngNote = "Fear & Greed tidak tersedia";
  let fngWeight = 0.5;
  if (fng) {
    if (fng.value <= 25) {
      fngBias = "bullish";
      fngNote = `Extreme Fear (${fng.value}) — historis sering area akumulasi, bukan capitulation entry otomatis`;
      fngWeight = 0.78;
    } else if (fng.value >= 75) {
      fngBias = "bearish";
      fngNote = `Extreme Greed (${fng.value}) — risiko overheating & FOMO`;
      fngWeight = 0.78;
    } else if (fng.value < 45) {
      fngBias = "bullish";
      fngNote = `Fear zone (${fng.value} · ${fng.classification}) — bias hati-hati bullish`;
      fngWeight = 0.65;
    } else if (fng.value > 55) {
      fngBias = "bearish";
      fngNote = `Greed zone (${fng.value} · ${fng.classification}) — bias hati-hati bearish`;
      fngWeight = 0.65;
    } else {
      fngNote = `Netral (${fng.value} · ${fng.classification})`;
      fngWeight = 0.55;
    }
  }

  const isBtc = symbol === "BTC";
  const isEth = symbol === "ETH";
  const isSol = symbol === "SOL";
  const isBnb = symbol === "BNB";

  const out: Factor[] = [];

  for (const def of MANDATORY_FACTORS) {
    const cat = def.category;
    switch (def.key) {
      case "supply_demand":
        out.push(
          factor(
            def.key,
            def.label,
            momBias,
            momNote + " (proxy orderflow 24h free-tier)",
            momBias === "neutral" ? 0.55 : 0.82,
            cat
          )
        );
        break;
      case "max_supply_btc":
        out.push(
          factor(
            def.key,
            def.label,
            isBtc ? "bullish" : "neutral",
            isBtc
              ? "Kelangkaan terprogram 21 juta koin — struktur suplai fixed"
              : "Metrik khusus Bitcoin; netral untuk aset ini",
            isBtc ? 0.75 : 0.3,
            cat
          )
        );
        break;
      case "btc_halving":
        out.push(
          factor(
            def.key,
            def.label,
            isBtc || isSol ? "bullish" : "neutral",
            isBtc
              ? "Siklus pasca-halving menekan emisi harian penambang"
              : isSol
                ? "Spillover likuiditas high-beta dari siklus BTC sering menguntungkan SOL"
                : "Dampak tidak langsung / netral untuk setup ini",
            isBtc ? 0.7 : isSol ? 0.6 : 0.45,
            cat
          )
        );
        break;
      case "mining_hashrate":
        out.push(
          factor(
            def.key,
            def.label,
            isBtc ? "bullish" : "neutral",
            isBtc
              ? "Hashrate tinggi historis mendukung floor biaya produksi (estimasi free-tier)"
              : "Aset PoS / non-PoW — faktor mining tidak relevan",
            isBtc ? 0.68 : 0.3,
            cat
          )
        );
        break;
      case "tokenomics_burn":
        out.push(
          factor(
            def.key,
            def.label,
            isBnb || isSol ? "bullish" : isEth ? momBias : "neutral",
            isBnb
              ? "Auto-Burn kuartalan BNB memangkas suplai menuju target jangka panjang"
              : isSol
                ? "Fee burn proporsional aktivitas jaringan Solana"
                : isEth
                  ? "EIP-1559 burn bergantung gas L1; migrasi L2 bisa menekan burn"
                  : "Tidak ada mekanisme burn material",
            isBnb ? 0.85 : isSol ? 0.72 : isEth ? 0.65 : 0.4,
            cat
          )
        );
        break;
      case "network_upgrade":
        out.push(
          factor(
            def.key,
            def.label,
            isSol ? "bullish" : "neutral",
            isSol
              ? "Roadmap client (Firedancer dll.) mendukung throughput jangka panjang"
              : "Tidak ada upgrade disruptive yang terukur dari data publik saat ini",
            isSol ? 0.7 : 0.45,
            cat
          )
        );
        break;
      case "fed_rates":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Suku bunga Fed tidak di-fetch live (free-tier); diasumsikan netral sampai data makro diisi",
            0.5,
            cat
          )
        );
        break;
      case "inflation_dxy":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "DXY/inflasi tidak di-fetch live (free-tier); netral dengan catatan eksplisit",
            0.5,
            cat
          )
        );
        break;
      case "regulation_gov":
        out.push(
          factor(
            def.key,
            def.label,
            isBtc ? "bullish" : "neutral",
            isBtc
              ? "Kerangka ETF spot BTC global relatif matang dibanding alt"
              : "Regulasi spesifik aset tidak diverifikasi otomatis — netral",
            isBtc ? 0.7 : 0.5,
            cat
          )
        );
        break;
      case "geopolitics_banking":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Tidak ada shock perbankan/geopolitik yang di-flag dari pipeline free-tier",
            0.4,
            cat
          )
        );
        break;
      case "etf_institutional":
        out.push(
          factor(
            def.key,
            def.label,
            isBtc ? "bullish" : isEth ? "neutral" : "neutral",
            isBtc
              ? "ETF spot BTC adalah kanal institusi utama (arah net inflow perlu verifikasi manual berkala)"
              : isEth
                ? "ETF ETH ada; inflow sering lebih lemah vs BTC — netral sampai data inflow diisi"
                : "Belum ada ETF spot setara untuk aset ini",
            isBtc ? 0.8 : isEth ? 0.55 : 0.4,
            cat
          )
        );
        break;
      case "corp_adoption":
        out.push(
          factor(
            def.key,
            def.label,
            isBtc ? "bullish" : "neutral",
            isBtc
              ? "Treasury korporasi publik historis fokus BTC"
              : "Adopsi korporasi tidak diverifikasi otomatis — netral",
            isBtc ? 0.65 : 0.45,
            cat
          )
        );
        break;
      case "whale_exchange_flows":
        out.push(
          factor(
            def.key,
            def.label,
            momBias,
            "Proxy: momentum harga 24h (on-chain whale flow perlu API berbayar) — " +
              momNote,
            momBias === "neutral" ? 0.5 : 0.7,
            cat
          )
        );
        break;
      case "stablecoin_supply":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Suplai stablecoin tidak di-fetch live di free-tier; netral dengan alasan eksplisit",
            0.5,
            cat
          )
        );
        break;
      case "exchange_listing":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Majors sudah listed global — faktor listing jenuh",
            0.35,
            cat
          )
        );
        break;
      case "liquidations_oi":
        out.push(
          factor(
            def.key,
            def.label,
            momBias === "bullish"
              ? "bullish"
              : momBias === "bearish"
                ? "bearish"
                : "neutral",
            "OI/likuidasi detail butuh API derivatif; memakai arah momentum sebagai proxy kasar",
            0.55,
            cat
          )
        );
        break;
      case "funding_rate":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Funding rate futures tidak di-fetch di free-tier pipeline; netral sampai data diisi",
            0.5,
            cat
          )
        );
        break;
      case "sentiment_fng":
        out.push(
          factor(def.key, def.label, fngBias, fngNote, fngWeight, cat)
        );
        break;
      case "hack_exploit_risk":
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Tidak ada event hack/exploit yang di-flag otomatis untuk aset ini",
            0.4,
            cat
          )
        );
        break;
      case "ecosystem_tvl_users":
        out.push(
          factor(
            def.key,
            def.label,
            isSol ? "bullish" : isEth ? "neutral" : isBtc ? "bullish" : "neutral",
            isSol
              ? "Solana sering memimpin aktivitas DEX/DAU di kelas smart-contract (perlu verifikasi TVL berkala)"
              : isEth
                ? "TVL L1 vs L2 bergeser — utility tersebar, netral untuk edge jangka pendek"
                : isBtc
                  ? "Utilitas settlement + Lightning stabil sebagai base layer"
                  : "Utilitas ekosistem exchange-centric",
            isSol ? 0.82 : isBtc ? 0.65 : 0.55,
            cat
          )
        );
        break;
      default:
        out.push(
          factor(
            def.key,
            def.label,
            "neutral",
            "Belum ada sumber free-tier untuk faktor ini",
            0.4,
            cat
          )
        );
    }
  }

  return out;
}

function levelsFromPrice(
  price: number,
  direction: Direction
): { entry: number; stopLoss: number; takeProfit: number[]; riskReward: number } {
  // Simple ATR-less structure: ~2.5% risk, ~2.5 R:R to TP1
  const riskPct = 0.025;
  const rewardPct = 0.0625; // ~2.5 R
  if (direction === "LONG") {
    const entry = price;
    const stopLoss = +(entry * (1 - riskPct)).toFixed(price >= 100 ? 0 : 4);
    const tp1 = +(entry * (1 + rewardPct)).toFixed(price >= 100 ? 0 : 4);
    const tp2 = +(entry * (1 + rewardPct * 1.5)).toFixed(price >= 100 ? 0 : 4);
    const tp3 = +(entry * (1 + rewardPct * 2)).toFixed(price >= 100 ? 0 : 4);
    return {
      entry,
      stopLoss,
      takeProfit: [tp1, tp2, tp3],
      riskReward: 2.5,
    };
  }
  const entry = price;
  const stopLoss = +(entry * (1 + riskPct)).toFixed(price >= 100 ? 0 : 4);
  const tp1 = +(entry * (1 - rewardPct)).toFixed(price >= 100 ? 0 : 4);
  const tp2 = +(entry * (1 - rewardPct * 1.5)).toFixed(price >= 100 ? 0 : 4);
  const tp3 = +(entry * (1 - rewardPct * 2)).toFixed(price >= 100 ? 0 : 4);
  return {
    entry,
    stopLoss,
    takeProfit: [tp1, tp2, tp3],
    riskReward: 2.5,
  };
}

export type PipelineCandidate = Signal & {
  confluenceScore: number;
  publishReady: boolean;
};

export async function runSemiAutoPipeline(options?: {
  publish?: boolean;
  symbols?: string[];
}): Promise<{
  candidates: PipelineCandidate[];
  published: string[];
  skipped: string[];
  dryRun: boolean;
  errors: string[];
}> {
  const symbols = options?.symbols ?? [...WATCHLIST];
  const publish = options?.publish === true;

  const [prices, fng] = await Promise.all([
    getLivePrices(symbols),
    getLiveFearAndGreed(),
  ]);

  const candidates: PipelineCandidate[] = [];
  const published: string[] = [];
  const skipped: string[] = [];
  const errors: string[] = [];
  const admin = getSupabaseAdmin();
  const dryRun = !admin || !publish;

  for (const symbol of symbols) {
    const live = prices[symbol.toUpperCase()];
    if (!live) {
      skipped.push(`${symbol}: no price`);
      continue;
    }

    const factors = buildFactors(symbol, live.change24h, fng);
    const confluence = calculateConfluence(factors);
    const direction: Direction =
      confluence.bias === "SHORT"
        ? "SHORT"
        : confluence.bias === "LONG"
          ? "LONG"
          : live.change24h != null && live.change24h < 0
            ? "SHORT"
            : "LONG";

    // Re-score if direction forced from neutral
    const levels = levelsFromPrice(live.price, direction);
    const publishReady =
      Math.abs(confluence.score) >= MIN_ABS_SCORE &&
      confluence.estimatedWinRate >= MIN_WR_PUBLISH &&
      confluence.bias !== "NEUTRAL";

    const summaryParts = [
      `Pipeline semi-auto ${direction} ${symbol} @ ${live.price}.`,
      `Konfluensi skor ${confluence.score >= 0 ? "+" : ""}${confluence.score.toFixed(2)}, WR est. ${confluence.estimatedWinRate}%, kategori sejalan ${confluence.alignedCategories}/4.`,
      fng
        ? `Fear & Greed ${fng.value} (${fng.classification}).`
        : "Fear & Greed n/a.",
      live.change24h != null
        ? `24h ${live.change24h >= 0 ? "+" : ""}${live.change24h.toFixed(2)}%.`
        : "",
      "Faktor tanpa data free-tier ditandai neutral dengan alasan — bukan diabaikan.",
    ];

    const id = `pipe-${symbol.toLowerCase()}-${Date.now().toString(36)}`;
    const candidate: PipelineCandidate = {
      id,
      symbol: symbol.toUpperCase(),
      name: NAMES[symbol.toUpperCase()] ?? symbol,
      direction,
      entry: levels.entry,
      stopLoss: levels.stopLoss,
      takeProfit: levels.takeProfit,
      riskReward: levels.riskReward,
      confidence: confluence.confidence,
      winRate: confluence.estimatedWinRate,
      timeframe: "4H",
      status: "active",
      createdAt: new Date().toISOString(),
      factors,
      summary: summaryParts.filter(Boolean).join(" "),
      confluenceScore: confluence.score,
      publishReady,
    };

    candidates.push(candidate);

    if (!publishReady) {
      skipped.push(
        `${symbol}: konfluensi lemah (score=${confluence.score}, WR=${confluence.estimatedWinRate})`
      );
      continue;
    }

    if (publish && admin) {
      // Avoid flooding: skip if active signal already exists for symbol
      const { data: existing } = await admin
        .from("signals")
        .select("id")
        .eq("symbol", candidate.symbol)
        .eq("status", "active")
        .limit(1);

      if (existing && existing.length > 0) {
        skipped.push(`${symbol}: already has active signal`);
        continue;
      }

      const { error } = await admin.from("signals").insert({
        symbol: candidate.symbol,
        name: candidate.name,
        direction: candidate.direction,
        entry: candidate.entry,
        stop_loss: candidate.stopLoss,
        take_profit: candidate.takeProfit,
        risk_reward: candidate.riskReward,
        confidence: candidate.confidence,
        win_rate: candidate.winRate,
        timeframe: candidate.timeframe,
        status: "active",
        summary: candidate.summary,
        factors: candidate.factors,
      });

      if (error) {
        errors.push(`${symbol}: ${error.message}`);
      } else {
        published.push(symbol);
      }
    }
  }

  return { candidates, published, skipped, dryRun, errors };
}
