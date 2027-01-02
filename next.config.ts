import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The blog posts are Markdown files read at runtime, so make sure they ship with the server functions.
  outputFileTracingIncludes: {
    "/blog": ["./content/blog/**/*"],
    "/blog/[slug]": ["./content/blog/**/*"],
    "/blog/[slug]/opengraph-image": ["./content/blog/**/*"],
    "/sitemap.xml": ["./content/blog/**/*"],
    "/api/blog": ["./content/blog/**/*"],
  },
};

export default nextConfig;
