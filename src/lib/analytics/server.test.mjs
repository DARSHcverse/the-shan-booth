import test from "node:test";
import assert from "node:assert/strict";
process.env.ADMIN_PASSWORD = "secret-1";
const m = await import("./server.js");

test("Melbourne day boundaries + presets", () => {
  // 2026-12-10 15:30 UTC is already 11 Dec in Melbourne (UTC+11 in summer)
  const now = new Date("2026-12-10T15:30:00Z");
  assert.equal(m.todayInMelbourne(now), "2026-12-11");
  assert.deepEqual(m.resolveRange({ range: "7d" }, now), { from: "2026-12-05", to: "2026-12-11", days: 7, prevFrom: "2026-11-28", prevTo: "2026-12-04" });
  assert.equal(m.resolveRange({ range: "today" }, now).prevFrom, "2026-12-10");
  assert.equal(m.resolveRange({ range: "bogus" }, now).days, 30);
});
test("custom range: swapped, across month/year, clamped, invalid ignored", () => {
  const now = new Date("2026-12-10T00:00:00Z");
  const r = m.resolveRange({ from: "2026-03-05", to: "2026-02-25" }, now);
  assert.deepEqual([r.from, r.to, r.days, r.prevFrom, r.prevTo], ["2026-02-25", "2026-03-05", 9, "2026-02-16", "2026-02-24"]);
  assert.equal(m.resolveRange({ from: "2020-01-01", to: "2026-01-01" }, now).days, 731);
  assert.equal(m.resolveRange({ from: "2026-01-01'; drop", to: "x" }, now).days, 30);
});
test("sources", () => {
  assert.equal(m.classifySource({ host: "google.com.au" }), "Google");
  assert.equal(m.classifySource({ host: "l.instagram.com" }), "Instagram");
  assert.equal(m.classifySource({ host: "m.facebook.com" }), "Facebook");
  assert.equal(m.classifySource({ host: null }), "Direct");
  assert.equal(m.classifySource({ host: "google.com", gclid: true }), "Google Ads");
  assert.equal(m.classifySource({ host: null, utmSource: "IG" }), "Instagram");
  assert.equal(m.classifySource({ host: "someblog.com.au" }), "someblog.com.au");
  assert.equal(m.referrerHost("https://www.photoboothwithshan.com.au/x", "www.photoboothwithshan.com.au"), null);
  assert.equal(m.isOwnReferrer("https://photoboothwithshan.com.au/x", "www.photoboothwithshan.com.au"), true);
  assert.equal(m.isOwnReferrer("https://www.google.com/", "www.photoboothwithshan.com.au"), false);
  assert.equal(m.isOwnReferrer("garbage", "x.com"), false);
});
test("user agents + bots", () => {
  assert.deepEqual(m.parseUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1"), { device: "Mobile", browser: "Safari" });
  assert.deepEqual(m.parseUserAgent("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 CriOS/120 Mobile Safari"), { device: "Tablet", browser: "Chrome" });
  assert.equal(m.parseUserAgent("Mozilla/5.0 (Windows NT 10.0) Chrome/131 Safari/537.36 Edg/131").browser, "Edge");
  assert.equal(m.parseUserAgent("Mozilla/5.0 (iPhone) Instagram 300.0").browser, "In-app (Meta)");
  for (const ua of ["Googlebot/2.1", "Mozilla/5.0 HeadlessChrome/120", "curl/8", "", "facebookexternalhit/1.1", "Chrome-Lighthouse"]) assert.equal(m.isBot(ua), true, ua);
  assert.equal(m.isBot("Mozilla/5.0 (Windows NT 10.0) Chrome/131 Safari/537.36"), false);
});
test("visitor id rotates daily, no raw ip", () => {
  const a = m.visitorId("1.2.3.4", "ua", new Date("2026-12-10T01:00:00Z"));
  assert.equal(a, m.visitorId("1.2.3.4", "ua", new Date("2026-12-10T23:00:00Z")));
  assert.notEqual(a, m.visitorId("1.2.3.4", "ua", new Date("2026-12-11T01:00:00Z")));
  assert.notEqual(a, m.visitorId("1.2.3.5", "ua", new Date("2026-12-10T01:00:00Z")));
  assert.ok(!a.includes("1.2.3.4") && a.length === 22);
});
test("admin session cookie", () => {
  assert.equal(m.checkPassword("secret-1"), true);
  assert.equal(m.checkPassword("secret-2"), false);
  assert.equal(m.checkPassword(undefined), false);
  const cookie = m.createSessionCookie();
  const token = cookie.match(/tsb_admin=([^;]+)/)[1];
  assert.match(cookie, /HttpOnly/); assert.match(cookie, /SameSite=Lax/);
  const req = (t) => ({ headers: { cookie: `x=1; tsb_admin=${t}` } });
  assert.equal(m.isAdminRequest(req(token)), true);
  const [exp, sig] = token.split(".");
  assert.equal(m.isAdminRequest(req(`${Number(exp) + 1}.${sig}`)), false, "tampered expiry");
  assert.equal(m.isAdminRequest(req(`${exp}.AAAA`)), false, "bad sig");
  assert.equal(m.isAdminRequest(req("")), false);
  process.env.ADMIN_PASSWORD = "changed";
  assert.equal(m.isAdminRequest(req(token)), false, "password change logs everyone out");
  delete process.env.ADMIN_PASSWORD;
  assert.equal(m.isAdminRequest(req(token)), false, "no password configured → locked");
});
