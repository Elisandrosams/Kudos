import { sql } from "@/lib/db";

// Says whether Kudos can reach your database, and how many posts it holds.
export default async function DbBadge() {
  try {
    const [{ count }] = await sql`SELECT count(*)::int AS count FROM posts`;
    return (
      <p className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm text-green-800">
        <span className="size-2 rounded-full bg-green-600" />
        Connected to your database · {count} posts
      </p>
    );
  } catch (error) {
    return (
      <div className="text-sm">
        <p className="inline-flex items-center gap-2 rounded-full bg-stone-200 px-3 py-1 text-stone-700">
          <span className="size-2 rounded-full bg-stone-500" />
          Not connected to a database
        </p>
        <p className="mt-2 break-words font-mono text-xs text-stone-500">{messageOf(error)}</p>
      </div>
    );
  }
}

function messageOf(error: unknown) {
  if (error instanceof Error) return error.message || (error as { code?: string }).code || error.name;
  return String(error);
}
