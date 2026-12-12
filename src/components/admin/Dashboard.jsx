import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import s from "./admin.module.css";

const PRESETS = [
  { key: "today", label: "Today" },
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "90d", label: "90 days" },
  { key: "365d", label: "1 year" },
];

const EVENT_LABELS = {
  pageview: "Page view",
  link_click: "Link click",
  cta_click: "Button click",
  package_click: "Package click",
  phone_click: "Phone tap",
  email_click: "Email click",
  outbound_click: "Outbound link",
  quote_submit: "Quote request",
  booking_submit: "Booking",
  contact_submit: "Contact form",
};

const nf = new Intl.NumberFormat("en-AU");
const fmt = (n) => nf.format(n || 0);

function pageName(path) {
  return path === "/" ? "/ (Home)" : path;
}

function shortDay(iso, withYear = false) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });
}

function niceMax(value) {
  if (value <= 4) return 4;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  for (const step of [1, 2, 2.5, 5, 10]) {
    if (step * magnitude >= value) return step * magnitude;
  }
  return 10 * magnitude;
}

// ---------- pieces ----------

function Delta({ current, previous }) {
  if (!previous && !current) return <span className={s.delta}>No data yet</span>;
  if (!previous) return <span className={s.delta}>New this period</span>;
  const change = ((current - previous) / previous) * 100;
  const rounded = Math.round(change);
  if (rounded === 0) return <span className={s.delta}>Same as previous period</span>;
  const up = rounded > 0;
  return (
    <span className={s.delta}>
      <span className={up ? s.up : s.down} aria-hidden="true">
        {up ? "▲" : "▼"}
      </span>
      {up ? "+" : ""}
      {rounded}% vs previous
    </span>
  );
}

function Kpi({ label, value, previous, suffix = "", raw }) {
  return (
    <div className={s.kpi}>
      <div className={s.kpiLabel}>{label}</div>
      <div className={s.kpiValue}>
        {raw ?? fmt(value)}
        {suffix}
      </div>
      <Delta current={value} previous={previous} />
    </div>
  );
}

function ColumnChart({ data, valueKey, unit }) {
  const [hover, setHover] = useState(null);
  const max = niceMax(Math.max(0, ...data.map((d) => d[valueKey])));
  const ticks = [max, max / 2, 0];
  const longRange = data.length > 60;
  const first = data[0]?.day;
  const last = data[data.length - 1]?.day;
  const total = data.reduce((sum, d) => sum + d[valueKey], 0);

  return (
    <div>
      <div className={s.chart}>
        <div className={s.yAxis} aria-hidden="true">
          {ticks.map((t) => (
            <span key={t}>{fmt(t)}</span>
          ))}
        </div>
        <div className={s.plot} onMouseLeave={() => setHover(null)}>
          {ticks.slice(0, 2).map((t) => (
            <div key={t} className={s.gridline} style={{ top: `${100 - (t / max) * 100}%` }} />
          ))}
          <div className={s.bars} role="list" aria-label={`${unit} per day`}>
            {data.map((d, i) => (
              <div
                key={d.day}
                role="listitem"
                tabIndex={0}
                className={s.barSlot}
                aria-label={`${shortDay(d.day, true)}: ${fmt(d[valueKey])} ${unit}`}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
              >
                <div className={s.bar} style={{ height: `${(d[valueKey] / max) * 100}%` }} />
              </div>
            ))}
          </div>
          {hover !== null && data[hover] && (
            <div
              className={s.tooltip}
              style={{
                left: `${((hover + 0.5) / data.length) * 100}%`,
                // keep the tooltip inside the card at either end of the chart
                translate: hover < data.length * 0.2 ? "40% 0" : hover > data.length * 0.8 ? "-40% 0" : undefined,
              }}
            >
              {shortDay(data[hover].day, longRange)} · <strong>{fmt(data[hover][valueKey])}</strong> {unit}
            </div>
          )}
        </div>
        <div className={s.xAxis} aria-hidden="true">
          <span>{first && shortDay(first, longRange)}</span>
          <span>{last && shortDay(last, longRange)}</span>
        </div>
      </div>
      <p className={s.srOnly}>
        Total {fmt(total)} {unit} from {first} to {last}.
      </p>
    </div>
  );
}

function RankedList({ rows, labelOf, valueKey, valueLabel, secondKey, secondLabel, emptyText }) {
  if (!rows?.length) return <div className={s.empty}>{emptyText || "Nothing recorded in this period yet."}</div>;
  const max = Math.max(...rows.map((r) => r[valueKey]), 1);
  return (
    <div>
      <div className={s.listHead}>
        <span />
        <span className={s.rowValues}>
          <span>{valueLabel}</span>
          {secondKey && <span>{secondLabel}</span>}
        </span>
      </div>
      <ol className={s.list}>
        {rows.map((r, i) => (
          <li key={i} className={s.row}>
            <span className={s.rowFill} style={{ width: `${(r[valueKey] / max) * 100}%` }} aria-hidden="true" />
            <span className={s.rowLabel} title={typeof labelOf(r) === "string" ? labelOf(r) : undefined}>
              {labelOf(r)}
            </span>
            <span className={s.rowValues}>
              <span>{fmt(r[valueKey])}</span>
              {secondKey && <span>{fmt(r[secondKey])}</span>}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Journey({ steps }) {
  const base = steps[0]?.value || 0;
  return (
    <div className={s.journey}>
      {steps.map((step) => {
        const pct = base ? (step.value / base) * 100 : 0;
        return (
          <div key={step.key} className={s.step}>
            <span>{step.label}</span>
            <div className={s.stepTrack} aria-hidden="true">
              <div className={s.stepBar} style={{ width: `${pct}%` }} />
            </div>
            <span className={s.stepValue}>
              {fmt(step.value)}
              <small>{base ? `${pct < 10 && pct > 0 ? pct.toFixed(1) : Math.round(pct)}%` : "–"}</small>
            </span>
          </div>
        );
      })}
    </div>
  );
}

function RecentFeed({ events }) {
  if (!events?.length) return <div className={s.empty}>No activity in this period yet.</div>;
  return (
    <ul className={s.feed}>
      {events.map((e, i) => {
        const when = new Date(e.ts);
        const place = [e.city, e.country].filter(Boolean).join(", ");
        return (
          <li key={i}>
            <span className={s.feedTime}>
              {when.toLocaleString("en-AU", {
                timeZone: "Australia/Melbourne",
                hour: "numeric",
                minute: "2-digit",
              })}
              <br />
              {when.toLocaleDateString("en-AU", { timeZone: "Australia/Melbourne", day: "numeric", month: "short" })}
            </span>
            <span>
              <span className={s.tag}>{EVENT_LABELS[e.name] || e.name}</span>
              {e.name === "pageview" ? pageName(e.path) : e.label || e.detail || pageName(e.path)}
              <div className={s.feedMeta}>
                {e.name !== "pageview" && <>on {pageName(e.path)} · </>}
                {[e.device, place, e.source && `from ${e.source}`].filter(Boolean).join(" · ")}
              </div>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function Card({ title, note, children, actions }) {
  return (
    <section className={s.card}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start" }}>
        <div>
          <h2 className={s.cardTitle}>{title}</h2>
          {note && <p className={s.cardNote}>{note}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}

// ---------- page ----------

export default function Dashboard() {
  const router = useRouter();
  const [range, setRange] = useState({ range: "30d" });
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");

  const queryString = useMemo(() => new URLSearchParams(range).toString(), [range]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/admin/stats?${queryString}`, { cache: "no-store" });
      if (res.status === 401) {
        router.replace("/admin/login");
        return;
      }
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Could not load analytics.");
      setData(body);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [queryString, router]);

  useEffect(() => {
    load();
  }, [load]);

  const logout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
  };

  const applyCustom = (e) => {
    e.preventDefault();
    if (customFrom && customTo) setRange({ from: customFrom, to: customTo });
  };

  const c = data?.current;
  const p = data?.previous;
  const conversion = c && c.visitors ? (c.converted / c.visitors) * 100 : 0;
  const prevConversion = p && p.visitors ? (p.converted / p.visitors) * 100 : 0;
  const periodLabel = data
    ? data.range.from === data.range.to
      ? shortDay(data.range.from, true)
      : `${shortDay(data.range.from, true)} – ${shortDay(data.range.to, true)}`
    : "";

  return (
    <div className={s.root}>
      <header className={s.topbar}>
        <div className={s.topbarInner}>
          <div className={s.brand}>
            The Shan Booth <span>· Analytics</span>
          </div>
          <button type="button" className={s.btn} onClick={load} disabled={loading}>
            {loading ? "Loading…" : "Refresh"}
          </button>
          <a className={s.btn} href={`/api/admin/export?${queryString}`}>
            Export<span className={s.hideSm}>CSV</span>
          </a>
          <button type="button" className={s.btn} onClick={logout}>
            Log out
          </button>
        </div>
      </header>

      <main className={`${s.main} ${loading && data ? s.loadingDim : ""}`} aria-busy={loading}>
        <div className={s.heading}>
          <h1>Site performance</h1>
          <span className={s.sub}>
            {periodLabel}
            {data && " · compared with the previous " + (data.range.days === 1 ? "day" : `${data.range.days} days`)}
          </span>
        </div>

        <div className={s.filters}>
          <div className={s.segmented} role="group" aria-label="Date range">
            {PRESETS.map((preset) => (
              <button
                key={preset.key}
                type="button"
                aria-pressed={range.range === preset.key}
                onClick={() => setRange({ range: preset.key })}
              >
                {preset.label}
              </button>
            ))}
          </div>
          <form className={s.dates} onSubmit={applyCustom} aria-label="Custom date range">
            <input type="date" value={customFrom} onChange={(e) => setCustomFrom(e.target.value)} aria-label="From" />
            <span>to</span>
            <input type="date" value={customTo} onChange={(e) => setCustomTo(e.target.value)} aria-label="To" />
            <button type="submit" className={s.btn} disabled={!customFrom || !customTo}>
              Apply
            </button>
          </form>
        </div>

        {error && <div className={s.banner} role="alert">{error}</div>}
        {!data && !error && <div className={s.banner}>Loading analytics…</div>}

        {data && (
          <>
            <div className={s.kpis}>
              <Kpi label="Visitors" value={c.visitors} previous={p.visitors} />
              <Kpi label="Page views" value={c.pageviews} previous={p.pageviews} />
              <Kpi label="Quote requests" value={c.quotes} previous={p.quotes} />
              <Kpi label="Bookings" value={c.bookings} previous={p.bookings} />
              <Kpi
                label="Conversion rate"
                value={conversion}
                previous={prevConversion}
                raw={conversion.toFixed(conversion < 10 ? 1 : 0)}
                suffix="%"
              />
            </div>

            <div className={s.kpis}>
              <Kpi label="Package clicks" value={c.package_clicks} previous={p.package_clicks} />
              <Kpi label="Phone & email taps" value={c.contact_clicks} previous={p.contact_clicks} />
              <Kpi label="Contact form messages" value={c.contacts} previous={p.contacts} />
              <Kpi
                label="Pages per visitor"
                value={c.visitors ? c.pageviews / c.visitors : 0}
                previous={p.visitors ? p.pageviews / p.visitors : 0}
                raw={c.visitors ? (c.pageviews / c.visitors).toFixed(1) : "0"}
              />
              <Kpi label="People who enquired" value={c.converted} previous={p.converted} />
            </div>

            <div className={s.grid2}>
              <Card title="Visitors per day" note="Unique visitors each day.">
                <ColumnChart data={data.series} valueKey="visitors" unit="visitors" />
              </Card>
              <Card title="Enquiries per day" note="Quote requests, bookings and contact-form messages.">
                <ColumnChart data={data.series} valueKey="leads" unit="enquiries" />
              </Card>
            </div>

            <Card
              title="Customer journey"
              note="How many visitors reached each step, as a share of everyone who visited."
            >
              <Journey steps={data.journey} />
            </Card>

            <div className={s.grid2}>
              <Card title="Package clicks" note="“Inquire” clicks on the Packages page, by package.">
                <RankedList
                  rows={data.packages}
                  labelOf={(r) => r.label || "Unknown"}
                  valueKey="clicks"
                  valueLabel="Clicks"
                  secondKey="visitors"
                  secondLabel="People"
                  emptyText="No package clicks in this period yet."
                />
              </Card>
              <Card title="Enquiries" note="What people asked for when they sent a form.">
                <RankedList
                  rows={data.leads}
                  labelOf={(r) => (
                    <>
                      {r.label || "—"}
                      <small>{EVENT_LABELS[r.name]}</small>
                    </>
                  )}
                  valueKey="count"
                  valueLabel="Sent"
                  emptyText="No quote requests or bookings in this period yet."
                />
              </Card>
            </div>

            <div className={s.grid2}>
              <Card title="Top pages" note="Page views and unique visitors per page.">
                <RankedList
                  rows={data.pages}
                  labelOf={(r) => pageName(r.path)}
                  valueKey="views"
                  valueLabel="Views"
                  secondKey="visitors"
                  secondLabel="People"
                />
              </Card>
              <Card title="Most clicked links & buttons" note="Where people clicked to, and the link text they clicked.">
                <RankedList
                  rows={data.links}
                  labelOf={(r) => (
                    <>
                      {pageName(r.label || "")}
                      {r.detail && <small>“{r.detail}”</small>}
                    </>
                  )}
                  valueKey="clicks"
                  valueLabel="Clicks"
                />
              </Card>
            </div>

            <div className={s.grid3}>
              <Card title="Traffic sources" note="Where visitors came from.">
                <RankedList rows={data.sources} labelOf={(r) => r.label} valueKey="visitors" valueLabel="Visitors" />
              </Card>
              <Card title="Devices">
                <RankedList rows={data.devices} labelOf={(r) => r.label} valueKey="visitors" valueLabel="Visitors" />
              </Card>
              <Card title="Locations">
                <RankedList rows={data.locations} labelOf={(r) => r.label} valueKey="visitors" valueLabel="Visitors" />
              </Card>
            </div>

            <div className={s.grid2}>
              <Card title="Calls, emails & social" note="Taps on the phone number, email and outbound links.">
                <RankedList
                  rows={data.contacts}
                  labelOf={(r) => (
                    <>
                      {r.label}
                      <small>{EVENT_LABELS[r.name]}</small>
                    </>
                  )}
                  valueKey="clicks"
                  valueLabel="Clicks"
                />
              </Card>
              <Card title="Recent activity" note="The latest 30 events, Melbourne time.">
                <RecentFeed events={data.recent} />
              </Card>
            </div>

            <p className={s.sub}>
              Cookieless and anonymous: no personal data or IP addresses are stored. A visitor is counted once per
              day. Your own visits are excluded while you are signed in. Browsers list:{" "}
              {data.browsers.map((b) => `${b.label} ${fmt(b.visitors)}`).join(" · ") || "—"}
            </p>
          </>
        )}
      </main>
    </div>
  );
}
