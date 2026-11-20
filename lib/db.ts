// You don't need to change this file.
//
// `sql` sends a query to your database. Write the query between backticks:
//
//   const rows = await sql`SELECT handle FROM posts`;
//
// Awaited, it gives a list with one object per row: [{ handle: "ada" }, …].
// A `${value}` inside the query is sent to Postgres as a value, so it takes
// no quotes. If Postgres refuses the query, `await` throws its error.
import "server-only";
import postgres from "postgres";

type Sql = (query: TemplateStringsArray, ...values: unknown[]) => Promise<any[]>;

function connect(): Sql {
  try {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error("No DATABASE_URL. Add it to .env.local, then restart npm run dev.");
    }
    return postgres(url, { prepare: false, max: 3, idle_timeout: 20 }) as unknown as Sql;
  } catch (error) {
    // A missing or broken connection string fails each query, not the whole app.
    return () => Promise.reject(error);
  }
}

// Made once and reused, so saving a file in `npm run dev` doesn't open new connections.
const globalForDb = globalThis as unknown as { sql?: Sql };
export const sql = (globalForDb.sql ??= connect());
