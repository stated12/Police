import { NextResponse } from "next/server";
import { userClient } from "@/lib/supabase/server";

export async function GET(req) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  let next = new URL(url.searchParams.get("next") || "/dashboard", url.origin);
  if (next.origin !== url.origin) next = new URL("/dashboard", url.origin); // block open redirects
  if (code) await (await userClient()).auth.exchangeCodeForSession(code);
  return NextResponse.redirect(next);
}
