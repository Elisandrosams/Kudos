import Link from "next/link";
import DbBadge from "@/components/DbBadge";
import Nav from "@/components/Nav";

// The frame around every page: the sidebar, the page itself, and the badge
// that says whether Kudos can reach your database. `aside` is an optional
// column on the right.
export default function Shell({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white md:min-h-[36rem] md:flex-row">
        <aside className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-stone-200 px-5 py-5 md:w-52 md:shrink-0 md:flex-col md:items-start md:justify-start md:gap-10 md:border-b-0 md:border-r md:py-6">
          <Link href="/" className="text-2xl font-bold tracking-tight text-indigo-700 md:text-3xl">
            Kudos
          </Link>
          <Nav />
        </aside>
        <main className="min-w-0 flex-1">
          {children}
          <div className="border-t border-stone-200 px-5 py-6">
            <DbBadge />
          </div>
        </main>
        {aside && (
          <div className="border-t border-stone-200 px-5 py-6 md:w-72 md:shrink-0 md:border-l md:border-t-0">
            {aside}
          </div>
        )}
      </div>
    </div>
  );
}
