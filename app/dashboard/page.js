import Link from "next/link";
import { redirect } from "next/navigation";
import { session, userClient } from "@/lib/supabase/server";

export const metadata = { title: "My Learning" };

async function signOut() {
  "use server";
  const db = await userClient();
  await db.auth.signOut();
  redirect("/");
}

export default async function Dashboard() {
  const { db, user } = await session();
  if (!user) redirect("/login?next=/dashboard");
  const [{ data: mine }, { data: passes }, { data: certs }] = await Promise.all([
    db.from("enrollments").select("courses(slug,title)"),
    db.from("passes").select("expires_at").gt("expires_at", new Date().toISOString()),
    db.from("certificates").select("code,score,courses(title)"),
  ]);
  return (
    <div className="narrow">
      <h1>My Learning</h1>
      <p className="tag">{user.email}</p>
      {passes?.length > 0 && <p>Your all-access pass is active. <Link href="/courses">Open any course</Link>.</p>}
      <ul>{(mine || []).map((e) => <li key={e.courses.slug}><Link href={`/learn/${e.courses.slug}`}>{e.courses.title}</Link></li>)}</ul>
      {!mine?.length && !passes?.length && <p>No courses yet. <Link href="/courses">Browse courses</Link>.</p>}
      <h2>Certificates</h2>
      <ul>{(certs || []).map((c) => <li key={c.code}><Link href={`/verify/${c.code}`}>{c.courses.title} ({c.score}%)</Link></li>)}</ul>
      <form action={signOut}><button className="btn">Sign out</button></form>
    </div>
  );
}
