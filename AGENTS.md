# AGENTS.md

Guide for AI agents working in `portfolio-next`.

## Content Architecture

All site content is stored in git under `content/` (no CMS, no required environment variables). Loading and build-time validation live in `lib/content.ts`, with shared TypeScript interfaces under `types/`.

| Content                                 | Path                      | Format                                                                                                                          |
| --------------------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Profile / Hero / About / Contact        | `content/site.json`       | JSON object (`firstname`, `lastname`, `headerline`, `abouttext`, `contacttext`, `email`, optional `mainImage`)                  |
| Projects                                | `content/projects.json`   | Ordered JSON array (`name`, Markdown `description`, `link`, `github`, `image`, string array `technologies`, boolean `featured`) |
| Blog posts                              | `content/posts/<slug>.md` | Markdown with YAML frontmatter                                                                                                  |
| Navigation, socials, skills, blog intro | `config/site.ts`          | TypeScript module                                                                                                               |
| Local images                            | `public/images/`          | WebP/PNG/JPG referenced as `/images/...`                                                                                        |

### Blog Post Frontmatter

The filename (without `.md`) is the route slug (`/blogs/<slug>`).

```yaml
---
title: "Required string"
description: "Short summary (recommended <= 160 chars)"
date: "2026-01-15" # ISO date string
author: "Hao Chen" # optional; defaults to siteConfig.author
categories: # optional array of strings
  - "Category Name"
draft: false # optional; true hides the post from list and static paths
---
```

### Rendering Notes

- Posts and project descriptions are rendered with `react-markdown` using `components/MarkdownComponents.tsx`.
- Do not add `revalidate` back to `getStaticProps`; pages are purely static and rebuilt on deploy.
- Prefer optimized WebP images (<= 1200–1600px wide) under `public/images/`.

## Verification

Before finishing any change, run:

```bash
npm run typecheck
npm run lint
npm run format:check
npm run build
```
