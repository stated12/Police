import { NextResponse } from "next/server";
import { session, adminClient } from "@/lib/supabase/server";
import { createRazorpayOrder } from "@/lib/razorpay";
import { site, PASS, BUNDLE_INR } from "@/lib/site";

const fail = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  const { user } = await session();
  if (!user) return fail("Please sign in", 401);
  const { kind, item } = await req.json().catch(() => ({}));
  const db = adminClient();

  // Price is always decided here, never taken from the browser.
  let inr, description;
  if (kind === "pass" && item === PASS.key) { inr = PASS.inr; description = PASS.label; }
  else if (kind === "bundle") {
    const { count } = await db.from("courses").select("id", { count: "exact", head: true }).eq("category", item);
    if (!count) return fail("Unknown bundle", 404);
    inr = BUNDLE_INR; description = `${item} bundle`;
  } else if (kind === "course") {
    const { data: c } = await db.from("courses").select("id,title,price_inr").eq("slug", item).eq("published", true).maybeSingle();
    if (!c) return fail("Unknown course", 404);
    if (c.price_inr === 0) {
      const { error } = await db.from("enrollments").upsert({ user_id: user.id, course_id: c.id }, { onConflict: "user_id,course_id", ignoreDuplicates: true });
      return error ? fail("Could not enrol", 500) : NextResponse.json({ free: true });
    }
    inr = c.price_inr; description = c.title;
  } else return fail("Unknown item");

  const order = await createRazorpayOrder(inr * 100, { kind, item, user_id: user.id });
  const { error } = await db.from("orders").insert({ user_id: user.id, kind, item, amount_paise: inr * 100, razorpay_order_id: order.id });
  if (error) return fail("Could not save order", 500);
  return NextResponse.json({ key: process.env.RAZORPAY_KEY_ID, orderId: order.id, amount: order.amount, name: site.name, description, email: user.email });
}
