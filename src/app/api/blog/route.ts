export const runtime = "nodejs";
export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import { getLivePosts } from "@/lib/blog";

// AutoBlog is retired: the blog is hand-written (Markdown files in /content/blog).
// The old scheduled call is kept as a harmless no-op so nothing errors while the schedule is still set up elsewhere.

export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  const posts = getLivePosts().map((p) => ({ slug: p.slug, title: p.title, excerpt: p.description, topic: p.category, published_at: p.date }));
  if (slug) {
    const post = posts.find((p) => p.slug === slug);
    if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ post });
  }
  return NextResponse.json({ posts });
}

export async function POST(req: NextRequest) {
  const action = req.nextUrl.searchParams.get("action") || "event";
  if (action === "autopublish") {
    return NextResponse.json({ ok: true, disabled: true, reason: "autoblog_retired" });
  }
  return NextResponse.json({ ok: true });
}
