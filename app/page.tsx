import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import { getPosts } from "@/lib/data";

export default async function FeedPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHeader title="Home" />
      <PostList posts={posts} />
    </>
  );
}
