// The shapes of what Kudos shows. You don't need to change this file.

export type Post = {
  id: number;
  handle: string;
  body: string;
  likes: number;
  created_at: Date;
  sample?: boolean; // Only made-up rows have this. Your rows won't.
};
