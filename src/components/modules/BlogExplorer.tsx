"use client";
import { useDeferredValue, useState } from "react";
import type { Post } from "@/lib/types";
import PostCard from "@/components/modules/PostCard";

const CATEGORIES = [
  ["announcement", "Announcements"],
  ["recap", "Recaps"],
  ["technical", "Technical"],
  ["opportunity", "Opportunities"],
] as const;

/** Search and category filter over one list. Client-side: the volume is tiny. */
export default function BlogExplorer({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const q = useDeferredValue(query).trim().toLowerCase();

  const shown = posts.filter(
    (p) =>
      (!cat || p.category === cat) &&
      [p.title, p.excerpt ?? "", p.author ?? ""].some((s) => s.toLowerCase().includes(q)),
  );
  const filtering = q !== "" || cat !== null;

  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <form role="search" className="filters" onSubmit={(e) => e.preventDefault()}>
          <button type="button" aria-pressed={!cat} onClick={() => setCat(null)}>All</button>
          {CATEGORIES.map(([key, label]) => (
            <button key={key} type="button" aria-pressed={cat === key} onClick={() => setCat(cat === key ? null : key)}>
              {label}
            </button>
          ))}
          <input
            type="search"
            aria-label="Search posts"
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>
        <p className="sr-only" aria-live="polite">{filtering ? `${shown.length} posts found` : ""}</p>
        {shown.length > 0 ? (
          <div className="posts">
            {shown.map((p, i) => <PostCard key={p._id} post={p} lead={i === 0 && !filtering} />)}
          </div>
        ) : (
          <h2>No posts found</h2>
        )}
      </div>
    </section>
  );
}
