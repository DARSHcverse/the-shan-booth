import { Pool } from "pg";
import { attachDatabasePool } from "@vercel/functions";
import { SCHEMA_SQL } from "./schema.mjs";

// One pool per server instance. Vercel Fluid Compute reuses instances across requests,
// so the pool (and its warm connections to Neon) survive between invocations.
let pool;
let schemaReady;

function getPool() {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not set");

  const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(connectionString);
  pool = new Pool({
    connectionString,
    max: Number(process.env.DATABASE_POOL_MAX) || (isLocal ? 1 : 5),
    idleTimeoutMillis: 5000,
    connectionTimeoutMillis: 5000,
    ssl: isLocal ? false : { rejectUnauthorized: true },
  });
  attachDatabasePool(pool);
  return pool;
}

export async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = getPool()
      .query(SCHEMA_SQL)
      .catch((err) => {
        schemaReady = undefined; // retry on the next request instead of caching the failure
        throw err;
      });
  }
  return schemaReady;
}

const TRANSIENT = new Set(["ECONNRESET", "EPIPE", "57P01"]); // dropped / terminated connection

export async function query(text, params = []) {
  await ensureSchema();
  try {
    return (await getPool().query(text, params)).rows;
  } catch (err) {
    // A pooled connection can be closed server-side while idle; pg discards it, so retry once.
    if (!TRANSIENT.has(err.code) && !/Connection terminated/i.test(err.message)) throw err;
    return (await getPool().query(text, params)).rows;
  }
}

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}
