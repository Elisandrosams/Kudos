import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import Shell from "@/components/Shell";
import { getPosts } from "@/lib/data";

export default async function FeedPage() {
  const posts = await getPosts();

  return (
    <Shell>
      <PageHeader title="Home" />
      <PostList posts={posts} />
    </Shell>
  );
}
