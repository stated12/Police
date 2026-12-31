import { userClient } from "@/lib/supabase/server";
import CourseCard from "@/components/CourseCard";

export const metadata = { title: "All courses" };

export default async function Courses({ searchParams }) {
  const { q = "", category = "" } = await searchParams;
  const db = await userClient();
  const { data, error } = await db.from("courses").select("slug,title,category,level,price_inr,summary").order("id").limit(500);
  const all = data || [];
  const cats = [...new Set(all.map((c) => c.category))];
  const list = all.filter((c) =>
    (!category || c.category === category) && (c.title + c.summary).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <h1>All courses</h1>
      <form>
        <input name="q" defaultValue={q} placeholder="Search courses" />
        <select name="category" defaultValue={category}>
          <option value="">All categories</option>
          {cats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="btn">Search</button>
      </form>
      {error && <p><strong>Courses could not be loaded. Please try again shortly.</strong></p>}
      {!error && !all.length && <p>Courses are being added. Please check back soon.</p>}
      <p>{list.length} courses</p>
      <div className="grid">{list.map((c) => <CourseCard key={c.slug} c={c} />)}</div>
    </>
  );
}
