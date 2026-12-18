// Every page on Kudos gets its data from the functions in this file.
// Right now they return made-up posts, so the pages show those, each tagged
// "sample data". Your job is to make each function ask your database instead,
// with a query you write in SQL.
//
// Try each query in Supabase's SQL Editor first, then put it in the function.
// Later projects add their functions to the end of this file.
// `postgres` and `getMe` are for later projects.
import postgres from "postgres";
import { sql } from "./db";
import { getMe } from "./session";
import * as sample from "./sample";

// The feed, on /.
// TODO: return every post in your posts table, with its id, handle, body,
// likes and created_at.
export async function getPosts() {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    ORDER BY created_at DESC
    LIMIT 10
  `;
  return rows;
  return sample.posts;
}

// One person's page, like /ada. `handle` is the part after the slash.
// TODO: return only the posts with this handle, with the same five columns.
// Let Postgres pick the rows: don't fetch every post and filter them here.
export async function getPostsBy(handle: string) {
  const rows = await sql`
    SELECT id, handle, body, likes, created_at
    FROM posts
    WHERE handle = ${handle}
    ORDER BY created_at DESC
  `;
  return rows;
  return sample.posts;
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
  return (rows[0]) ?? null;
  return sample.posts[0];
}

// ── Kudos: real posts ends here ──

// ── Kudos: find and count posts ──
// Each function below returns sample data until you write its query.

// The number of posts at the top of a person's page.
// TODO: return how many posts this person has, counted by Postgres.
export async function countPostsBy(handle: string) {
  const row = await sql`
    SELECT count(handle)
    FROM posts
    WHERE handle = ${handle}
    GROUP BY handle
  `;
  return row[0].count;
}

// Search, on /search?q=SQL. `q` is what the member typed.
// TODO: return the posts with q anywhere in their body, in capitals or not,
// newest first.
export async function searchPosts(q: string) {
  const row = await sql`
    SELECT *
    FROM posts
    WHERE body
    ILIKE ${'%' + q + '%'}
    ORDER BY created_at DESC
  `;
  return row;
}

// The Popular box beside the feed.
// TODO: return every post with 150 likes or more, most liked first.
export async function getPopular() {
  const rows = await sql`
    SELECT *
    FROM posts
    WHERE likes >= 150
    ORDER BY likes DESC
  `;
  return rows;
}

// The Top posts box on a person's page.
// TODO: return this person's posts with 100 likes or more, most liked first.
export async function getTopPostsBy(handle: string) {
  const rows = await sql`
    SELECT *
    FROM posts
    WHERE handle = ${handle} AND likes >= 100
    ORDER BY likes DESC
  `;
  return rows;
}

// The likes on a person's page.
// TODO: return the likes on all of this person's posts, added up by Postgres.
export async function getLikesTotal(handle: string) {
  const rows = await sql`
    SELECT sum(likes)
    FROM posts
    WHERE handle = ${handle}
    GROUP BY handle
  `;
  return rows[0].sum;
}

// The average on a person's page.
// TODO: return the average likes of this person's posts, worked out by Postgres.
export async function getAverageLikes(handle: string) {
  const rows = await sql`
    SELECT avg(likes)
    FROM posts
    WHERE handle = ${handle}
    GROUP BY handle
  `;
  return rows[0].avg;
}

// The Members box, and the buttons above the feed.
// TODO: return one row for each handle, with how many posts it has, as
// { handle, count }, sorted by handle from a to z.
export async function getPostCounts() {
  const rows = await sql`
    SELECT handle, count(handle)
    FROM posts
    GROUP BY handle
    ORDER BY handle
  `;
  return rows;
}

// The feed when buttons above it are pressed, like /?from=ada,fay.
// `handles` is the list of handles pressed, like ["ada", "fay"].
// TODO: return the posts by anyone in the list, newest first.
export async function getPostsFrom(handles: string[]) {
  const rows = await sql`
    SELECT *
    FROM posts
    WHERE handle IN ${sql(handles)}
    ORDER BY created_at DESC
  `;
  return rows;
}

// ── Kudos: find and count posts ends here ──

// ── Kudos: people and posts ──

// The Switch user menu in the sidebar lists everyone this returns.
// It's written for you.
export async function getUsers() {
  return sql`
    SELECT id, handle
    FROM users
    ORDER BY id
  `;
}

// The top of a person's page, like /ada.
// TODO: return the person with this handle, as { id, handle, name }.
// When nobody has this handle, return null, and the page says User not found.
export async function getUser(handle: string) {
  return sample.user(handle);
}

// The box at the top of the feed calls this with what you typed.
// TODO: save a post with this body, by the member who's signed in, and
// return { id } with the new post's id.
export async function createPost(body: string) {
  return { error: "Posting isn't set up yet" };
}

// A post's Delete button calls this with the post's id.
// TODO: remove the post with this id, but only if it's the signed-in
// member's own, and return how many rows were removed.
export async function deletePost(id: number) {
  return 1;
}

// ── Kudos: people and posts ends here ──
