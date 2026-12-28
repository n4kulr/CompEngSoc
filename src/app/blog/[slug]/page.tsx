import { notFound } from "next/navigation";
import { Link } from "next-view-transitions";
import type { Metadata } from "next";
import { getPostBySlug, getPostStaticParams } from "@/lib/content";
import { formatDateFull } from "@/lib/dates";
import PostBody from "@/components/modules/PostBody";
import { DuotoneImage } from "@/components/ui/DuotoneImage";

export function generateStaticParams() {
  return getPostStaticParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};
  return { title: `${post.title} — CompEngSoc` };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const date = formatDateFull(post.publishedAt);

  const authorName =
    typeof post.author === "string"
      ? post.author
      : post.author != null && "name" in post.author
        ? post.author.name
        : null;

  return (
    <main className="band paper">
      <div className="wrap">
        <article className="article">
          <Link href="/blog" className="back">← Blog</Link>
          <h1>{post.title}</h1>
          <p className="meta">{authorName ? `${authorName}, ${date}` : date}</p>
          {post.cover?.asset?._ref && (
            <DuotoneImage
              image={post.cover}
              alt={post.title}
              duotone="none"
              aspectClass="aspect-[3/2]"
              width={1024}
              sizes="(max-width: 860px) 100vw, 820px"
              className="mb-8"
            />
          )}
          {post.body?.length ? <PostBody body={post.body} /> : <p className="lede">Full post coming soon.</p>}
        </article>
      </div>
    </main>
  );
}
