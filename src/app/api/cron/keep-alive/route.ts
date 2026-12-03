import { NextResponse, type NextRequest } from "next/server";
import { createAdminClient, hasAdminClient } from "@/lib/supabase/admin";

/**
 * Daily Vercel cron (see vercel.json). Supabase free projects pause after ~7 days
 * without database activity; public pages are cached, so this tiny read keeps it awake.
 */
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  if (!hasAdminClient()) {
    return NextResponse.json({ ok: false, error: "Supabase not configured" }, { status: 503 });
  }

  const { error } = await createAdminClient()
    .from("contact_submissions")
    .select("id", { head: true, count: "exact" });

  if (error) {
    console.error("[keep-alive] Supabase query failed", error);
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  return NextResponse.json({ ok: true });
}
