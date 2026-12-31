import Link from "next/link";
import { redirect } from "next/navigation";
import { courseState } from "@/lib/access";
import { adminClient } from "@/lib/supabase/server";
import { PASS_MARK } from "@/lib/site";

export const metadata = { title: "Final assessment", robots: { index: false } };

const loadQuiz = async (courseId) =>
  (await adminClient().from("quizzes").select("questions").eq("course_id", courseId).single()).data.questions;

// Both checks run again here: a page guard alone does not protect a server action.
async function eligible(slug) {
  const state = await courseState(slug);
  if (!state.user || !state.full || !state.complete) redirect(`/learn/${slug}`);
  return state;
}

async function grade(form) {
  "use server";
  const slug = String(form.get("slug"));
  const name = String(form.get("name") || "").trim().slice(0, 80);
  const { user, course } = await eligible(slug);
  if (!name) redirect(`/learn/${slug}/exam`);
  const questions = await loadQuiz(course.id);
  const right = questions.filter((q, i) => Number(form.get(`q${i}`) ?? -1) === q.answer).length;
  const score = Math.round((right / questions.length) * 100);
  if (score < PASS_MARK) redirect(`/learn/${slug}/exam?score=${score}`);
  const { data, error } = await adminClient().from("certificates")
    .upsert({ user_id: user.id, course_id: course.id, name, score }, { onConflict: "user_id,course_id" })
    .select("code").single();
  if (error) throw error;
  redirect(`/verify/${data.code}`);
}

export default async function Exam({ params, searchParams }) {
  const { slug } = await params;
  const { score } = await searchParams;
  const { course } = await eligible(slug);
  const questions = await loadQuiz(course.id); // only q and options are rendered
  return (
    <div className="narrow">
      <p className="tag"><Link href={`/learn/${slug}`}>← {course.title}</Link></p>
      <h1>Final assessment</h1>
      <p>Score {PASS_MARK}% or more to receive your certificate.</p>
      {score && <p><strong>You scored {score}%. Review the lessons and try again.</strong></p>}
      <form action={grade}>
        <input type="hidden" name="slug" value={slug} />
        {questions.map((x, i) => (
          <fieldset key={i}>
            <legend>{i + 1}. {x.q}</legend>
            {x.options.map((o, j) => <label key={j}><input type="radio" name={`q${i}`} value={j} required />{o}</label>)}
          </fieldset>
        ))}
        <input name="name" placeholder="Name to print on your certificate" required maxLength={80} />
        <button className="btn">Submit assessment</button>
      </form>
    </div>
  );
}
