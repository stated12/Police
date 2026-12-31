import Link from "next/link";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const serif = Merriweather({ subsets: ["latin"], weight: ["700", "900"], variable: "--serif" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: "Online courses in police leadership, law, public safety and modern policing from a private learning academy in India.",
};

const links = [["/courses", "Courses"], ["/pricing", "Pricing"], ["/about", "About"], ["/mentor", "Lead Mentor"], ["/verify", "Verify Certificate"], ["/dashboard", "My Learning"]];

export default function Layout({ children }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <header>
          <div className="wrap bar">
            <Link href="/" className="brand"><img src="/logo.png" alt="" /><span>Private Police<small>Learning Academy</small></span></Link>
            <Link href="/login" className="btn small">Sign in</Link>
          </div>
          <nav className="wrap">{links.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
        </header>
        <main>{children}</main>
        <footer>
          <div className="wrap">
            <p><strong>{site.motto}</strong></p>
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
