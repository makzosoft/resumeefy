import type { ReactNode } from "react";

// Article metadata now lives in page.tsx, so this layout just passes its children through.
export default function BlogArticleLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
