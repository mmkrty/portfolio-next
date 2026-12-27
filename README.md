# Portfolio Next

Personal portfolio and blog built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/). All content lives directly in this repository as JSON and Markdown — no external CMS or environment variables required.

## Features

- **Home (`/`)**: Hero, About, Skills, Featured Projects, and Contact sections backed by `content/site.json` and `content/projects.json` with plain CSS scroll-reveal animations.
- **Blog (`/blogs` and `/blogs/[slug]`)**: Static Markdown posts in `content/posts/` parsed with `gray-matter` and rendered via `react-markdown`.

## Getting Started

Requires Node.js `24.x`.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Editing Content

- **Profile & copy**: `content/site.json` (`firstname`, `lastname`, `headerline`, `abouttext`, `contacttext`, `email`, optional `mainImage` path under `public/`).
- **Projects**: `content/projects.json` (array order controls display order; set `"featured": false` to hide a project). Descriptions support Markdown. Images live in `public/images/projects/`.
- **Blog posts**: add a `.md` file in `content/posts/<slug>.md` (the filename becomes the URL `/blogs/<slug>`):

```yaml
---
title: "Post title"
description: "Short summary (<= 160 chars)"
date: "2026-01-15"
author: "Hao Chen" # optional, defaults to siteConfig.author
categories:
  - "Web Development"
draft: false # optional, set true to exclude from builds
---
Markdown body here.
```

- **Site config**: `config/site.ts` holds navigation links, social links, blog intro copy, and skills.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run typecheck` — Type-check with TypeScript (`tsc --noEmit`)
- `npm run lint` — Run ESLint (`eslint .`)
- `npm run format` — Format files with Prettier
- `npm run format:check` — Verify formatting with Prettier

## Project Structure

- `content/` — Portfolio data (`site.json`, `projects.json`) and Markdown blog posts (`posts/*.md`)
- `public/images/` — Local images for projects and blog posts
- `types/` — Shared TypeScript interfaces (`content.ts`, `site.ts`, `index.ts`)
- `config/site.ts` — Centralized site metadata, navigation links, social links, blog intro, and skills
- `components/` — Reusable React UI components (`MarkdownComponents.tsx` styles rendered Markdown)
- `lib/` — Content loader (`content.ts`), scroll-reveal hook (`useReveal.ts`), and date formatting (`formatDate.ts`)
- `pages/` — Next.js routes (`/`, `/blogs`, `/blogs/[slug]`)
