import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, fmtDate, getLivePosts, getPost, relatedPosts, renderMarkdown } from "@/lib/blog";
import "../blog.css";

export const revalidate = 1800;
export const dynamicParams = true;

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://resumeefy.com";

export function generateStaticParams() {
  return getLivePosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found", robots: { index: false } };
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, url: `/blog/${post.slug}`, publishedTime: post.date, siteName: "Resumeefy" },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { html, headings } = renderMarkdown(post.body);
  const related = relatedPosts(post, 3);
  const live = getLivePosts();
  const idx = live.findIndex((p) => p.slug === post.slug);
  const newer = idx > 0 ? live[idx - 1] : null;
  const older = idx >= 0 && idx < live.length - 1 ? live[idx + 1] : null;
  const url = `${SITE}/blog/${post.slug}`;

  const service = post.service !== "none" ? SERVICES[post.service] : null;
  const ctaHref = service ? `${service.path}${service.path.includes("?") ? "&" : "?"}utm_source=blog&utm_medium=cta&utm_campaign=${encodeURIComponent(post.slug)}` : "";

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.description,
        datePublished: post.date,
        dateModified: post.date,
        articleSection: post.category,
        wordCount: post.words,
        inLanguage: "en-NG",
        mainEntityOfPage: { "@type": "WebPage", "@id": url },
        author: { "@type": "Organization", name: "Resumeefy", url: SITE },
        publisher: { "@type": "Organization", name: "Resumeefy", url: SITE },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <nav className="text-sm text-[var(--ink-soft)]">
        <a href="/">Home</a> / <a href="/blog">Blog</a>
      </nav>
      <div className="section-label mt-6">{post.category.toUpperCase()}</div>
      <h1 className="font-display text-4xl font-semibold mt-3">{post.title}</h1>
      <p className="text-lg text-[var(--ink-soft)] mt-4">{post.description}</p>
      <div className="text-sm text-[var(--ink-soft)] mt-4">
        By the Resumeefy team · {fmtDate(post.date)} · {post.readMins} min read
      </div>
      <div className="flex flex-wrap gap-2 mt-5">
        <a className="btn btn-ghost" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(post.title + " " + url)}`}>
          WhatsApp
        </a>
        <a className="btn btn-ghost" target="_blank" rel="noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}>
          LinkedIn
        </a>
      </div>

      {headings.length > 2 && (
        <nav className="rz-toc" aria-label="In this guide">
          <strong>In this guide</strong>
          <ol>
            {headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`}>{h.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <article className="rz-prose mt-8" dangerouslySetInnerHTML={{ __html: html }} />

      {service && (
        <section className="card p-6 mt-10 bg-[var(--blue-dim)] border-[var(--blue)]">
          <div className="text-xs font-bold tracking-wider text-[var(--blue)]">A USEFUL NEXT STEP</div>
          <p className="font-display text-xl font-semibold mt-2">{post.cta || "If you want to put this into practice, Resumeefy can help you do it step by step."}</p>
          <a href={ctaHref} className="btn btn-primary mt-4">
            {service.label}
          </a>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold">Keep reading</h2>
          <ul className="mt-4 space-y-3">
            {related.map((p) => (
              <li key={p.slug}>
                <a className="font-semibold" href={`/blog/${p.slug}`}>
                  {p.title}
                </a>
                <div className="text-sm text-[var(--ink-soft)]">{p.description}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav className="mt-10 flex flex-wrap justify-between gap-4 text-sm">
        {older ? <a href={`/blog/${older.slug}`}>Previous: {older.title}</a> : <span />}
        {newer ? <a href={`/blog/${newer.slug}`}>Next: {newer.title}</a> : <span />}
      </nav>
    </main>
  );
}
