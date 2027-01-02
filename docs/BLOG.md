# Resumeefy blog

Hand-written blog. No AutoBlog. Posts are Markdown files in `content/blog/<slug>.md`, rendered on the server by `src/lib/blog.ts`.

## Post file format

```
---
title: How to Write a CV in Nigeria
description: One or two sentences for search results (under 160 characters).
date: 2027-01-04T07:00:00Z
category: CV Writing
service: resume_builder
cta: One sentence that leads into the service link.
readMins: 12
---

Body in Markdown. Use ## for sections and ### for sub-sections.
```

`service` is one of: resume_builder, resume_analyzer, interview, assessment, courses, job_match, desktop_sim, none.
A post with a future `date` stays hidden until then (pages refresh every 30 minutes, no redeploy needed).

## Rules

- Hand-written, at least 2,000 words, useful first. One soft mention of one Resumeefy service at most.
- No invented statistics, quotes or testimonials. Anything factual that can change (laws, rules, salaries) needs a Sources section and a note to check current rules.
- No credit prices or plan prices in posts, they change.
- Follow the Resumeefy CV Standard in any CV examples (no first person, no em or en dashes).
- Link to other posts with `[text](/blog/slug)` using slugs that exist.
- Categories: CV Writing, ATS and AI Screening, Interviews, Job Search, Graduates and NYSC, Career Growth, Working Abroad.

## Schedule

Monday, Wednesday and Friday at 07:00 UTC. Keep a status table below as batches are written.

## Status

- Site engine done. No posts written yet.
