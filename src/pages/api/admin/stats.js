import { isDatabaseConfigured } from "../../../lib/analytics/db";
import { isAdminRequest, resolveRange } from "../../../lib/analytics/server";
import { getDashboard } from "../../../lib/analytics/stats";

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!isAdminRequest(req)) return void res.status(401).json({ error: "Not signed in." });
  if (!isDatabaseConfigured()) {
    return void res.status(503).json({ error: "Database is not connected. Add Neon in Vercel → Storage." });
  }
  try {
    const data = await getDashboard(resolveRange(req.query));
    return void res.status(200).json(data);
  } catch (err) {
    console.error("[analytics] stats failed:", err);
    return void res.status(500).json({ error: "Could not load analytics. Check the server logs." });
  }
}
