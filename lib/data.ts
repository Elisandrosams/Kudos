// Every page on Kudos gets its posts from the three functions below.
// Right now they return the made-up posts in SAMPLE_POSTS, so the pages show
// those, each tagged "sample data". Your job is to make each function ask
// your database instead, with a query you write in SQL.
//
// Try each query in Supabase's SQL Editor first, then put it in the function.
import { sql } from "./db";

export type Post = {
  id: number;
  handle: string;
  body: string;
  likes: number;
  created_at: Date;
  sample?: boolean; // Only the made-up posts have this. Your rows won't.
};

const SAMPLE_POSTS: Post[] = [
  { id: 1, handle: "you", body: "This post is not real. It lives in lib/data.ts.", likes: 0, created_at: new Date(), sample: true },
  { id: 2, handle: "you", body: "Your database will replace these three posts.", likes: 0, created_at: new Date(), sample: true },
  { id: 3, handle: "you", body: "Hello from the sample data.", likes: 0, created_at: new Date(), sample: true },
];

// The feed, on /.
// TODO: return every post in your posts table, with its id, handle, body,
// likes and created_at.
export async function getPosts() {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
  `;
  return rows;
}

// One person's page, like /ada. `handle` is the part after the slash.
// TODO: return only the posts with this handle, with the same five columns.
// Let Postgres pick the rows: don't fetch every post and filter them here.
export async function getPostsBy(handle: string) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE handle = ${handle}
  `;
  return rows;
}

// One post's page, like /post/9. `id` is always a whole number.
// TODO: return the one post with this id, as a single object, not a list.
// When no post has this id, return null.
export async function getPost(id: number) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE id = ${id}
  `;
  return (rows[0] as Post) ?? null;
}
