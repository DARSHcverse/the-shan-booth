import crypto from "crypto";

export const TIME_ZONE = "Australia/Melbourne";
export const ADMIN_COOKIE = "tsb_admin";
const ADMIN_SESSION_DAYS = 30;

export const EVENT_NAMES = new Set([
  "pageview",
  "link_click",
  "cta_click",
  "package_click",
  "phone_click",
  "email_click",
  "outbound_click",
  "quote_submit",
  "booking_submit",
  "contact_submit",
]);

// ---------- request parsing ----------

export function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (forwarded) return String(forwarded).split(",")[0].trim();
  return req.headers["x-real-ip"] || req.socket?.remoteAddress || "";
}

function decodeHeader(value) {
  if (!value) return null;
  try {
    return decodeURIComponent(String(value)).slice(0, 80);
  } catch {
    return String(value).slice(0, 80);
  }
}

export function geo(req) {
  return {
    country: decodeHeader(req.headers["x-vercel-ip-country"]),
    city: decodeHeader(req.headers["x-vercel-ip-city"]),
  };
}

const BOT_RE =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|skypeuripreview|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|monitor|curl|wget|python-requests|axios|node-fetch|go-http-client|java\/|httpclient|scrapy|phantomjs|selenium|puppeteer|playwright/i;

export function isBot(userAgent) {
  return !userAgent || BOT_RE.test(userAgent);
}

export function parseUserAgent(ua = "") {
  const device = /ipad|tablet|(android(?!.*mobile))/i.test(ua)
    ? "Tablet"
    : /mobi|iphone|ipod|android/i.test(ua)
      ? "Mobile"
      : "Desktop";

  let browser = "Other";
  if (/edg\//i.test(ua)) browser = "Edge";
  else if (/opr\/|opera/i.test(ua)) browser = "Opera";
  else if (/samsungbrowser/i.test(ua)) browser = "Samsung Internet";
  else if (/fban|fbav|instagram/i.test(ua)) browser = "In-app (Meta)";
  else if (/chrome|crios/i.test(ua)) browser = "Chrome";
  else if (/firefox|fxios/i.test(ua)) browser = "Firefox";
  else if (/safari/i.test(ua)) browser = "Safari";

  return { device, browser };
}

// ---------- traffic source ----------

const SOURCE_RULES = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "Facebook"],
  [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, "X / Twitter"],
  [/(^|\.)linkedin\.com$/, "LinkedIn"],
  [/(^|\.)pinterest\./, "Pinterest"],
  [/(^|\.)youtube\.com$/, "YouTube"],
  [/(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com)$/, "AI assistants"],
];

export function referrerHost(referrer, ownHost) {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "").toLowerCase();
    const own = String(ownHost || "").replace(/^www\./, "").split(":")[0].toLowerCase();
    if (!host || host === own) return null;
    return host.slice(0, 120);
  } catch {
    return null;
  }
}

export function isOwnReferrer(referrer, ownHost) {
  if (!referrer) return false;
  try {
    const host = new URL(referrer).hostname.replace(/^www\./, "").toLowerCase();
    return host === String(ownHost || "").replace(/^www\./, "").split(":")[0].toLowerCase();
  } catch {
    return false;
  }
}

export function classifySource({ host, utmSource, gclid }) {
  if (gclid) return "Google Ads";
  if (utmSource) {
    const s = utmSource.toLowerCase();
    if (/^(ig|instagram)/.test(s)) return "Instagram";
    if (/^(fb|facebook|meta)/.test(s)) return "Facebook";
    if (/google/.test(s)) return "Google";
    return utmSource.slice(0, 60);
  }
  if (!host) return "Direct";
  for (const [re, name] of SOURCE_RULES) if (re.test(host)) return name;
  return host;
}

// ---------- visitor id (cookieless) ----------

function secret() {
  return process.env.ANALYTICS_SECRET || process.env.ADMIN_PASSWORD || "tsb-analytics";
}

/**
 * Anonymous id that is stable for one visitor for one day, then rotates.
 * Nothing is stored on the visitor's device and the raw IP never reaches the database.
 */
export function visitorId(ip, userAgent, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  return crypto
    .createHmac("sha256", secret())
    .update(`${day}|${ip}|${userAgent}`)
    .digest("base64url")
    .slice(0, 22);
}

// ---------- admin session ----------

function sessionKey() {
  return crypto.createHash("sha256").update(`tsb-admin-session:${process.env.ADMIN_PASSWORD}`).digest();
}

export function isAdminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function checkPassword(candidate) {
  if (!isAdminConfigured() || typeof candidate !== "string") return false;
  const a = crypto.createHash("sha256").update(candidate).digest();
  const b = crypto.createHash("sha256").update(process.env.ADMIN_PASSWORD).digest();
  return crypto.timingSafeEqual(a, b);
}

function sign(value) {
  return crypto.createHmac("sha256", sessionKey()).update(value).digest("base64url");
}

export function createSessionCookie() {
  const expires = Date.now() + ADMIN_SESSION_DAYS * 24 * 60 * 60 * 1000;
  const token = `${expires}.${sign(`admin:${expires}`)}`;
  return serializeCookie(token, ADMIN_SESSION_DAYS * 24 * 60 * 60);
}

export function clearSessionCookie() {
  return serializeCookie("", 0);
}

function serializeCookie(value, maxAge) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function readCookie(req, name) {
  const header = req.headers.cookie || "";
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return rest.join("=");
  }
  return null;
}

export function isAdminRequest(req) {
  if (!isAdminConfigured()) return false;
  const token = readCookie(req, ADMIN_COOKIE);
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = Buffer.from(sign(`admin:${expires}`));
  const given = Buffer.from(signature);
  return expected.length === given.length && crypto.timingSafeEqual(expected, given);
}

// ---------- date ranges (Melbourne calendar days) ----------

export function todayInMelbourne(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now); // YYYY-MM-DD
}

export function addDays(isoDate, days) {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function dayDiff(from, to) {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86400000);
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const PRESET_DAYS = { today: 1, "7d": 7, "30d": 30, "90d": 90, "365d": 365 };

/** Resolve ?range=7d or ?from=YYYY-MM-DD&to=YYYY-MM-DD into the current and previous periods. */
export function resolveRange(params, now = new Date()) {
  const today = todayInMelbourne(now);
  let from;
  let to;

  if (ISO_DATE.test(params.from || "") && ISO_DATE.test(params.to || "")) {
    from = params.from <= params.to ? params.from : params.to;
    to = params.from <= params.to ? params.to : params.from;
    if (dayDiff(from, to) > 730) from = addDays(to, -730);
  } else {
    const days = PRESET_DAYS[params.range] || 30;
    to = today;
    from = addDays(today, -(days - 1));
  }

  const length = dayDiff(from, to) + 1;
  return {
    from,
    to,
    days: length,
    prevFrom: addDays(from, -length),
    prevTo: addDays(from, -1),
  };
}
