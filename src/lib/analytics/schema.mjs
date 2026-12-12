// Shared by the app (db.js) and scripts/analytics-migrate.mjs.
export const SCHEMA_SQL = `
  CREATE TABLE IF NOT EXISTS analytics_events (
    id           BIGSERIAL PRIMARY KEY,
    ts           TIMESTAMPTZ NOT NULL DEFAULT now(),
    name         TEXT NOT NULL,
    path         TEXT NOT NULL,
    label        TEXT,
    detail       TEXT,
    visitor      TEXT NOT NULL,
    source       TEXT,
    referrer     TEXT,
    utm_source   TEXT,
    utm_medium   TEXT,
    utm_campaign TEXT,
    device       TEXT,
    browser      TEXT,
    country      TEXT,
    city         TEXT
  );
  CREATE INDEX IF NOT EXISTS analytics_events_ts_idx ON analytics_events (ts);
  CREATE INDEX IF NOT EXISTS analytics_events_name_ts_idx ON analytics_events (name, ts);
`;
