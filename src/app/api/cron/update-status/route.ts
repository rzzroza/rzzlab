import { NextRequest, NextResponse } from "next/server";
import { updateSignalStatuses } from "@/lib/status-updater";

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
 * GET /api/cron/update-status
 * Header: Authorization: Bearer $CRON_SECRET
 * Marks active signals hit_tp / hit_sl from live prices.
 */
export async function GET(req: NextRequest) {
  if (!authorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await updateSignalStatuses();
    return NextResponse.json({
      ok: true,
      at: new Date().toISOString(),
      ...result,
    });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.error("[cron/update-status]", message);
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
