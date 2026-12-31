import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { courseState } from "@/lib/access";
import { adminClient } from "@/lib/supabase/server";

async function markDone(form) {
  "use server";
  const slug = String(form.get("slug"));
  const id = String(form.get("id"));
  const { user, course, outline, full } = await courseState(slug);
  const i = outline.findIndex((x) => `${x.m}-${x.l}` === id);
  if (!user || !full || i < 0) redirect(`/learn/${slug}`);
  const { error } = await adminClient().from("progress").upsert(
    { user_id: user.id, course_id: course.id, module_no: outline[i].m, lesson_no: outline[i].l },
    { onConflict: "user_id,course_id,module_no,lesson_no", ignoreDuplicates: true });
  if (error) throw error;
  const next = outline[i + 1];
  redirect(next ? `/learn/${slug}/${next.m}-${next.l}` : `/learn/${slug}`);
}

export default async function Lesson({ params }) {
  const { slug, lesson } = await params;
  const { db, course, outline, full, done } = await courseState(slug);
  const i = outline.findIndex((x) => `${x.m}-${x.l}` === lesson);
  if (i < 0) notFound();
  const { m, l, title, module } = outline[i];
  // Row level security returns nothing if this visitor may not read the lesson.
  const { data } = await db.from("lessons").select("body").eq("course_id", course.id).eq("module_no", m).eq("lesson_no", l).maybeSingle();
  if (!data) redirect(`/courses/${slug}`);
  const prev = outline[i - 1];
  return (
    <div className="narrow">
      <p className="tag"><Link href={`/learn/${slug}`}>{course.title}</Link> · Lesson {i + 1} of {outline.length} · {module}</p>
      <h1>{title}</h1>
      <div className="lesson">{data.body}</div>
      {full ? (
        <form action={markDone}>
          <input type="hidden" name="slug" value={slug} />
          <input type="hidden" name="id" value={lesson} />
          <button className="btn">{done.has(`${m}.${l}`) ? "Continue" : "Mark complete and continue"}</button>
        </form>
      ) : <p><Link className="btn" href={`/courses/${slug}`}>Unlock the full course</Link></p>}
      {prev && full && <p><Link href={`/learn/${slug}/${prev.m}-${prev.l}`}>← Previous lesson</Link></p>}
    </div>
  );
}
