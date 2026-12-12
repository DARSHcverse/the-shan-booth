import { useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import s from "../../components/admin/admin.module.css";
import { isAdminRequest } from "../../lib/analytics/server";

export async function getServerSideProps({ req, res }) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  if (isAdminRequest(req)) {
    return { redirect: { destination: "/admin", permanent: false } };
  }
  return { props: {} };
}

export default function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || "Sign-in failed.");
      router.replace("/admin");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <div className={s.root}>
      <Head>
        <title>Sign in | The Shan Booth admin</title>
      </Head>
      <div className={s.loginWrap}>
        <form className={s.loginCard} onSubmit={submit}>
          <h1>Admin sign in</h1>
          <p className={s.sub} style={{ margin: 0 }}>
            The Shan Booth · site analytics
          </p>
          <label>
            Password
            <input
              className={s.input}
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoFocus
            />
          </label>
          {error && (
            <p className={s.error} role="alert">
              {error}
            </p>
          )}
          <button type="submit" className={`${s.btn} ${s.btnPrimary}`} disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
