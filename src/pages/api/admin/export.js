import { isDatabaseConfigured } from "../../../lib/analytics/db";
import { isAdminRequest, resolveRange } from "../../../lib/analytics/server";
import { getExportRows } from "../../../lib/analytics/stats";

const COLUMNS = [
  "local_time", "name", "path", "label", "detail", "source", "referrer",
  "utm_source", "utm_medium", "utm_campaign", "device", "browser", "country", "city",
];

function csvCell(value) {
  if (value === null || value === undefined) return "";
  let s = value instanceof Date ? value.toISOString().replace("T", " ").slice(0, 19) : String(value);
  // Neutralise spreadsheet formula injection from visitor-supplied text.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (!isAdminRequest(req)) return void res.status(401).end("Not signed in.");
  if (!isDatabaseConfigured()) return void res.status(503).end("Database is not connected.");

  const range = resolveRange(req.query);
  try {
    const rows = await getExportRows(range);
    const csv = [COLUMNS.join(","), ...rows.map((r) => COLUMNS.map((c) => csvCell(r[c])).join(","))].join("\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="shan-booth-analytics-${range.from}_to_${range.to}.csv"`);
    return void res.status(200).send(csv);
  } catch (err) {
    console.error("[analytics] export failed:", err);
    return void res.status(500).end("Export failed.");
  }
}
