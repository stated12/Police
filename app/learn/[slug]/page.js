import Link from "next/link";
import { courseState } from "@/lib/access";

export default async function Learn({ params }) {
  const { slug } = await params;
  const { course, outline, full, done, complete } = await courseState(slug);
  const read = outline.filter((x) => done.has(`${x.m}.${x.l}`)).length;
  return (
    <div className="narrow">
      <h1>{course.title}</h1>
      {full && <p>{read} of {outline.length} lessons complete<br /><progress value={read} max={outline.length} /></p>}
      <ol className="outline">
        {outline.map((x, i) => (
          <li key={i}>
            {full || i === 0
              ? <Link href={`/learn/${slug}/${x.m}-${x.l}`}>{x.title}</Link>
              : <span className="tag">🔒 {x.title}</span>}
            {done.has(`${x.m}.${x.l}`) && " ✔"}
          </li>
        ))}
      </ol>
      {!full && <p><Link className="btn" href={`/courses/${slug}`}>Unlock the full course</Link></p>}
      {full && (complete
        ? <p><Link className="btn" href={`/learn/${slug}/exam`}>Take the final assessment</Link></p>
        : <p className="tag">The final assessment opens after you complete every lesson.</p>)}
    </div>
  );
}
