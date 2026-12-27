# Fathul. — Personal Portfolio Design & Engineering Specification

Version: 1.0 | Status: proposed implementation baseline

## 1. Purpose and authority

Redesign the existing personal portfolio repository in place. Use the supplied reference image as the visual north star, not as a flattened website screenshot. Build a real, responsive, accessible site. The owner is Muhammad Fathul Radhiansyah, positioned as Data Scientist, BI Developer and ML Engineer. The site serves recruiters and freelance clients under one personal identity. Bytelithic is a separate product brand; Learn with Fathul is a separate education initiative. Neither replaces the personal brand.

This document defines the desired architecture, not a claim about the current repository. Audit the repository before changing dependencies, routes or content. Preserve verified facts and working functionality. Do not invent achievements, clients, testimonials, metrics or availability.

## 2. Visual direction

Modern Professional / Editorial Tech Portfolio. The reference uses a full-width midnight navy hero, restrained blue accent, large left-aligned headline, integrated portrait on the right, simple navigation, and a bright project gallery immediately below. Preserve this contrast and hierarchy. Aim for a confident professional site rather than a SaaS landing page or a developer terminal theme.

- Wordmark: `Fathul.` with blue period; text-based, not an elaborate logo.
- Navigation: Work, Services, About, Contact. Wordmark returns home.
- Hero headline: `I build intelligent solutions.`
- Role line: `Data Scientist · BI Developer · ML Engineer`.
- Primary CTA: `Explore my work` (links to selected work).
- Portrait: use the owner's approved original photo; preserve identity and natural proportions. Remove background only when necessary; use a transparent cutout or properly blended dark background. Do not crop the reference screenshot as a production portrait.
- First gallery heading: `Selected work`.
- Reference cards: Off the Transcript, Bytelithic Costing, Bytelithic Cashflow. Use actual project imagery and accurate descriptions; replace illustrative mockups with real screenshots where available.
- Avoid excessive gradients, floating blobs, glassmorphism, neon, animated counters, decorative dashboards, generic stock imagery, pill overload, and repetitive card grids.

## 3. Design tokens

Colors are approximations derived from the visual reference, not sampled brand standards. Adjust only for contrast and image integration.

```css
:root {
  --hero-bg: #0B1220;
  --hero-navy: #14243B;
  --accent: #0055E9;
  --accent-hover: #0045C2;
  --canvas: #EDF1F7;
  --surface: #FFFFFF;
  --ink: #0B1220;
  --muted: #475569;
  --hero-text: #F8FAFC;
  --hero-muted: #CBD5E1;
  --border: #D8E0EA;
  --focus: #2563EB;
  --font-heading: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
  --content-max: 1320px;
  --gutter: clamp(20px, 6.8vw, 112px);
}
```

Typography: self-host licensed WOFF2 variable fonts; use heading weights 650–800 and body 400–500. Hero  `clamp(42px, 5.2vw, 80px)` / 1.04; H2 32–48px / 1.15; H3 22–26px / 1.25; body 16–18px / 1.65; metadata 13–14px. Use negative heading tracking sparingly (-0.025em). Keep paragraphs around 65–75 characters per line. Use 4/8px spacing scale (4, 8, 12, 16, 24, 32, 48, 64, 80, 96). No heavy shadows; use subtle borders and small elevation on hover.

## 4. Layout and responsive behavior

Desktop reference: hero including nav occupies roughly 57% of the 1648×928 reference image; this is a compositional guide, not a fixed viewport rule. Use a centered content container with 6–7% outer gutters. Header about 80px high, hero content approximately 440–540px high including header depending on viewport. Two-column hero (55/45); headline wraps naturally to two lines; portrait bottom-aligned with head clear of navigation. Dark background spans full width, with optional restrained navy radial lighting behind portrait. Gallery begins immediately after hero; 40–64px top padding; three equal cards with 24px gaps. Images use approximately 2.4:1 aspect ratio in the reference, with consistent crop and 10–14px corner radius. Card text stays compact; no giant badges.

At 768–1023px: two-column gallery, smaller hero typography and gutters; ensure portrait does not overlap copy. Below 768px: single-column hero, text first, portrait below, compact accessible menu, single-column gallery. At 320px no horizontal scrolling. Do not hide essential content on mobile. Touch targets at least 44px where practical. Use responsive images with explicit dimensions, object-position per asset, and no layout shifts.

## 5. Information architecture

| Route | Purpose |
|---|---|
| `/` | Hero, selected work, capability summary, short about, contact CTA |
| `/work/` | All public projects, filter by discipline and type |
| `/work/[slug]/` | Detailed project case study |
| `/services/` | Freelance offerings, deliverables, process, inquiry CTA |
| `/about/` | Professional story, experience, skills, verified credentials, CV link if approved |
| `/contact/` | Approved email, LinkedIn, GitHub, optional freelance marketplace links |
| `/404.html` | Useful recovery links |

Optional later: `/insights/` only after real articles exist. No empty pages, fake blog posts or placeholder links in production. Default public copy is English for career reach; Indonesian service copy may be added later via explicit locale routes if needed. Do not build i18n infrastructure for hypothetical content.

### Home sequence

1. Header and dark hero, faithful to reference.
2. Selected work: 3 curated projects, link to all work.
3. Capabilities: Data & BI, Machine Learning & AI, Software & Automation. Explain outcomes rather than list logos.
4. Short professional introduction and link to About.
5. Contact CTA with distinct paths for professional opportunities and project inquiries.
6. Minimal footer with real social links and copyright.

### Project collection

Filters: All, Analytics & BI, Data Science, AI & ML, Applications; allow multiple categories per project, and optional type (research, product, professional, freelance). Keep filters keyboard accessible and usable without JS through a full default listing. Use progressive enhancement for client filtering. Each card has image, title, concise outcome-oriented description, and optional understated category. Whole card may link to case study without nested interactive controls. Featured order is curated, not automatically sorted by date.

Case study structure: summary, context/problem, role and constraints, approach, architecture/methodology, evidence/results, limitations, lessons, links to demo/repository when public. For Off the Transcript, distinguish screening research from diagnosis; use validated metrics and limitations only. For Bytelithic, state actual release status; do not imply products are launched. Employer/client work must be anonymized and approved; no confidential screenshots or data.

### Services

Data analytics & dashboards; machine learning & AI solutions; data automation; web/application development. Describe deliverables, suitable client needs and a simple discovery → scope → delivery process. Do not promise timelines, pricing or availability without owner approval. Keep the career positioning data/AI-first; web development is a supporting freelance capability.

## 6. Technical architecture

Preferred target: Astro static output + TypeScript + CSS custom properties and scoped component CSS. Tailwind CSS is optional if already established and maintainable; do not introduce two competing styling systems. Use Astro content collections with schema validation for case studies, Markdown/MDX only where needed, and small vanilla JS modules for navigation and filtering. React islands only for genuinely complex interactions. Use a maintained icon library or inline SVG, not multiple icon packs. No runtime database, authentication, CMS, Python backend, or paid API for the initial portfolio.

Framework decision after audit:

| Existing stack | Decision |
|---|---|
| Astro | Retain and refactor |
| React/Vite, Vue/Vite, Svelte | Retain if static deployment, SEO/prerendering and maintainability are satisfactory; otherwise migrate to Astro |
| Next.js | Retain if static export works without server-only features and migration cost outweighs benefit |
| NiceGUI, Streamlit, Flask, Django | Prefer Astro for the portfolio shell; keep Python applications separate and link to their own demos |
| Plain HTML/CSS | Retain for small sites if content maintenance is clean; migrate to Astro if repeated case-study templates justify it |

Do not migrate merely for novelty. Record current stack, limitations, migration cost and final choice before implementation. Existing project demo runtimes are not automatically migrated with the portfolio. Python ML inference cannot simply run as a conventional server on static hosting.

Suggested target tree (adapt to existing repo conventions):

```text
DESIGN.md
README.md
package.json
astro.config.mjs
wrangler.jsonc
src/
  components/       # Header, Hero, ProjectCard, ProjectGrid, Footer, CTA
  layouts/          # BaseLayout, CaseStudyLayout
  pages/            # index, work, services, about, contact, 404
  content/work/     # case studies
  content.config.ts # content schemas (adapt to Astro version)
  data/             # verified profile, navigation, services
  assets/           # optimized source images
  styles/           # tokens, global, utilities
public/             # favicon, robots, approved CV, static assets
tests/              # smoke and accessibility tests
```

Content model: slug, title, summary, categories, type, featured, featuredOrder, status, date (optional), cover, coverAlt, role, stack, demoUrl/repoUrl (optional), confidentiality notes. Validate unique slugs, required alt text, valid status and links at build time. Keep profile/contact information in one typed data source. No duplicated project copy across routes.

## 7. Hosting — Cloudflare Free

Preferred for new deployments: Cloudflare Workers Static Assets, following current Cloudflare guidance. Existing Cloudflare Pages projects may remain on Pages. Build static HTML at compile time; no SSR adapter required for the initial static-only architecture. Use supported Node LTS and commit the lockfile. Use the existing package manager consistently.

Example Astro static configuration: `output: 'static'`, output directory `dist`. Configure the canonical `site` URL once the real domain is known. Example Wrangler config for static assets only:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "fathul-portfolio",
  "compatibility_date": "2026-12-19",
  "assets": { "directory": "./dist" }
}
```

Use a supported compatibility date and installed Wrangler version; validate against its schema. Do not set SPA fallback for a multipage Astro site. Build: `npm run build`; deploy: `npx wrangler deploy` after authentication and explicit owner approval. For Git-connected Workers builds, set build and deploy commands accordingly. For existing Pages: production branch as approved (typically main), build `npm run build`, output `dist` (or actual framework output). Free provider subdomain is sufficient; custom domain registration may cost money. No paid resources without approval. Static assets should not invoke a Worker script unnecessarily. Verify account quotas and current plan before publishing; external APIs and dynamic services may incur separate costs.

Contact v1: real email/LinkedIn links, no fake form. If a form is later required, use a narrowly scoped Worker endpoint with server-side validation, spam controls, rate limiting and privacy disclosure; verify quotas and delivery provider costs first.

References (checked 2026-12-19):
- https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/
- https://developers.cloudflare.com/pages/
- https://developers.cloudflare.com/pages/platform/limits/
- https://developers.cloudflare.com/pages/configuration/build-configuration/

## 8. Quality standards

- Semantic landmarks, one H1 per page, descriptive headings, visible focus, skip link, keyboard navigation, meaningful alt text; WCAG 2.2 AA contrast target. Mobile menu must manage focus and Escape correctly.
- Respect prefers-reduced-motion. Motion 150–250ms for simple hover/focus transitions; no scroll hijacking, autoplay, or entrance animation that hides content.
- Optimize hero and covers to WebP/AVIF, responsive sizes; eager-load only the LCP image, lazy-load below-fold images. Target hero <= 300 KB and covers <= 150 KB where quality allows. Avoid shipping entire original photo libraries.
- Target Lighthouse mobile performance >= 90, accessibility >= 95, best practices and SEO >= 95 under documented test conditions; these are goals, not measured claims. Target LCP <= 2.5s, CLS <= 0.1, INP <= 200ms at 75th percentile when field data exists.
- Unique title and description, canonical URL, sitemap, robots, Open Graph image, accurate Person/CreativeWork structured data where appropriate. No fabricated review schema.
- No secrets, private datasets, raw client exports, private CV details, large model weights or unnecessary build artifacts in public output. Use safe external link attributes and sensible security headers; test CSP before enforcing it.
- Test at 320, 375, 768, 1024, 1440 and 1920px; keyboard-only, reduced motion, link integrity, production build, direct deep links and 404. Check desktop hero against the reference visually. Test Chrome, Firefox and Safari/WebKit where available; report untested environments.

## 9. Repository restructuring workflow

Phase A — Audit: inspect Git status, package manifests, routes, content, assets, existing tests, deployment config and dependency graph. Identify reusable components, broken links, unused assets, secrets and confidential content. Record baseline build/test results. Do not overwrite uncommitted user changes.

Phase B — Plan: create a dedicated redesign branch after checking working tree. Explain retain/migrate decision, route mapping, files to preserve, and rollback plan. Preserve Git history and existing working project demos. Avoid destructive cleanup or force-push. Ask before deleting uncertain assets or changing public URLs without redirects.

Phase C — Foundation: implement tokens, layout, typography, content schema, navigation and responsive hero. Reuse actual approved portrait; if missing, mark asset as a blocker rather than invent a photo.

Phase D — Content: implement work gallery, case study template, services, about and contact. Migrate verified existing content. Add redirects for changed public URLs. Keep draft or confidential projects out of production.

Phase E — Housekeeping: remove demonstrably unused code/dependencies after checking references; optimize assets; update README with local setup, content editing, build and deploy. Keep repo lean; no duplicate framework trees or generated dist committed unless explicitly required. Preserve licenses and lockfile.

Phase F — Validation: run lint/typecheck/build and relevant tests; visual comparison at target widths; report before/after results, known gaps and changed files. Preview locally. Do not publish, push remotely, change DNS or create paid resources without approval.

## 10. Definition of done

- Reference-inspired hero and gallery implemented as actual responsive UI.
- All navigation and approved project links work; no placeholder content visible.
- One coherent personal brand serving career and freelance needs.
- Static production build succeeds; Cloudflare-compatible configuration validated locally.
- Existing verified content and public route compatibility preserved or explicitly migrated.
- Accessibility, performance and security checks documented with actual results, not invented scores.
- Final report includes stack decision, changed files, test results, asset/content blockers, deployment instructions and remaining owner decisions.

## 11. Owner decisions / known unknowns

Current repo and framework have not been inspected. The original portrait, actual project screenshots, domain, approved CV, contact links, public project status and existing deployment configuration must be verified during audit. Color/font choices, English-first copy and Astro preference are proposed design decisions, not previously approved brand standards. The reference image is a visual guide; it is not a source of verified project outcomes. Do not treat this document as authorization to publish.
