"use client";
import { useState } from "react";
import Link from "next/link";

export type BlogCard = { slug: string; title: string; description: string; category: string; date: string; readMins: number };

const PAGE = 12;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmt(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default function BlogGrid({ posts }: { posts: BlogCard[] }) {
  const [cat, setCat] = useState("All");
  const [limit, setLimit] = useState(PAGE);
  const cats = ["All"].concat(Array.from(new Set(posts.map((p) => p.category))));
  const shown = posts.filter((p) => cat === "All" || p.category === cat);
  const visible = shown.slice(0, limit);

  return (
    <div>
      {cats.length > 2 && (
        <div className="flex flex-wrap gap-2 mt-6">
          {cats.map((c) => (
            <button
              type="button"
              key={c}
              className={c === cat ? "btn btn-primary" : "btn btn-ghost"}
              onClick={() => {
                setCat(c);
                setLimit(PAGE);
              }}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-5 mt-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="card p-5 block">
            <div className="section-label">{p.category}</div>
            <h2 className="font-display text-xl font-semibold mt-2">{p.title}</h2>
            <p className="text-sm text-[var(--ink-soft)] mt-2">{p.description}</p>
            <div className="text-xs text-[var(--ink-soft)] mt-3">
              {fmt(p.date)} · {p.readMins} min read
            </div>
          </Link>
        ))}
      </div>
      {shown.length > limit && (
        <p className="mt-8 text-center">
          <button type="button" className="btn btn-ghost" onClick={() => setLimit((l) => l + PAGE)}>
            Show more
          </button>
        </p>
      )}
    </div>
  );
}
