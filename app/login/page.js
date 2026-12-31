"use client";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";

export default function Login() {
  const [msg, setMsg] = useState("");
  const client = () => createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const redirectTo = () => {
    const next = new URLSearchParams(location.search).get("next") || "/dashboard";
    return `${location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
  };
  async function email(e) {
    e.preventDefault();
    const address = new FormData(e.currentTarget).get("email");
    const { error } = await client().auth.signInWithOtp({ email: address, options: { emailRedirectTo: redirectTo() } });
    setMsg(error ? error.message : "Check your email for the sign-in link.");
  }
  return (
    <div className="narrow">
      <h1>Sign in</h1>
      <p><button className="btn" onClick={() => client().auth.signInWithOAuth({ provider: "google", options: { redirectTo: redirectTo() } })}>Continue with Google</button></p>
      <form onSubmit={email}>
        <input type="email" name="email" placeholder="you@example.com" required />
        <button className="btn">Email me a link</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
