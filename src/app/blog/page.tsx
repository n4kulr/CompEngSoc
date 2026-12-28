import type { Metadata } from "next";
import { getPosts } from "@/lib/content";
import BlogExplorer from "@/components/modules/BlogExplorer";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Blog — CompEngSoc",
  description:
    "News, recaps, and technical posts from the UNSW Computer Engineering Society.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <main>
      <PageHeader title="Blog" />
      <BlogExplorer posts={posts} />
    </main>
  );
}
