# Portfolio Next

Personal portfolio and blog built with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), and [Sanity CMS](https://www.sanity.io/).

## Features

- **Home (`/`)**: Hero, About, Skills, Featured Projects, and Contact sections backed by Sanity CMS (`ownerInfo` and `project` schemas) with ISR (`revalidate: 60`) and plain CSS scroll-reveal animations.
- **Blog (`/blogs` and `/blogs/[slug]`)**: PortableText blog posts with author, publish date, and category metadata.
- **Decoupled Sanity Studio (`studio/`)**: Standalone Sanity Studio v7 workspace in `studio/`, keeping CMS dependencies out of the Next.js portfolio bundle.

## Getting Started

Requires Node.js `>=22.12.0` (`>=22.21.0` for `studio/`).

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

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Sanity Studio (standalone)

```bash
cd studio
npm install
cp .env.example .env.local
npm run dev      # Local Studio
npm run deploy   # Deploy to Sanity's free hosted *.sanity.studio URL
```

## Scripts

- `npm run dev` — Start the Next.js development server
- `npm run build` — Build the production bundle
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint (`eslint .`)
- `npm run format` — Format files with Prettier
- `npm run format:check` — Verify formatting with Prettier

## Project Structure

- `config/site.js` — Centralized site metadata, navigation links, social links, blog intro, and skills
- `components/` — Reusable React UI components
- `lib/` — Sanity client & image builder (`sanity.js`), GROQ queries (`queries.js`), scroll-reveal hook (`useReveal.js`), and date formatting (`formatDate.js`)
- `pages/` — Next.js routes (`/`, `/blogs`, `/blogs/[slug]`)
- `studio/` — Standalone Sanity Studio v7 config and schemas (`studio/schemas/`)
