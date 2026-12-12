import { isDatabaseConfigured, query } from "../../lib/analytics/db";
import {
  EVENT_NAMES,
  classifySource,
  clientIp,
  geo,
  isAdminRequest,
  isBot,
  isOwnReferrer,
  parseUserAgent,
  referrerHost,
  visitorId,
} from "../../lib/analytics/server";

export const config = { api: { bodyParser: { sizeLimit: "4kb" } } };

function text(value, max) {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : null;
}

function parseBody(body) {
  // sendBeacon posts text/plain to avoid a CORS preflight, so the body may arrive as a string.
  if (typeof body === "string") {
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body && typeof body === "object" ? body : null;
}

function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // sendBeacon on some browsers omits Origin for same-origin requests
  try {
    return new URL(origin).host === req.headers.host;
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return void res.status(405).end();
  }
  // Tracking must never break the site: always answer 204 to the browser.
  res.status(204);

  const userAgent = String(req.headers["user-agent"] || "");
  if (!isDatabaseConfigured() || !sameOrigin(req) || isBot(userAgent) || isAdminRequest(req)) {
    return void res.end();
  }

  const body = parseBody(req.body);
  const name = body && text(body.name, 40);
  const path = body && text(body.path, 300);
  if (!name || !EVENT_NAMES.has(name) || !path || !path.startsWith("/") || path.startsWith("/admin")) {
    return void res.end();
  }

  const { device, browser } = parseUserAgent(userAgent);
  const { country, city } = geo(req);

  // Source is only recorded on the first page of a visit; later events inherit nothing,
  // which keeps "Sources" counting arrivals rather than every click.
  let source = null;
  let referrer = null;
  let utmSource = null;
  let utmMedium = null;
  let utmCampaign = null;
  const rawReferrer = text(body.referrer, 500);
  // A full page load coming from our own site (plain <a href>) is not a new arrival.
  if (name === "pageview" && body.landing === true && !isOwnReferrer(rawReferrer, req.headers.host)) {
    referrer = referrerHost(rawReferrer, req.headers.host);
    utmSource = text(body.utm_source, 80);
    utmMedium = text(body.utm_medium, 80);
    utmCampaign = text(body.utm_campaign, 120);
    source = classifySource({ host: referrer, utmSource, gclid: body.gclid === true });
  }

  try {
    await query(
      `INSERT INTO analytics_events
         (name, path, label, detail, visitor, source, referrer, utm_source, utm_medium, utm_campaign,
          device, browser, country, city)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        name,
        path,
        text(body.label, 200),
        text(body.detail, 120),
        visitorId(clientIp(req), userAgent),
        source,
        referrer,
        utmSource,
        utmMedium,
        utmCampaign,
        device,
        browser,
        country,
        city,
      ],
    );
  } catch (err) {
    console.error("[analytics] insert failed:", err.message);
  }
  return void res.end();
}
