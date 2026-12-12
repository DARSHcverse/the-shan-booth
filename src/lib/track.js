// First-party, cookieless analytics. Sends small JSON beacons to /api/collect.
// Nothing is stored in the visitor's browser.

const ENDPOINT = "/api/collect";
let landingSent = false;
let lastPageview = { path: null, at: 0 };

function enabled() {
  if (typeof window === "undefined") return false;
  if (window.location.pathname.startsWith("/admin")) return false;
  if (navigator.webdriver && process.env.NEXT_PUBLIC_ANALYTICS_DEV !== "1") return false;
  return process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_ANALYTICS_DEV === "1";
}

function send(payload) {
  if (!enabled()) return;
  const body = JSON.stringify(payload);
  try {
    // text/plain keeps this a "simple" request: no preflight, survives page unload.
    if (navigator.sendBeacon && navigator.sendBeacon(ENDPOINT, new Blob([body], { type: "text/plain" }))) return;
  } catch {
    // fall through to fetch
  }
  fetch(ENDPOINT, { method: "POST", body, keepalive: true, headers: { "Content-Type": "text/plain" } }).catch(
    () => {},
  );
}

function currentPath() {
  return window.location.pathname || "/";
}

/** Record a named event, e.g. track("quote_submit", { label: "Glam Booth · 3h" }). */
export function track(name, { label, detail, path } = {}) {
  if (typeof window === "undefined") return;
  send({ name, path: path || currentPath(), label, detail });
}

export function trackPageview(path = typeof window !== "undefined" ? currentPath() : "/") {
  if (typeof window === "undefined") return;
  // React strict mode (dev) and Next's initial route event can fire twice for one view.
  const now = Date.now();
  if (lastPageview.path === path && now - lastPageview.at < 1500) return;
  lastPageview = { path, at: now };

  const payload = { name: "pageview", path };
  if (!landingSent) {
    landingSent = true;
    const params = new URLSearchParams(window.location.search);
    Object.assign(payload, {
      landing: true,
      referrer: document.referrer || undefined,
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      gclid: params.has("gclid") || params.has("gbraid") || params.has("wbraid"),
    });
  }
  send(payload);
}

function linkText(el) {
  const text = (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim();
  if (text) return text.slice(0, 120);
  const img = el.querySelector("img[alt]");
  return img ? img.getAttribute("alt").slice(0, 120) : undefined;
}

/**
 * One listener for the whole site:
 *  - elements with data-track="event_name" (+ optional data-track-label) send that event
 *  - every other link is classified automatically (internal page, phone, email, outbound)
 */
function handleClick(event) {
  const el = event.target instanceof Element ? event.target.closest("[data-track], a[href]") : null;
  if (!el) return;

  const explicit = el.getAttribute("data-track");
  if (explicit) {
    track(explicit, { label: el.getAttribute("data-track-label") || linkText(el), detail: linkText(el) });
    return;
  }

  const href = el.getAttribute("href") || "";
  if (href.startsWith("tel:")) return track("phone_click", { label: href.slice(4), detail: linkText(el) });
  if (href.startsWith("mailto:")) return track("email_click", { label: href.slice(7), detail: linkText(el) });
  if (href.startsWith("#") || href.startsWith("javascript:")) return;

  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return;
  }
  const ownHost = window.location.hostname.replace(/^www\./, "");
  if (url.hostname.replace(/^www\./, "") !== ownHost) {
    return track("outbound_click", { label: `${url.hostname.replace(/^www\./, "")}${url.pathname}`.slice(0, 200), detail: linkText(el) });
  }
  track("link_click", { label: url.pathname, detail: linkText(el) });
}

/** Wire up pageviews + click tracking. Returns a cleanup function. */
export function startTracking(router) {
  if (typeof window === "undefined") return () => {};
  trackPageview();
  const onRoute = (url) => trackPageview(String(url).split(/[?#]/)[0] || "/");
  router.events.on("routeChangeComplete", onRoute);
  document.addEventListener("click", handleClick, { capture: true });
  return () => {
    router.events.off("routeChangeComplete", onRoute);
    document.removeEventListener("click", handleClick, { capture: true });
  };
}
