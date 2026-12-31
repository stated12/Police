import { redirect } from "next/navigation";
import { session, adminClient } from "@/lib/supabase/server";
import { loadCourses } from "@/lib/load-courses";
import { rupees } from "@/lib/site";

export const metadata = { title: "Admin", robots: { index: false } };
export const maxDuration = 300;

// Checked on the page AND inside every action: actions can be called directly.
async function requireAdmin() {
  const { user } = await session();
  if (!user) redirect("/login?next=/admin");
  const allowed = (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (!user.email_confirmed_at || !allowed.includes(user.email.toLowerCase())) redirect("/dashboard");
}

async function load() {
  "use server";
  await requireAdmin();
  let result;
  try { result = `loaded=${await loadCourses(adminClient())}`; }
  catch (e) { result = `error=${encodeURIComponent(e.message.slice(0, 300))}`; }
  redirect(`/admin?${result}`);
}

export default async function Admin({ searchParams }) {
  await requireAdmin();
  const { loaded, error } = await searchParams;
  const db = adminClient();
  const count = (t) => db.from(t).select("*", { count: "exact", head: true });
  const [courses, certs, orders, leads] = await Promise.all([
    count("courses"), count("certificates"),
    db.from("orders").select("amount_paise").eq("status", "paid").limit(1000),
    db.from("leads").select("*").order("id", { ascending: false }).limit(50),
  ]);
  const revenue = (orders.data || []).reduce((sum, o) => sum + o.amount_paise, 0) / 100;
  return (
    <div className="narrow">
      <h1>Admin</h1>
      {loaded && <p className="card"><strong>Done. {loaded} courses loaded.</strong></p>}
      {(error || courses.error) && <p className="card"><strong>Database error:</strong> {error || courses.error.message || "check that schema.sql has been run and the Supabase keys are correct."}</p>}
      <div className="card">
        <p>Courses: <b>{courses.count ?? 0}</b><br />Paid orders: <b>{orders.data?.length ?? 0}</b><br />Revenue: <b>{rupees(revenue)}</b><br />Certificates issued: <b>{certs.count ?? 0}</b></p>
        <form action={load}><button className="btn">Load courses</button></form>
        <p className="tag">Takes a minute or two. Stay on this page. Safe to tap again.</p>
      </div>
      <h2>Enquiries</h2>
      {(leads.data || []).map((l) => (
        <div className="card" key={l.id}><strong>{l.name}</strong> · {l.interest}<br />{l.email} {l.phone}<p>{l.message}</p></div>
      ))}
      {!leads.data?.length && <p>No enquiries yet.</p>}
    </div>
  );
}
