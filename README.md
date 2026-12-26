# Portfolio Next

Personal portfolio and blog built with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/), and [Sanity Studio](https://www.sanity.io/).

## Features

- **Home (`/`)**: Hero, About, Skills, Featured Projects, and Contact sections backed by Sanity CMS (`ownerInfo` and `project` schemas) with ISR (`revalidate: 60`).
- **Blog (`/blogs` and `/blogs/[slug]`)**: PortableText blog posts with author, publish date, and category metadata.
- **Embedded Studio (`/studio`)**: Sanity Studio v3 mounted directly inside Next.js.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` and fill in your Sanity project values:

```bash
cp .env.example .env.local
```

Required variables:

- `NEXT_PUBLIC_SANITY_PROJECT_ID` — Sanity project ID
- `NEXT_PUBLIC_SANITY_DATASET` — Sanity dataset name (e.g., `production`)
- `NEXT_PUBLIC_SANITY_API_VERSION` — Sanity API date version (defaults to `2023-01-01`)

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. Sanity Studio is available at `/studio`.

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint (`next lint`)

## Project Structure

- `config/site.js` — Centralized site metadata, navigation links, social links, blog intro, and skills
- `components/` — Reusable React UI components
- `lib/` — Sanity client & image builder (`sanity.js`), GROQ queries (`queries.js`), Framer Motion variants (`motion.js`), and date formatting (`formatDate.js`)
- `pages/` — Next.js routes (`/`, `/blogs`, `/blogs/[slug]`, `/studio`)
- `schemas/` — Sanity CMS document schemas
