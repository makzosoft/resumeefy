import type { Metadata } from "next";
import { getLivePosts } from "@/lib/blog";
import BlogGrid from "@/components/BlogGrid";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "Career Blog: CV, Interview and Job Search Guides",
  description: "Practical guides on writing a CV, beating ATS screening, interview preparation and job hunting in Nigeria and abroad, from the Resumeefy team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getLivePosts().map((p) => ({ slug: p.slug, title: p.title, description: p.description, category: p.category, date: p.date, readMins: p.readMins }));
  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <div className="section-label">CAREER BLOG</div>
      <h1 className="font-display text-4xl font-semibold mt-3">Guides that help you get hired</h1>
      <p className="text-lg text-[var(--ink-soft)] mt-4 max-w-2xl">Practical, researched advice on CVs, interviews and job hunting, written for job seekers in Nigeria and beyond.</p>
      {posts.length === 0 ? <p className="mt-10 text-[var(--ink-soft)]">New guides are on the way.</p> : <BlogGrid posts={posts} />}
    </main>
  );
}
