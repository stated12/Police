import Link from "next/link";
import { notFound } from "next/navigation";
import { userClient } from "@/lib/supabase/server";
import BuyButton from "@/components/BuyButton";
import { rupees, BUNDLE_INR, PASS } from "@/lib/site";

export default async function Course({ params }) {
  const { slug } = await params;
  const db = await userClient();
  const { data: c } = await db.from("courses").select("*").eq("slug", slug).maybeSingle();
  if (!c) notFound();
  return (
    <div className="narrow">
      <p className="tag">{c.category} · {c.level}</p>
      <h1>{c.title}</h1>
      <p>{c.description}</p>
      <p className="price">{rupees(c.price_inr)}</p>
      <BuyButton kind="course" item={c.slug} label={c.price_inr ? "Buy this course" : "Enrol free"} />
      <p><Link href={`/learn/${c.slug}`}>Read the free first lesson or continue learning →</Link></p>
      <p className="tag">Or get this category ({rupees(BUNDLE_INR)}) or every course for a year ({rupees(PASS.inr)}) on the <Link href="/pricing">pricing page</Link>.</p>
      <h2>What you will learn</h2>
      <ul>{c.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
      <h2>Syllabus</h2>
      {c.syllabus.map((m, i) => (
        <details key={m.title} className="card" open={i === 0}>
          <summary>Module {i + 1}: {m.title}</summary>
          <ol>{m.lessons.map((l) => <li key={l}>{l}</li>)}</ol>
        </details>
      ))}
    </div>
  );
}
