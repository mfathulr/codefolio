# Fathul. — Personal Portfolio

Personal portfolio for **Muhammad Fathul Radhiansyah** (Data Scientist · BI Developer · ML Engineer), built with Astro static output and configured for Cloudflare Workers Static Assets.

## Stack

- **Astro** (`output: "static"`) + strict **TypeScript**
- **CSS Custom Properties** & scoped component CSS (`Plus Jakarta Sans` and `Inter` self-hosted via `@fontsource-variable/*`)
- **Astro Content Collections** (`src/content.config.ts`) with Zod validation and `draft` exclusion
- **Cloudflare Workers Static Assets** (`wrangler.jsonc`)
- **Playwright** for responsive, accessibility, link, and build verification

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321`.

## Validation & Build

```bash
# TypeScript and Astro checks
npm run check

# Production static build (outputs to ./dist)
npm run build

# Preview with Astro
npm run preview

# Preview locally with Cloudflare Workers Static Assets
npm run preview:cf

# Run Playwright smoke & responsive tests
npm run test:e2e
```

Set `SITE_URL` when building for a known production domain so canonical URLs, Open Graph tags, and `sitemap-index.xml` use the live origin:

```bash
SITE_URL=https://example.com npm run build
```

## Content & Configuration

| What | Where |
|---|---|
| Profile, bio, timeline, verified links | `src/data/profile.ts` |
| Navigation items | `src/data/navigation.ts` |
| Home capabilities & services copy | `src/data/capabilities.ts`, `src/data/services.ts` |
| Case study schema | `src/content.config.ts` |
| Case study Markdown entries | `src/content/work/*.md` |
| Design tokens & global styles | `src/styles/tokens.css`, `src/styles/global.css` |
| Cloudflare static asset config | `wrangler.jsonc` |

### Publishing a Case Study

1. Add a local landscape cover image under `src/assets/work/`.
2. Update the entry in `src/content/work/<slug>.md` with verified `summary`, `cover`, `coverAlt`, `role`, `stack`, and case study sections.
3. Set `draft: false` and `status` (`published`, `in-development`, or `research`).
4. Run `npm run check && npm run build` to verify schema and image optimization.

## Deployment (Cloudflare Workers Static Assets)

Deployment is not automated; authenticate and deploy only when ready:

```bash
npx wrangler login
npm run build
npx wrangler deploy
```
