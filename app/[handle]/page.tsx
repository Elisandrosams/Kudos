import PageHeader from "@/components/PageHeader";
import PostList from "@/components/PostList";
import Shell from "@/components/Shell";
import { getPostsBy } from "@/lib/data";

export default async function PersonPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const posts = await getPostsBy(handle);

  return (
    <Shell>
      <PageHeader title={`@${handle}`} />
      {posts.length === 0 ? (
        <p className="px-5 py-5 text-stone-500">{handle} hasn&apos;t posted yet</p>
      ) : (
        <PostList posts={posts} />
      )}
    </Shell>
  );
}
