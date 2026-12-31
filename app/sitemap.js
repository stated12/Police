import { readdirSync } from "node:fs";

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const courses = readdirSync("content").filter((f) => f.endsWith(".json"))
    .map((f) => `/courses/${f.replace(/^\d+-/, "").replace(".json", "")}`);
  return ["", "/courses", "/pricing", "/about", "/mentor", "/contact", "/verify", ...courses].map((p) => ({ url: base + p }));
}
