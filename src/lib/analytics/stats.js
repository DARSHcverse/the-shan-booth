import { query } from "./db";
import { TIME_ZONE, addDays } from "./server";

// Bounds are Melbourne calendar days: [from 00:00, to+1 00:00) local time.
const RANGE = `ts >= ($1::date::timestamp AT TIME ZONE '${TIME_ZONE}')
           AND ts <  (($2::date + 1)::timestamp AT TIME ZONE '${TIME_ZONE}')`;

const LEAD_EVENTS = `('quote_submit','booking_submit','contact_submit')`;

async function totals(from, to) {
  const [row] = await query(
    `SELECT
       COUNT(DISTINCT visitor) FILTER (WHERE name = 'pageview')::int       AS visitors,
       COUNT(*) FILTER (WHERE name = 'pageview')::int                      AS pageviews,
       COUNT(*) FILTER (WHERE name = 'quote_submit')::int                  AS quotes,
       COUNT(*) FILTER (WHERE name = 'booking_submit')::int                AS bookings,
       COUNT(*) FILTER (WHERE name = 'contact_submit')::int                AS contacts,
       COUNT(*) FILTER (WHERE name = 'package_click')::int                 AS package_clicks,
       COUNT(*) FILTER (WHERE name IN ('phone_click','email_click'))::int  AS contact_clicks,
       COUNT(DISTINCT visitor) FILTER (WHERE name IN ${LEAD_EVENTS})::int  AS converted
     FROM analytics_events WHERE ${RANGE}`,
    [from, to],
  );
  return row;
}

function fillDays(rows, from, to) {
  const byDay = new Map(rows.map((r) => [r.day, r]));
  const out = [];
  for (let day = from; day <= to; day = addDays(day, 1)) {
    const r = byDay.get(day);
    out.push({ day, visitors: r?.visitors ?? 0, pageviews: r?.pageviews ?? 0, leads: r?.leads ?? 0 });
  }
  return out;
}

export async function getDashboard(range) {
  const { from, to, prevFrom, prevTo } = range;
  const p = [from, to];

  const [
    current,
    previous,
    seriesRows,
    pages,
    packages,
    links,
    contacts,
    leads,
    [journey],
    sources,
    devices,
    browsers,
    locations,
    recent,
  ] = await Promise.all([
    totals(from, to),
    totals(prevFrom, prevTo),
    query(
      `SELECT to_char(date_trunc('day', ts AT TIME ZONE '${TIME_ZONE}'), 'YYYY-MM-DD') AS day,
              COUNT(DISTINCT visitor) FILTER (WHERE name = 'pageview')::int AS visitors,
              COUNT(*) FILTER (WHERE name = 'pageview')::int AS pageviews,
              COUNT(*) FILTER (WHERE name IN ${LEAD_EVENTS})::int AS leads
       FROM analytics_events WHERE ${RANGE} GROUP BY 1 ORDER BY 1`,
      p,
    ),
    query(
      `SELECT path, COUNT(*)::int AS views, COUNT(DISTINCT visitor)::int AS visitors
       FROM analytics_events WHERE name = 'pageview' AND ${RANGE}
       GROUP BY path ORDER BY views DESC LIMIT 25`,
      p,
    ),
    query(
      `SELECT label, COUNT(*)::int AS clicks, COUNT(DISTINCT visitor)::int AS visitors
       FROM analytics_events WHERE name = 'package_click' AND ${RANGE}
       GROUP BY label ORDER BY clicks DESC LIMIT 20`,
      p,
    ),
    query(
      `SELECT label, detail, COUNT(*)::int AS clicks
       FROM analytics_events WHERE name IN ('link_click','cta_click') AND ${RANGE}
       GROUP BY label, detail ORDER BY clicks DESC LIMIT 20`,
      p,
    ),
    query(
      `SELECT name, label, COUNT(*)::int AS clicks
       FROM analytics_events WHERE name IN ('phone_click','email_click','outbound_click') AND ${RANGE}
       GROUP BY name, label ORDER BY clicks DESC LIMIT 15`,
      p,
    ),
    query(
      `SELECT name, label, COUNT(*)::int AS count
       FROM analytics_events WHERE name IN ${LEAD_EVENTS} AND ${RANGE}
       GROUP BY name, label ORDER BY count DESC LIMIT 15`,
      p,
    ),
    query(
      `SELECT
         COUNT(DISTINCT visitor) FILTER (WHERE name = 'pageview')::int AS visited,
         COUNT(DISTINCT visitor) FILTER (WHERE (name = 'pageview' AND path IN ('/packages','/photobooths'))
                                             OR name = 'package_click')::int AS viewed_packages,
         COUNT(DISTINCT visitor) FILTER (WHERE name = 'pageview' AND path IN ('/quickquote','/booking'))::int
                                                                           AS opened_form,
         COUNT(DISTINCT visitor) FILTER (WHERE name IN ('quote_submit','booking_submit'))::int AS submitted
       FROM analytics_events WHERE ${RANGE}`,
      p,
    ),
    query(
      `SELECT COALESCE(source, 'Direct') AS label, COUNT(DISTINCT visitor)::int AS visitors
       FROM analytics_events WHERE name = 'pageview' AND source IS NOT NULL AND ${RANGE}
       GROUP BY 1 ORDER BY visitors DESC LIMIT 12`,
      p,
    ),
    query(
      `SELECT device AS label, COUNT(DISTINCT visitor)::int AS visitors
       FROM analytics_events WHERE name = 'pageview' AND ${RANGE}
       GROUP BY 1 ORDER BY visitors DESC`,
      p,
    ),
    query(
      `SELECT browser AS label, COUNT(DISTINCT visitor)::int AS visitors
       FROM analytics_events WHERE name = 'pageview' AND ${RANGE}
       GROUP BY 1 ORDER BY visitors DESC LIMIT 8`,
      p,
    ),
    query(
      `SELECT COALESCE(city || ', ' || country, country, 'Unknown') AS label,
              COUNT(DISTINCT visitor)::int AS visitors
       FROM analytics_events WHERE name = 'pageview' AND ${RANGE}
       GROUP BY 1 ORDER BY visitors DESC LIMIT 10`,
      p,
    ),
    query(
      `SELECT ts, name, path, label, detail, source, device, city, country
       FROM analytics_events WHERE ${RANGE} ORDER BY ts DESC LIMIT 30`,
      p,
    ),
  ]);

  return {
    range,
    current,
    previous,
    series: fillDays(seriesRows, from, to),
    pages,
    packages,
    links,
    contacts,
    leads,
    journey: [
      { key: "visited", label: "Visited the site", value: journey.visited },
      { key: "viewed_packages", label: "Looked at packages", value: journey.viewed_packages },
      { key: "opened_form", label: "Opened quote / booking", value: journey.opened_form },
      { key: "submitted", label: "Sent quote / booking", value: journey.submitted },
    ],
    sources,
    devices,
    browsers,
    locations,
    recent,
  };
}

export async function getExportRows(range) {
  return query(
    `SELECT to_char(ts AT TIME ZONE '${TIME_ZONE}', 'YYYY-MM-DD HH24:MI:SS') AS local_time, name, path, label, detail, source, referrer,
            utm_source, utm_medium, utm_campaign, device, browser, country, city
     FROM analytics_events WHERE ${RANGE} ORDER BY ts DESC LIMIT 100000`,
    [range.from, range.to],
  );
}
