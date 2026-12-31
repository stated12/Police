import { redirect } from "next/navigation";

export const metadata = { title: "Verify a certificate" };

async function lookup(form) {
  "use server";
  // Accepts a bare ID or a pasted verification link.
  const id = String(form.get("code") || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  redirect(id ? `/verify/${id[0].toLowerCase()}` : "/verify?bad=1");
}

export default async function VerifyHome({ searchParams }) {
  const { bad } = await searchParams;
  return (
    <div className="narrow">
      <h1>Verify a certificate</h1>
      <p>Enter the Certificate ID printed on the certificate.</p>
      {bad && <p><strong>That is not a valid Certificate ID.</strong></p>}
      <form action={lookup}>
        <input name="code" placeholder="Certificate ID" required />
        <button className="btn">Verify</button>
      </form>
    </div>
  );
}
