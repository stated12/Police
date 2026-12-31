import crypto from "node:crypto";
import { adminClient } from "./supabase/server";
import { PASS } from "./site";

export async function createRazorpayOrder(amountPaise, notes) {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: JSON.stringify({ amount: amountPaise, currency: "INR", notes }),
  });
  if (!res.ok) throw new Error(`Razorpay order failed: ${res.status}`);
  return res.json();
}

export function validSignature(payload, signature, secret) {
  if (!secret || !signature) return false;
  const a = Buffer.from(crypto.createHmac("sha256", secret).update(payload).digest("hex"));
  const b = Buffer.from(String(signature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// Grants access for a paid order. Safe to call twice (browser callback + webhook).
export async function fulfil(razorpayOrderId, paymentId) {
  const db = adminClient();
  const must = ({ data, error }) => { if (error) throw error; return data; };
  const order = must(await db.from("orders").select("*").eq("razorpay_order_id", razorpayOrderId).maybeSingle());
  if (!order) return false;
  if (order.status === "refunded") return false;

  if (order.kind === "pass") {
    const expires = new Date(new Date(order.created_at).getTime() + PASS.days * 864e5).toISOString();
    must(await db.from("passes").upsert({ order_id: order.id, user_id: order.user_id, expires_at: expires }));
  } else {
    const column = order.kind === "course" ? "slug" : "category";
    const courses = must(await db.from("courses").select("id").eq(column, order.item));
    must(await db.from("enrollments").upsert(
      courses.map((c) => ({ user_id: order.user_id, course_id: c.id, order_id: order.id })),
      { onConflict: "user_id,course_id", ignoreDuplicates: true }
    ));
  }
  must(await db.from("orders").update({ status: "paid", razorpay_payment_id: paymentId }).eq("id", order.id));
  return true;
}

export async function revoke(paymentId) {
  const db = adminClient();
  const { data: order } = await db.from("orders").select("id").eq("razorpay_payment_id", paymentId).maybeSingle();
  if (!order) return;
  for (const table of ["enrollments", "passes"]) {
    const { error } = await db.from(table).delete().eq("order_id", order.id);
    if (error) throw error;
  }
  await db.from("orders").update({ status: "refunded" }).eq("id", order.id);
}
