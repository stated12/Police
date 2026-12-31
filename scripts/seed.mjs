// Loads content/*.json into Supabase. Safe to re-run.
import { readdirSync, readFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const check = ({ data, error }) => { if (error) throw error; return data; };
const files = readdirSync("content").filter((f) => f.endsWith(".json")).sort();

for (const file of files) {
  const c = JSON.parse(readFileSync(`content/${file}`, "utf8"));
  const { modules, assessment, ...course } = c;
  course.syllabus = modules.map((m) => ({ title: m.title, lessons: m.lessons.map((l) => l.title) }));
  const row = check(await db.from("courses").upsert(course, { onConflict: "slug" }).select("id").single());
  const lessons = modules.flatMap((m, i) => m.lessons.map((l, j) => ({
    course_id: row.id, module_no: i + 1, lesson_no: j + 1, module_title: m.title,
    title: l.title, body: l.body, is_free: i === 0 && j === 0,
  })));
  check(await db.from("lessons").upsert(lessons, { onConflict: "course_id,module_no,lesson_no" }));
  check(await db.from("quizzes").upsert({ course_id: row.id, questions: assessment }));
  console.log("seeded", c.slug);
}
console.log(`Done: ${files.length} courses`);
