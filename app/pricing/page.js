import Link from "next/link";
import { userClient } from "@/lib/supabase/server";
import BuyButton from "@/components/BuyButton";
import { PASS, BUNDLE_INR, rupees } from "@/lib/site";

export const metadata = { title: "Pricing" };

export default async function Pricing() {
  const db = await userClient();
  const { data } = await db.from("courses").select("category").limit(500);
  const cats = [...new Set((data || []).map((c) => c.category))];
  return (
    <>
      <h1>Pricing</h1>
      <div className="card">
        <h2>{PASS.label}: {rupees(PASS.inr)}</h2>
        <p>Every course for {PASS.days} days. One payment, no auto-renewal.</p>
        <BuyButton kind="pass" item={PASS.key} label="Get the pass" />
      </div>
      <h2>Category bundles</h2>
      <div className="grid">
        {cats.map((c) => (
          <div className="card" key={c}><h3>{c}</h3><p className="price">{rupees(BUNDLE_INR)}</p><BuyButton kind="bundle" item={c} label="Buy bundle" /></div>
        ))}
      </div>
      <h2>For institutes and security agencies</h2>
      <p>Group licences, private batches and on-site workshops. <Link href="/contact">Send an enquiry</Link>.</p>
    </>
  );
}
