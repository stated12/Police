import Link from "next/link";
import { userClient } from "@/lib/supabase/server";
import CourseCard from "@/components/CourseCard";
import { categories } from "@/lib/categories";
import { site, PASS, rupees } from "@/lib/site";

export default async function Home() {
  const db = await userClient();
  const { data } = await db.from("courses").select("slug,title,category,level,price_inr,summary").eq("price_inr", 0).order("id").limit(6);
  const free = data || [];
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <p className="eyebrow">{site.tagline}</p>
            <h1>Police leadership, law and public safety, learned properly.</h1>
            <p className="lead">Self-paced online courses with a final assessment and a certificate anyone can verify.</p>
            <p className="actions">
              <Link className="btn" href="/courses">Explore courses</Link>
              <Link className="btn ghost" href="/pricing">All-Access Pass {rupees(PASS.inr)}</Link>
            </p>
          </div>
          <img src="/logo.png" alt={site.name} className="hero-logo" />
        </div>
        <ul className="wrap stats">
          <li><b>100</b>Courses</li><li><b>2,000</b>Lessons</li><li><b>10</b>Subject areas</li><li><b>10</b>Free courses</li>
        </ul>
      </section>

      <section className="wrap">
        <h2 className="center">Choose your subject</h2>
        <div className="cats">
          {categories.map((c) => (
            <Link key={c.name} href={`/courses?category=${encodeURIComponent(c.name)}`} className="cat" style={{ borderTopColor: c.color }}>
              <span aria-hidden="true">{c.icon}</span><strong>{c.name}</strong><small>{c.blurb}</small>
            </Link>
          ))}
        </div>
      </section>

      {free.length > 0 && (
        <section className="wrap">
          <h2 className="center">Start free</h2>
          <div className="grid">{free.map((c) => <CourseCard key={c.slug} c={c} />)}</div>
        </section>
      )}

      <section className="band">
        <div className="wrap">
          <h2 className="center">How it works</h2>
          <ol className="steps">
            <li><b>1</b><strong>Enrol</strong>Pick a free course, a single course, a bundle or the pass.</li>
            <li><b>2</b><strong>Learn</strong>Work through 20 lessons at your own pace.</li>
            <li><b>3</b><strong>Assess</strong>The final exam opens once every lesson is complete.</li>
            <li><b>4</b><strong>Certify</strong>Print your certificate. Anyone can check its ID online.</li>
          </ol>
        </div>
      </section>

      <section className="wrap people">
        <div className="card">
          <img src="/founder.jpg" alt="Avdhesh Kumbhar" />
          <div><small>Founder</small><h3>Avdhesh Kumbhar</h3><p>Founder of ISTS Think Tank.</p><Link href="/about">About us →</Link></div>
        </div>
        <div className="card">
          <span className="monogram">BP</span>
          <div><small>Lead Mentor</small><h3>{site.leadMentor}</h3><p>Guides the academy's learning focus.</p><Link href="/mentor">Meet the mentor →</Link></div>
        </div>
      </section>
    </>
  );
}
