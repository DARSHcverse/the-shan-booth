// Local Postgres for developing the analytics dashboard without touching the Neon database.
//   npm run db:dev      → starts PGlite on 127.0.0.1:54329 (data kept in .pglite/)
// Then run the site with:
//   DATABASE_URL=postgres://postgres:postgres@127.0.0.1:54329/postgres NEXT_PUBLIC_ANALYTICS_DEV=1 ADMIN_PASSWORD=dev npm run dev
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const dataDir = process.argv.includes("--memory") ? undefined : path.join(root, ".pglite");
const port = Number(process.env.PGLITE_PORT) || 54329;

const db = await PGlite.create(dataDir);
const server = new PGLiteSocketServer({ db, port, host: "127.0.0.1" });
await server.start();
console.log(`PGlite listening on postgres://postgres:postgres@127.0.0.1:${port}/postgres (${dataDir || "in-memory"})`);

const shutdown = async () => {
  await server.stop();
  await db.close();
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
