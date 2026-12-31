import { existsSync } from "node:fs";
import { notFound } from "next/navigation";
import { adminClient } from "@/lib/supabase/server";
import { site } from "@/lib/site";
import PrintButton from "@/components/PrintButton";

export const metadata = { title: "Certificate verification", robots: { index: false } };

export default async function Verify({ params }) {
  const { code } = await params;
  const { data: c } = await adminClient().from("certificates")
    .select("name,score,issued_at,courses(title)").eq("code", code).maybeSingle();
  if (!c) notFound();
  // Put the Lead Mentor's own scanned signature here. Without it, a blank line is left for signing.
  const signed = existsSync("public/mentor-signature.png");
  const url = `${process.env.NEXT_PUBLIC_SITE_URL || ""}/verify/${code}`;
  return (
    <>
      <p className="narrow no-print"><strong>✔ Verified.</strong> This certificate is in our records.</p>
      <div className="certificate">
        <p className="cert-academy">{site.name}</p>
        <h1>Certificate of Completion</h1>
        <p>This certifies that</p>
        <h2>{c.name}</h2>
        <p>has completed the online course</p>
        <h3>{c.courses.title}</h3>
        <p>with an assessment score of {c.score}%, on {new Date(c.issued_at).toLocaleDateString("en-IN", { dateStyle: "long", timeZone: "Asia/Kolkata" })}.</p>
        <div className="signature">
          <div className="sign-space">{signed && <img src="/mentor-signature.png" alt="Signature of Bhavabhai Patel" />}</div>
          <p><strong>{site.leadMentor}</strong><br />Lead Mentor</p>
        </div>
        <p className="tag">Certificate ID: {code}<br />Verify at {url}<br />{site.disclaimer}</p>
      </div>
      <p className="narrow no-print"><PrintButton /></p>
    </>
  );
}
