import Link from "next/link";
import { userClient } from "@/lib/supabase/server";
import CourseCard from "@/components/CourseCard";
import { site } from "@/lib/site";

export default async function Home() {
  const db = await userClient();
  const { data } = await db.from("courses").select("slug,title,category,level,price_inr,summary").order("id").limit(200);
  const featured = Object.values(Object.fromEntries((data || []).map((c) => [c.category, c]))).slice(0, 9);
  const focus = [
    ["Advanced Training & Skill Development", "Structured modules with self-check assessments."],
    ["Law, Ethics & Public Safety", "Constitutional duties, the new criminal laws and human rights."],
    ["Modern Policing & Forensic Technologies", "Digital evidence, cyber awareness and forensic principles."],
    ["Leadership & Crisis Management", "Command, communication and incident response."],
  ];
  return (
    <>
      <section className="hero">
        <h1>{site.name}</h1>
        <p><strong>{site.tagline}</strong></p>
        <p>A centre for excellence in police leadership, safety and public service.</p>
        <Link className="btn" href="/courses">Explore courses</Link>
      </section>
      <h2>Our focus</h2>
      <div className="grid">{focus.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      <h2>Start learning</h2>
      <div className="grid">{featured.map((c) => <CourseCard key={c.slug} c={c} />)}</div>
    </>
  );
}
