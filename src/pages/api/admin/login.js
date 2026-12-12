import { checkPassword, clientIp, createSessionCookie, isAdminConfigured } from "../../../lib/analytics/server";

// Per-instance brute-force brake. Not a hard guarantee across instances, so use a long password.
const failures = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;

function tooManyAttempts(ip) {
  const entry = failures.get(ip);
  if (!entry || Date.now() - entry.first > WINDOW_MS) return false;
  return entry.count >= MAX_FAILURES;
}

function recordFailure(ip) {
  const entry = failures.get(ip);
  if (!entry || Date.now() - entry.first > WINDOW_MS) failures.set(ip, { first: Date.now(), count: 1 });
  else entry.count += 1;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return void res.status(405).json({ error: "Method not allowed" });
  }
  if (!isAdminConfigured()) {
    return void res.status(503).json({ error: "Admin login is not set up. Add ADMIN_PASSWORD in Vercel." });
  }

  const ip = clientIp(req);
  if (tooManyAttempts(ip)) {
    return void res.status(429).json({ error: "Too many attempts. Try again in 15 minutes." });
  }

  if (!checkPassword(req.body?.password)) {
    recordFailure(ip);
    await new Promise((r) => setTimeout(r, 800));
    return void res.status(401).json({ error: "Wrong password." });
  }

  failures.delete(ip);
  res.setHeader("Set-Cookie", createSessionCookie());
  return void res.status(200).json({ ok: true });
}
