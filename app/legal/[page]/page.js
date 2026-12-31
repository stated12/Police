import { notFound } from "next/navigation";
import { site } from "@/lib/site";

// Starting drafts. Have a lawyer review them before launch.
const pages = {
  terms: ["Terms of Use", [
    `This site is run by ${site.legalName}. ${site.disclaimer}`,
    "A purchase gives one person a non-transferable licence to study the content. Do not copy, resell or share it.",
    "Courses are educational and are not legal advice. Laws change; check the current official text before acting.",
    "We may suspend accounts that misuse the service. Disputes are subject to Indian law.",
  ]],
  privacy: ["Privacy Policy", [
    "We collect your email, the name you put on certificates, your purchases and assessment results, and anything you send through the contact form.",
    "Accounts and data are stored with Supabase, the site is hosted on Vercel, and payments are processed by Razorpay. We do not store card or bank details.",
    "We do not sell your data.",
    `To access, correct or delete your data, or to raise a grievance, write to ${site.email}.`,
  ]],
  refunds: ["Refund and Cancellation Policy", [
    "You may request a full refund within 7 days of purchase if you have not passed an assessment or received a certificate for the items bought.",
    `Write to ${site.email} with your payment ID. Approved refunds go to the original payment method, usually within 5 to 7 working days.`,
    "Access ends when a refund is processed.",
  ]],
  delivery: ["Delivery Policy", [
    "All products are digital. Nothing is shipped.",
    "Access is normally granted immediately after payment, under My Learning.",
    `If access has not appeared within 24 hours, write to ${site.email}.`,
  ]],
};

export default async function Legal({ params }) {
  const page = pages[(await params).page];
  if (!page) notFound();
  return (<div className="narrow"><h1>{page[0]}</h1>{page[1].map((p) => <p key={p}>{p}</p>)}</div>);
}
