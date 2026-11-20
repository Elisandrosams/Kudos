import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import DbBadge from "@/components/DbBadge";
import Nav from "@/components/Nav";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kudos",
  description: "Wins from the Code & Coffee meetup.",
};

// Render every page on each visit, so each load asks your database again.
export const dynamic = "force-dynamic";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-stone-50 text-stone-900 antialiased`}>
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white md:min-h-[32rem] md:flex-row">
            <aside className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-stone-200 px-5 py-5 md:w-56 md:shrink-0 md:flex-col md:items-start md:justify-start md:gap-10 md:border-b-0 md:border-r md:py-6">
              <Link href="/" className="text-2xl font-bold tracking-tight text-indigo-700 md:text-3xl">
                Kudos
              </Link>
              <Nav />
            </aside>
            <main className="min-w-0 flex-1">{children}</main>
          </div>
          <footer className="py-6">
            <DbBadge />
          </footer>
        </div>
      </body>
    </html>
  );
}
