import { clearSessionCookie } from "../../../lib/analytics/server";

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return void res.status(405).end();
  }
  res.setHeader("Set-Cookie", clearSessionCookie());
  return void res.status(200).json({ ok: true });
}
