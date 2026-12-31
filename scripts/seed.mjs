// Loads content/*.json into Supabase. Safe to re-run.
import { createClient } from "@supabase/supabase-js";
import { loadCourses } from "../lib/load-courses.js";

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
console.log(`Done: ${await loadCourses(db)} courses`);
