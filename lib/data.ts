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
  return sample.posts;
}

// One person's page, like /ada. `handle` is the part after the slash.
// TODO: return only the posts with this handle, with the same five columns.
// Let Postgres pick the rows: don't fetch every post and filter them here.
export async function getPostsBy(handle: string) {
  return sample.posts;
}

// One post's page, like /post/9. `id` is always a whole number.
// TODO: return the one post with this id, as a single object, not a list.
// When no post has this id, return null.
export async function getPost(id: number) {
  return sample.posts[0];
}

// ── Kudos: real posts ends here ──
