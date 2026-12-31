"use client";
import { useState } from "react";

const loadCheckout = () => new Promise((ok, fail) => {
  if (window.Razorpay) return ok();
  const s = document.createElement("script");
  s.src = "https://checkout.razorpay.com/v1/checkout.js";
  s.onload = ok; s.onerror = fail;
  document.body.appendChild(s);
});

export default function BuyButton({ kind, item, label }) {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function buy() {
    setBusy(true); setMsg("");
    try {
      const res = await fetch("/api/checkout", { method: "POST", body: JSON.stringify({ kind, item }) });
      if (res.status === 401) return (location.href = `/login?next=${encodeURIComponent(location.pathname)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      if (data.free) return (location.href = "/dashboard");
      await loadCheckout();
      new window.Razorpay({
        key: data.key, order_id: data.orderId, amount: data.amount, currency: "INR",
        name: data.name, description: data.description, prefill: { email: data.email },
        handler: async (r) => {
          const v = await fetch("/api/verify", { method: "POST", body: JSON.stringify(r) });
          if (v.ok) location.href = "/dashboard";
          else setMsg("Payment received but not yet confirmed. Check My Learning in a few minutes before paying again.");
        },
      }).open();
    } catch (e) {
      setMsg(e.message || "Checkout could not start.");
    } finally {
      setBusy(false);
    }
  }

  return (<><button className="btn" onClick={buy} disabled={busy}>{busy ? "Please wait…" : label}</button>{msg && <p>{msg}</p>}</>);
}
