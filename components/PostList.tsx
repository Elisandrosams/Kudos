import Link from "next/link";
import type { Post } from "@/lib/data";

const formatDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });

// "today" for posts made today, otherwise a short date like "Nov 1".
function when(date: Date) {
  return date.toDateString() === new Date().toDateString() ? "today" : formatDate.format(date);
}

function Avatar({ handle }: { handle: string }) {
  return (
    <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-stone-300 text-lg font-semibold text-white">
      {handle.charAt(0).toUpperCase()}
    </div>
  );
}

function Heart() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
      <path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.2 4.3 2.4.4.7 1 1 1.7 1s1.3-.3 1.7-1C14.4 5.7 15.8 4.5 18 4.5c3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="flex gap-4 px-5 py-5">
      <Link href={`/${post.handle}`}>
        <Avatar handle={post.handle} />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <Link href={`/${post.handle}`} className="font-bold hover:underline md:text-lg">
            @{post.handle}
          </Link>
          <span className="text-stone-400">· {when(post.created_at)}</span>
          {post.sample && (
            <span className="ml-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-yellow-800">
              sample data
            </span>
          )}
        </div>
        <Link href={`/post/${post.id}`} className="mt-1 block break-words text-stone-800 md:text-lg">
          {post.body}
        </Link>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-500">
          <Heart />
          {post.likes}
        </p>
      </div>
    </article>
  );
}

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="divide-y divide-stone-200">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
