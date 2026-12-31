import { NextResponse } from "next/server";
import { validSignature, fulfil } from "@/lib/razorpay";

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const ok = validSignature(`${b.razorpay_order_id}|${b.razorpay_payment_id}`, b.razorpay_signature, process.env.RAZORPAY_KEY_SECRET);
  if (!ok) return NextResponse.json({ error: "Bad signature" }, { status: 400 });
  const done = await fulfil(b.razorpay_order_id, b.razorpay_payment_id);
  return NextResponse.json({ ok: done }, { status: done ? 200 : 404 });
}
