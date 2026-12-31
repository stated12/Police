import { redirect } from "next/navigation";
import { adminClient } from "@/lib/supabase/server";
import { site } from "@/lib/site";

export const metadata = { title: "Contact" };

async function send(form) {
  "use server";
  if (form.get("website")) redirect("/contact?sent=1"); // honeypot
  const f = (k, n) => String(form.get(k) || "").trim().slice(0, n);
  const { error } = await adminClient().from("leads").insert({
    name: f("name", 100), email: f("email", 200), phone: f("phone", 20), interest: f("interest", 50), message: f("message", 2000),
  });
  redirect(error ? "/contact?failed=1" : "/contact?sent=1");
}

export default async function Contact({ searchParams }) {
  const { sent, failed } = await searchParams;
  return (
    <div className="narrow">
      <h1>Contact us</h1>
      <p>{site.legalName}<br />{site.address}<br />{site.email}<br />{site.phone}</p>
      {sent && <p><strong>Thank you. We will get back to you.</strong></p>}
      {failed && <p><strong>Your message was not sent. Please email us instead.</strong></p>}
      <form action={send}>
        <input name="name" placeholder="Name" required />
        <input name="email" type="email" placeholder="Email" required />
        <input name="phone" placeholder="Phone (optional)" />
        <select name="interest">
          {["General", "Group or institute training", "Workshop", "Mentorship", "Sponsorship"].map((o) => <option key={o}>{o}</option>)}
        </select>
        <textarea name="message" rows={4} placeholder="Message" />
        <input name="website" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
        <button className="btn">Send</button>
      </form>
    </div>
  );
}
