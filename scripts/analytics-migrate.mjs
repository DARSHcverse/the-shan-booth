// Creates the analytics table + indexes. Safe to run repeatedly.
// The app also does this automatically on first use, so this is optional.
//   npm run db:migrate   (needs DATABASE_URL, e.g. from `vercel env pull .env.local`)
import pg from "pg";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is not set. Run `vercel env pull .env.local` and try again.");
  process.exit(1);
}
const { SCHEMA_SQL } = await import("../src/lib/analytics/schema.mjs");
const local = /@(localhost|127\.0\.0\.1)[:/]/.test(url);
const client = new pg.Client({ connectionString: url, ssl: local ? false : { rejectUnauthorized: true } });
await client.connect();
await client.query(SCHEMA_SQL);
const { rows } = await client.query("SELECT COUNT(*)::int AS n FROM analytics_events");
console.log(`analytics_events ready (${rows[0].n} rows).`);
await client.end();
