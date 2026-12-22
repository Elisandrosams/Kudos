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
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    ORDER BY posts.created_at DESC
    LIMIT 10;
  `;
  return rows;
  return sample.posts;
}

// One person's page, like /ada. `handle` is the part after the slash.
// TODO: return only the posts with this handle, with the same five columns.
// Let Postgres pick the rows: don't fetch every post and filter them here.
export async function getPostsBy(handle: string) {
  const rows = await sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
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
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.id = ${id}
  `;
  return rows[0] ?? null;
  return sample.posts[0];
}

// ── Kudos: real posts ends here ──

// ── Kudos: find and count posts ──
// Each function below returns sample data until you write its query.

// The number of posts at the top of a person's page.
// TODO: return how many posts this person has, counted by Postgres.
export async function countPostsBy(handle: string) {
  const row = await sql`
    SELECT count(user_id)
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
  `;
  return row[0]?.count ?? null;
}

// Search, on /search?q=SQL. `q` is what the member typed.
// TODO: return the posts with q anywhere in their body, in capitals or not,
// newest first.
export async function searchPosts(q: string) {
  const pattern = `%${q}%`;
  return sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.body ILIKE ${pattern}
    ORDER BY posts.created_at DESC
    `;
}

// The Popular box beside the feed.
// TODO: return every post with 150 likes or more, most liked first.
export async function getPopular() {
  const rows = await sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.likes >= 150
    ORDER BY posts.likes DESC
  `;
  return rows;
}

// The Top posts box on a person's page.
// TODO: return this person's posts with 100 likes or more, most liked first.
export async function getTopPostsBy(handle: string) {
  const rows = await sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle} AND posts.likes >= 100
    ORDER BY posts.likes DESC
  `;
  return rows;
}

// The likes on a person's page.
// TODO: return the likes on all of this person's posts, added up by Postgres.
export async function getLikesTotal(handle: string) {
  const rows = await sql`
    SELECT sum(likes)
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
    GROUP BY handle
  `;
  return rows[0]?.sum ?? null;
}

// The average on a person's page.
// TODO: return the average likes of this person's posts, worked out by Postgres.
export async function getAverageLikes(handle: string) {
  const rows = await sql`
    SELECT avg(likes)
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle = ${handle}
    GROUP BY handle
  `;
  return rows[0]?.avg ?? null;
}

// The Members box, and the buttons above the feed.
// TODO: return one row for each handle, with how many posts it has, as
// { handle, count }, sorted by handle from a to z.
export async function getPostCounts() {
  const rows = await sql`
    SELECT users.handle, COUNT(*)
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE posts.created_at > '2026-01-01'
    GROUP BY users.handle
    ORDER BY users.handle
  `;
  return rows;
}

// The feed when buttons above it are pressed, like /?from=ada,fay.
// `handles` is the list of handles pressed, like ["ada", "fay"].
// TODO: return the posts by anyone in the list, newest first.
export async function getPostsFrom(handles: string[]) {
  return sql`
    SELECT posts.id, users.handle, posts.body, posts.likes, posts.created_at
    FROM posts
    JOIN users ON posts.user_id = users.id
    WHERE users.handle IN ${sql(handles)}
    ORDER BY posts.created_at DESC
  `;
}

// ── Kudos: find and count posts ends here ──

// ── Kudos: people and posts ──

// The Switch user menu in the sidebar lists everyone this returns.
// It's written for you.
export async function getUsers() {
  return sql`
    SELECT id, handle
    FROM users
    ORDER BY id LIMIT 10
  `;
}

// The top of a person's page, like /ada.
// TODO: return the person with this handle, as { id, handle, name }.
// When nobody has this handle, return null, and the page says User not found.
export async function getUser(handle: string) {
  const rows = await sql`
    SELECT id, handle, name
    FROM users
    WHERE handle = ${handle}
  `;
  return rows[0] ?? null;
}

// The box at the top of the feed calls this with what you typed.
// TODO: save a post with this body, by the member who's signed in, and
// return { id } with the new post's id.
export async function createPost(body: string) {
  const me = await getMe();
  try {
    const rows = await sql`
    INSERT INTO posts (user_id, body)
    VALUES (${me.id}, ${body})
    RETURNING id
  `;
    return { id: rows[0].id };
  } catch (error) {
    if (error instanceof postgres.PostgresError && error.code === "22001") {
      return { error: "Posts can be at most 280 characters" };
    }
    throw error;
  }
}

// A post's Delete button calls this with the post's id.
// TODO: remove the post with this id, but only if it's the signed-in
// member's own, and return how many rows were removed.
export async function deletePost(id: number) {
  const me = await getMe();
  const rows = await sql`
    DELETE FROM posts
    WHERE id = ${id} AND user_id = ${me.id}
  `;
  return rows.count;
}

// ── Kudos: people and posts ends here ──

// ── Kudos: comments ──

// The comments under a post, on its page.
// TODO: return this post's comments, oldest first, each with its id, its
// author's handle, its body and its created_at.
export async function getComments(postId: number) {
  const rows = await sql`
    SELECT comments.id, users.handle, comments.body, comments.created_at
    FROM comments
    JOIN users ON comments.user_id = users.id
    WHERE comments.post_id = ${postId}
    ORDER BY comments.created_at, comments.id 
  `;
  return rows;
}

// The Comment button under a post calls this with what you typed.
// TODO: save a comment with this body, on this post, by the member who's
// signed in.
export async function addComment(postId: number, body: string) {
  const me = await getMe();
  await sql`
    INSERT INTO comments (post_id, body, user_id)
    VALUES (${postId}, ${body}, ${me.id})
  `;
}

// The 💬 number on each card on the feed.
// TODO: return how many comments this post has, counted by Postgres.
export async function countComments(postId: number) {
  const rows = await sql`
    SELECT count(*)
    FROM comments
    WHERE post_id = ${postId}
  `;
  return rows[0].count;
}

// ── Kudos: comments ends here ──

// ── Kudos: rules ──

// The Sign up page calls this with the handle and name typed in.
// TODO: add this member to users, and return { id } with the id Postgres
// gave the new row.
export async function createUser(handle: string, name: string) {
  try {
    const rows = await sql`
    INSERT INTO users (handle, name)
    VALUES (${handle}, ${name})
    RETURNING id
  `;
    return { id: rows[0].id };
  } catch (error) {
    if (error instanceof postgres.PostgresError && error.code === "23505") {
      return { error: "That handle is taken" };
    }
    throw error;
  }
}

// The Delete account button in Settings calls this with your id.
// TODO: delete this member's row from users, and nobody else's.
export async function deleteAccount(id: number) {
  await sql`
    DELETE FROM users
    WHERE id = ${id}
  `;
}

// ── Kudos: rules ends here ──

// ── Kudos: ready for the meetup ──

// A post's ♥ button calls this with the post's id and yours.
// TODO: add one to the post's likes, and save who liked it in the likes table.
export async function likePost(postId: number, userId: number) {
  try {
    await sql.begin(async (sql) => {
      await sql`
      UPDATE posts 
      SET likes = likes + 1
      WHERE id = ${postId}`;
      await sql`
        INSERT INTO likes (post_id, user_id) VALUES (${postId}, ${userId})
      `;
    });
  } catch (error) {
    if (error instanceof postgres.PostgresError && error.code === "23505") {
      return { error: "You've already liked this post" };
    }
    throw error;
  }
}

// ── Kudos: ready for the meetup ends here ──
