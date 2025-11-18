## Envisify Frontend

AI-driven marketing site built with Next.js 15 + App Router. Phase 1 delivered authentication views, Phase 2 ships the hybrid light/dark dashboard. Marketing pages (home, about, contact, education, insights) and global assets now pull structured content from Sanity so the team can evolve copy, imagery, and navigation without redeploying code.

### Getting Started

```bash
npm install
npm run dev
```

Visit http://localhost:3000. Authentication + dashboard are hard-coded; all other pages hydrate from Sanity with local fallbacks while you configure the CMS.

### Sanity CMS

1. Create a Sanity project and note the project ID + dataset (e.g., `production`).
2. Copy `.env.example` to `.env.local` (create the file if it does not exist) and set:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=xxxx
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_VERSION=2024-05-09
SANITY_WRITE_TOKEN=skXXXXXXXX
```

3. Boot the studio locally:

```bash
npx sanity dev
```

The schema lives in `sanity/schemas/marketingContent.ts`. Publish a single “Marketing Content” document to manage:

- Site-wide nav, CTAs, logo, and footer links.
- Home hero, metrics, services, highlights, differentiators, featured insights.
- About/Contact/Education/Insights hero copy + detailed sections.

If the env vars are missing or a field is empty, the UI gracefully falls back to the static content in `src/data/marketingContent.ts`.

### Seeding Sanity With Starter Content

Once your dataset exists and `.env.local` is configured (including a write-enabled token with `Editor` rights), run:

```bash
npm run seed:sanity
```

The script uploads the site’s current marketing copy plus the bundled imagery to the `marketingContent` document so editors can start from the existing website experience.

### Notable Scripts

- `npm run dev` – Next.js dev server.
- `npm run lint` – ESLint (must pass before merging).

### Project Structure

- `src/app/**` – App Router routes (marketing pages, dashboard, auth).
- `/blog` + `/blog/[slug]` – CMS-powered blog index and detail views rendered with Portable Text.
- `src/components/**` – Shared UI (auth shell, marketing header/footer, forms).
- `src/lib/cms.ts` – Sanity fetcher + mapping helpers.
- `src/lib/blog.ts` – Blog post helpers (`getBlogPosts`, `getBlogPostBySlug`).
- `src/data/marketingContent.ts` – Default marketing content used as fallback or seed data.
- `sanity/**` – Studio config + schema definitions (`/studio` when running `npx sanity dev`).

### Adding Content Blocks

1. Extend the schema in `sanity/schemas/marketingContent.ts`.
2. Update `src/types/cms.ts` and the `fallbackContent` object to keep type safety + offline preview.
3. Map the new fields inside `src/lib/cms.ts`.
4. Use the hydrated data inside the relevant page or component.
