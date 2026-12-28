import { Link } from "next-view-transitions";
import { DuotoneImage } from "@/components/ui/DuotoneImage";
import { formatDateCompact } from "@/lib/dates";
import type { Post } from "@/lib/types";

export default function PostCard({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <Link href={`/blog/${post.slug}`} className={lead ? "post lead" : "post"}>
      {post.cover?.asset?._ref && (
        <DuotoneImage image={post.cover} alt="" duotone="none" aspectClass={lead ? "aspect-[21/9]" : "aspect-[16/9]"} width={lead ? 1240 : 720} className="shot" />
      )}
      <div className="meta">
        <span>{post.category}</span>
        <time dateTime={post.publishedAt}>{formatDateCompact(post.publishedAt)}</time>
      </div>
      <h3>{post.title}</h3>
      {post.excerpt && <p>{post.excerpt}</p>}
    </Link>
  );
}
