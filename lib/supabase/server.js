import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

export async function userClient() {
  const store = await cookies();
  return createServerClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try { list.forEach(({ name, value, options }) => store.set(name, value, options)); }
        catch { /* server components cannot set cookies; middleware refreshes them */ }
      },
    },
  });
}

// Bypasses row level security. Server code only.
export const adminClient = () =>
  createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });

export async function session() {
  const db = await userClient();
  const { data: { user } } = await db.auth.getUser();
  return { db, user };
}
