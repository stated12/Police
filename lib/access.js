import { notFound } from "next/navigation";
import { session } from "./supabase/server";

export async function hasAccess(db, userId, courseId) {
  const [{ data: e }, { data: p }] = await Promise.all([
    db.from("enrollments").select("course_id").eq("user_id", userId).eq("course_id", courseId).maybeSingle(),
    db.from("passes").select("order_id").eq("user_id", userId).gt("expires_at", new Date().toISOString()).limit(1),
  ]);
  return Boolean(e) || Boolean(p?.length);
}

// Course, outline and this learner's progress, shared by the learning pages.
export async function courseState(slug) {
  const { db, user } = await session();
  const { data: course } = await db.from("courses").select("id,title,slug,syllabus").eq("slug", slug).maybeSingle();
  if (!course) notFound();
  const outline = course.syllabus.flatMap((m, i) =>
    m.lessons.map((title, j) => ({ m: i + 1, l: j + 1, title, module: m.title })));
  const full = user ? await hasAccess(db, user.id, course.id) : false;
  const { data: rows } = user
    ? await db.from("progress").select("module_no,lesson_no").eq("course_id", course.id)
    : { data: [] };
  const done = new Set((rows || []).map((r) => `${r.module_no}.${r.lesson_no}`));
  const complete = outline.every((x) => done.has(`${x.m}.${x.l}`));
  return { db, user, course, outline, full, done, complete };
}
