// Loads content/*.json into Supabase. Safe to re-run. Used by /admin and scripts/seed.mjs.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const check = ({ data, error }) => { if (error) throw new Error(error.message); return data; };

export async function loadCourses(db) {
  const dir = join(process.cwd(), "content");
  const files = readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  for (const file of files) {
    const { modules, assessment, ...course } = JSON.parse(readFileSync(join(dir, file), "utf8"));
    course.syllabus = modules.map((m) => ({ title: m.title, lessons: m.lessons.map((l) => l.title) }));
    const row = check(await db.from("courses").upsert(course, { onConflict: "slug" }).select("id").single());
    const lessons = modules.flatMap((m, i) => m.lessons.map((l, j) => ({
      course_id: row.id, module_no: i + 1, lesson_no: j + 1, module_title: m.title,
      title: l.title, body: l.body, is_free: i === 0 && j === 0,
    })));
    check(await db.from("lessons").upsert(lessons, { onConflict: "course_id,module_no,lesson_no" }));
    check(await db.from("quizzes").upsert({ course_id: row.id, questions: assessment }));
  }
  return files.length;
}
