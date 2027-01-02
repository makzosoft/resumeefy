import fs from "node:fs";
import path from "node:path";

// Hand-written blog. Each post is a Markdown file in /content/blog with a small header block (front matter).
// Posts are read on the server, so pages are fast and fully readable by search engines.
// A post with a future date stays hidden until that date arrives (pages refresh on their own, no redeploy).

export type ServiceKey = "resume_builder" | "resume_analyzer" | "interview" | "assessment" | "courses" | "job_match" | "desktop_sim" | "none";

export const SERVICES: Record<Exclude<ServiceKey, "none">, { path: string; label: string }> = {
  resume_builder: { path: "/resume-builder", label: "Build your CV with Resumeefy" },
  resume_analyzer: { path: "/resume-analyzer", label: "Check your CV with Resumeefy" },
  interview: { path: "/assessment?module=interview", label: "Practise your interview with Resumeefy" },
  assessment: { path: "/assessment", label: "Take a Resumeefy assessment" },
  courses: { path: "/courses", label: "Explore Resumeefy courses" },
  job_match: { path: "/resume-analyzer", label: "Match your CV to a job with Resumeefy" },
  desktop_sim: { path: "/assessment?module=desktop", label: "Try the Resumeefy workplace simulation" },
};

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  readMins: number;
  service: ServiceKey;
  cta: string;
  body: string;
  words: number;
};

const DIR = path.join(process.cwd(), "content", "blog");
let CACHE: Post[] | null = null;

function parse(file: string, raw: string): Post | null {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw);
  if (!m) return null;
  const meta: Record<string, string> = {};
  m[1].split(/\r?\n/).forEach((line) => {
    const i = line.indexOf(":");
    if (i > 0) {
      const k = line.slice(0, i).trim();
      let v = line.slice(i + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      meta[k] = v;
    }
  });
  if (!meta.title || !meta.date) return null;
  const body = m[2].trim();
  const words = (body.match(/\S+/g) || []).length;
  const known = Object.keys(SERVICES);
  const service = (known.includes(meta.service) ? meta.service : "none") as ServiceKey;
  const mins = Number(meta.readMins);
  return {
    slug: meta.slug || file.replace(/\.md$/, ""),
    title: meta.title,
    description: meta.description || "",
    date: meta.date,
    category: meta.category || "Career",
    readMins: mins > 0 ? mins : Math.max(1, Math.round(words / 220)),
    service,
    cta: meta.cta || "",
    body,
    words,
  };
}

export function getAllPosts(): Post[] {
  if (CACHE) return CACHE;
  let files: string[] = [];
  try {
    files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  } catch {
    files = [];
  }
  const out: Post[] = [];
  files.forEach((f) => {
    try {
      const p = parse(f, fs.readFileSync(path.join(DIR, f), "utf8"));
      if (p) out.push(p);
    } catch {
      // skip a file that cannot be read
    }
  });
  out.sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
  CACHE = out;
  return out;
}

export const isLive = (p: Post) => Date.parse(p.date) <= Date.now();

export function getLivePosts(): Post[] {
  return getAllPosts().filter(isLive);
}

export function getPost(slug: string): Post | null {
  return getLivePosts().find((p) => p.slug === slug) || null;
}

export function relatedPosts(post: Post, n = 3): Post[] {
  const live = getLivePosts().filter((p) => p.slug !== post.slug);
  const same = live.filter((p) => p.category === post.category || (post.service !== "none" && p.service === post.service));
  const rest = live.filter((p) => !same.includes(p));
  return same.concat(rest).slice(0, n);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function fmtDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

// ---- Markdown to HTML ----
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/;
const IMG = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/;

function inline(text: string): string {
  let out = "";
  let rest = text;
  while (rest) {
    const m = INLINE.exec(rest);
    if (!m) {
      out += esc(rest);
      break;
    }
    if (m.index > 0) out += esc(rest.slice(0, m.index));
    const t = m[0];
    if (t.startsWith("**")) {
      out += "<strong>" + inline(t.slice(2, -2)) + "</strong>";
    } else if (t.startsWith("`")) {
      out += "<code>" + esc(t.slice(1, -1)) + "</code>";
    } else if (t.startsWith("[")) {
      const mm = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(t);
      const label = mm ? inline(mm[1]) : esc(t);
      const href = mm ? mm[2] : "";
      if (/^https?:\/\//.test(href)) out += '<a href="' + esc(href) + '" rel="noopener" target="_blank">' + label + "</a>";
      else if (/^(\/|#|mailto:)/.test(href)) out += '<a href="' + esc(href) + '">' + label + "</a>";
      else out += label;
    } else {
      out += "<em>" + inline(t.slice(1, -1)) + "</em>";
    }
    rest = rest.slice(m.index + t.length);
  }
  return out;
}

const isBlockStart = (l: string) =>
  /^(#{2,3})\s/.test(l) || /^>\s?/.test(l) || /^\s*[-*]\s+/.test(l) || /^\s*\d+\.\s+/.test(l) || /^\|/.test(l) || /^---+$/.test(l.trim()) || IMG.test(l.trim());

const cells = (row: string) =>
  row
    .replace(/^\s*\|/, "")
    .replace(/\|\s*$/, "")
    .split("|")
    .map((c) => c.trim());

export function renderMarkdown(md: string): { html: string; headings: { id: string; text: string }[] } {
  const lines = md.replace(/\r/g, "").split("\n");
  const headings: { id: string; text: string }[] = [];
  let html = "";
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i += 1;
      continue;
    }
    const im = IMG.exec(line.trim());
    if (im) {
      html += '<figure><img src="' + esc(im[2]) + '" alt="' + esc(im[1]) + '" loading="lazy">' + (im[3] ? "<figcaption>" + esc(im[3]) + "</figcaption>" : "") + "</figure>";
      i += 1;
      continue;
    }
    const h = /^(#{2,3})\s+(.*)$/.exec(line);
    if (h) {
      const level = h[1].length;
      const text = h[2].trim();
      const id = slugify(text);
      if (level === 2) headings.push({ id, text });
      html += `<h${level} id="${id}">${inline(text)}</h${level}>`;
      i += 1;
      continue;
    }
    if (/^---+$/.test(line.trim())) {
      html += "<hr>";
      i += 1;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const buf: string[] = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        buf.push(lines[i].replace(/^>\s?/, ""));
        i += 1;
      }
      html += "<blockquote>" + inline(buf.join(" ")) + "</blockquote>";
      continue;
    }
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const re = ordered ? /^\s*\d+\.\s+/ : /^\s*[-*]\s+/;
      const items: string[] = [];
      while (i < lines.length && re.test(lines[i])) {
        items.push(lines[i].replace(re, ""));
        i += 1;
      }
      const tag = ordered ? "ol" : "ul";
      html += `<${tag}>` + items.map((t) => "<li>" + inline(t) + "</li>").join("") + `</${tag}>`;
      continue;
    }
    if (/^\|/.test(line)) {
      const rows: string[] = [];
      while (i < lines.length && /^\|/.test(lines[i])) {
        rows.push(lines[i]);
        i += 1;
      }
      const head = cells(rows[0]);
      const body = rows.slice(/^\s*\|?\s*:?-{2,}/.test(rows[1] || "") ? 2 : 1).map(cells);
      html +=
        '<div class="rz-table"><table><thead><tr>' +
        head.map((c) => "<th>" + inline(c) + "</th>").join("") +
        "</tr></thead><tbody>" +
        body.map((r) => "<tr>" + r.map((c) => "<td>" + inline(c) + "</td>").join("") + "</tr>").join("") +
        "</tbody></table></div>";
      continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) {
      buf.push(lines[i].trim());
      i += 1;
    }
    if (!buf.length) {
      i += 1;
      continue;
    }
    html += "<p>" + inline(buf.join(" ")) + "</p>";
  }
  return { html, headings };
}
