import { NextResponse } from "next/server";
import { validSignature, fulfil, revoke } from "@/lib/razorpay";

// Razorpay dashboard > Webhooks: order.paid, refund.processed
export async function POST(req) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-razorpay-signature"), process.env.RAZORPAY_WEBHOOK_SECRET))
    return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const event = JSON.parse(raw);
  const payment = event.payload?.payment?.entity;
  if (event.event === "order.paid") await fulfil(event.payload.order.entity.id, payment.id);
  // Revoke only on a full refund.
  if (event.event === "refund.processed" && payment?.amount_refunded >= payment?.amount) await revoke(payment.id);
  return NextResponse.json({ ok: true });
}
