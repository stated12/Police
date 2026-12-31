import Link from "next/link";
import { rupees } from "@/lib/site";

export default function CourseCard({ c }) {
  return (
    <article className="card">
      <p className="tag">{c.category} · {c.level}</p>
      <h3><Link href={`/courses/${c.slug}`}>{c.title}</Link></h3>
      <p>{c.summary}</p>
      <p className="price">{rupees(c.price_inr)}</p>
    </article>
  );
}
