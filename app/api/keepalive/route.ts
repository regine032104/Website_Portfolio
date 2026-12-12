import { NextResponse, type NextRequest } from "next/server";

export const dynamic = "force-dynamic";

/** Daily Vercel cron: a tiny Supabase call so the free project is not paused for inactivity. */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return NextResponse.json({ ok: false, reason: "not configured" }, { status: 200 });
  const res = await fetch(`${url}/rest/v1/rpc/portfolio_ping`, {
    method: "POST",
    headers: { apikey: key, "Content-Type": "application/json" },
    body: "{}",
    cache: "no-store",
  });
  return NextResponse.json({ ok: res.ok });
}
