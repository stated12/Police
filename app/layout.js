import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Online courses in police leadership, law, public safety and modern policing from a private learning academy in India.",
};

export default function Layout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <header>
          <nav>
            <Link href="/" className="brand">★ {site.name}</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/about">About</Link>
            <Link href="/mentor">Lead Mentor</Link>
            <Link href="/verify">Verify Certificate</Link>
            <Link href="/dashboard">My Learning</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <div className="in">
            <p>{site.motto}</p>
            <p>{site.disclaimer}</p>
            <p>
              <Link href="/contact">Contact</Link>
              {["terms", "privacy", "refunds", "delivery"].map((p) => (
                <Link key={p} href={`/legal/${p}`}>{p[0].toUpperCase() + p.slice(1)}</Link>
              ))}
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
