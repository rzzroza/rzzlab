import { NextRequest, NextResponse } from "next/server";
import { runSemiAutoPipeline } from "@/lib/pipeline";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function authorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const header = req.headers.get("authorization");
  if (header === `Bearer ${secret}`) return true;
  const urlSecret = req.nextUrl.searchParams.get("secret");
  return urlSecret === secret;
}

/**
 * GET /api/cron/pipeline?publish=1
 * Semi-auto 20-factor candidates. publish=1 writes to Supabase when admin key set.
 */
export async function GET(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const publish = req.nextUrl.searchParams.get("publish") === "1";

  try {
    const result = await runSemiAutoPipeline({ publish });
    // Strip heavy factor arrays in response summary (keep counts)
    const slim = result.candidates.map((c) => ({
      id: c.id,
      symbol: c.symbol,
      direction: c.direction,
      entry: c.entry,
      stopLoss: c.stopLoss,
      takeProfit: c.takeProfit,
      winRate: c.winRate,
      confidence: c.confidence,
      confluenceScore: c.confluenceScore,
      publishReady: c.publishReady,
      factorCount: c.factors.length,
      summary: c.summary,
    }));

    return NextResponse.json({
      ok: true,
      at: new Date().toISOString(),
      publish,
      dryRun: result.dryRun,
      published: result.published,
      skipped: result.skipped,
      errors: result.errors,
      candidates: slim,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("[cron/pipeline]", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
