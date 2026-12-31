import Link from "next/link";
import { rupees } from "@/lib/site";
import { category } from "@/lib/categories";

export default function CourseCard({ c }) {
  const k = category(c.category);
  return (
    <Link href={`/courses/${c.slug}`} className="course">
      <span className="cover" style={{ background: `linear-gradient(135deg, ${k.color}, #0b1f4d)` }}>
        <span aria-hidden="true">{k.icon}</span><em>{c.level}</em>
      </span>
      <span className="body">
        <small>{c.category}</small>
        <strong>{c.title}</strong>
        <span className="sum">{c.summary}</span>
        <span className="meta"><span>20 lessons · Certificate</span><b>{rupees(c.price_inr)}</b></span>
      </span>
    </Link>
  );
}
