# ZSTH Engineering — Portfolio of Zwe Shin Thant Htun

A premium, responsive portfolio for **Zwe Shin Thant Htun / ZSTH Engineering** — Full-Stack Developer | Cloud Engineering | Data Engineering.

> Building Software, Engineering Cloud Infrastructure, and Transforming Data.

Built with Next.js (App Router), React 19, TypeScript in strict mode, Tailwind CSS v4, shadcn/ui-style primitives, Framer Motion, Lucide React and MDX. Designed for international recruiters, with every claim labelled honestly: **Professional Experience**, **Practicing** or **Currently Learning**.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, React Server Components, Turbopack builds) |
| Language | TypeScript 5.9 — `strict`, `noUncheckedIndexedAccess` |
| Styling | Tailwind CSS v4 (CSS-first tokens in `src/app/globals.css`) |
| UI primitives | shadcn/ui-style components on Radix (`dialog`, `dropdown-menu`, `slot`) + `cva` |
| Motion | Framer Motion (respects `prefers-reduced-motion`) |
| Icons | Lucide React |
| Content | MDX via `next-mdx-remote/rsc`, `gray-matter`, `remark-gfm`, `rehype-slug`, `rehype-autolink-headings` |
| Theming | `next-themes` (class strategy, dark default, system option) |
| Fonts | Geist Sans & Geist Mono (`geist`) |
| Validation | Zod 4 — shared schema for client and server |
| Testing | Vitest |

---

## Getting started

**Requirements:** Node.js 20.9 or newer (developed on Node 22), npm 10+.

```bash
npm install
cp .env.example .env.local   # optional — sensible defaults work without it
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Run `tsc --noEmit` |
| `npm test` | Run the Vitest suite once |
| `npm run test:watch` | Run Vitest in watch mode |

---

## Environment variables

All environment variables are optional. Nothing breaks when they are absent — the contact form falls back to composing an email in the visitor's mail client.

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Canonical site origin used for metadata, Open Graph, sitemap and robots. Defaults to `https://zsth.engineering` — set this to your real production domain before launch. |
| `RESEND_API_KEY` | For direct email delivery | API key from [Resend](https://resend.com). Must be paired with `CONTACT_FROM_EMAIL`. |
| `CONTACT_TO_EMAIL` | No | Recipient inbox for contact-form messages. Defaults to `zweshinnthanthtun256@gmail.com`. |
| `CONTACT_FROM_EMAIL` | For direct email delivery | Verified sender, e.g. `ZSTH Engineering <contact@yourdomain.com>`. |

> **Never commit real secrets.** Set them in `.env.local` locally and in your hosting provider's environment settings (e.g. Vercel → Project → Settings → Environment Variables).

---

## Routes

| Route | Rendering | Description |
| --- | --- | --- |
| `/` | Static | Homepage: Hero → Professional introduction → Technology expertise → Professional experience → Featured projects → Engineering journey → Latest articles → Contact |
| `/about` | Static | Introduction, background, enterprise work, current interests, career direction, education & certifications |
| `/experience` | Static | AYA Bank role, responsibilities, working principles, confidentiality note |
| `/skills` | Static | Skills matrix labelled Professional Experience / Practicing / Currently Learning |
| `/projects` | Static + client filter | All project case studies with category filters (All, Software, Cloud, Data) |
| `/projects/[slug]` | SSG | Case study: 30-second summary (problem / approach / outcome + stack), architecture diagram, then expandable long-form sections, honest note, prev/next |
| `/journey` | Static | Engineering journey roadmap — clearly labelled as planned, not completed experience |
| `/blog` | Static + client search | MDX articles with search across title, description, category and tags, plus category filters |
| `/blog/[slug]` | SSG | MDX article with table of contents, scroll-spy, code copy buttons, related articles, JSON-LD |
| `/contact` | Static + form | Contact details, availability, and the contact form |
| `/api/contact` | Dynamic (Node) | `POST` only — Zod validation, honeypot, in-memory rate limit, Resend delivery |
| `/sitemap.xml`, `/robots.txt` | Static | Generated from `siteConfig.url`, projects and blog posts |
| `/opengraph-image`, `/twitter-image`, `/icon.svg` | Static | Generated social card (1200×630) and favicon |
| Not found | Static | Custom 404 page with helpful destinations |

Plus route-level loading skeletons (`loading.tsx`) for `/projects`, `/projects/[slug]`, `/blog` and `/blog/[slug]`, and `error.tsx` / `global-error.tsx` boundaries.

---

## Project structure

```text
src/
  app/
    layout.tsx                 Root layout: fonts, metadata, theme, skip link, header, footer
    page.tsx                   Homepage composition + Person JSON-LD
    globals.css                Design tokens, utilities, animations, MDX typography
    about/ experience/ skills/ journey/ contact/
    projects/                  page.tsx, loading.tsx, [slug]/page.tsx, [slug]/loading.tsx
    blog/                      page.tsx, loading.tsx, [slug]/page.tsx, [slug]/loading.tsx
    api/contact/route.ts       Contact endpoint
    sitemap.ts robots.ts opengraph-image.tsx twitter-image.tsx icon.svg
    not-found.tsx error.tsx global-error.tsx
  components/
    layout/                    Site header, mobile nav sheet, footer, theme provider/toggle
    shared/                    Brand mark, section, section heading, page hero, reveal, badges, etc.
    home/                      Homepage sections + SystemVisual instrument panel
    projects/                  Project card, visual, architecture diagram, projects explorer
    blog/                      Article card, callout, code block, MDX map, TOC, blog explorer
    contact/                   Contact form
    ui/                        Button, badge, card, input, skeleton, separator, dropdown, sheet
  content/blog/                MDX articles (one per topic)
  lib/                         Typed content/data modules, helpers, validation, SEO, contact
public/
  cv/                          Downloadable CV (PDF)
  projects/                    Project screenshots (optimised through next/image)
tests/                         Vitest suites
```

---

## How content is organised

All content lives in typed modules under `src/lib/`, so pages stay presentational and data is validated by TypeScript:

| File | What it controls |
| --- | --- |
| `src/lib/site.ts` | Name, brand, title, tagline, description, email, social links, CV path, site URL, keywords |
| `src/lib/navigation.ts` | Header navigation and active-route matching |
| `src/lib/profile.ts` | Education, certifications, languages, quick facts, technical interests |
| `src/lib/experience.ts` | Professional experience entries, responsibilities, confidentiality note, working principles |
| `src/lib/skills.ts` | Skill levels, categories, individual skills and their notes |
| `src/lib/journey.ts` | Roadmap disclaimer, current position, 2027/2028/2029 phases |
| `src/lib/projects.ts` | All project case studies (content, architecture layers, stack, links, honest notes) |
| `src/lib/blog.ts` | File-system loader for MDX posts, frontmatter validation with Zod, reading time |
| `src/lib/blog-utils.ts` | Pure blog logic: reading time, search/filter, related posts, heading/TOC extraction |
| `src/lib/seo.ts` | `createMetadata()` helper: canonical URL, Open Graph, Twitter card |
| `src/lib/contact.ts` | Contact email config, mailto fallback, HTML/text email builders |
| `src/lib/validation.ts` | Shared Zod schema for the contact form |

### Adding a blog article

1. Create `src/content/blog/<slug>.mdx` where `<slug>` matches `^[a-z0-9-]+$`.
2. Add frontmatter:

```yaml
---
title: "Article title"
description: "One or two sentences used for cards, meta description and search."
date: "2026-12-10"          # YYYY-MM-DD
category: "Laravel"         # one of the eight categories in BLOG_CATEGORIES
tags: ["laravel", "api"]    # lowercase tags, also used for related posts
featured: false             # mark one article as the featured post
---
```

3. Allowed categories (`BLOG_CATEGORIES` in `src/lib/blog-utils.ts`): Software Engineering, Laravel, AWS, Cloud Engineering, DevOps, Python, SQL, Data Engineering.
4. Write Markdown/MDX. Components available out of the box:
   - `<Callout type="note | tip | warning | learning" title="Optional title">…</Callout>`
   - Fenced code blocks get a language label and a copy-to-clipboard button automatically.
   - `##` and `###` headings are slugged, linked and collected into the table of contents.
5. The post automatically appears in `/blog`, search, `/sitemap.xml`, related posts and — if it is among the three newest — the homepage.

> MDX note: avoid raw `{`, `}` or `<` in prose (wrap them in backticks). Invalid frontmatter is skipped with a console warning rather than crashing the build.

### Adding or editing a project

Edit the `projects` array in `src/lib/projects.ts`. Each entry includes category, kind, status, summary, a short `quickTake` (problem / approach / outcome) used by the "30-second read" panel, stack, links, problem/solution, architecture layers, implementation notes, challenges, results and an honest `resultsNote` / `linksNote`. The `/projects` filters, counts, detail pages, sitemap and prev/next navigation all derive from this array.

Screenshots live in `public/projects/`. Projects without an image render a generated engineering blueprint cover instead.

### Replacing the CV

Replace `public/cv/zwe-shin-thant-htun-cv.pdf` and, if the filename changes, update `siteConfig.cv` in `src/lib/site.ts`.

---

## Contact form behaviour

The form is honest about what it can do in each environment:

- **Email delivery configured** (`RESEND_API_KEY` + `CONTACT_FROM_EMAIL` present):
  1. Client validates with Zod for instant feedback.
  2. Submits JSON to `POST /api/contact`.
  3. The server re-validates with the same schema, silently discards honeypot submissions, applies a best-effort in-memory rate limit (5 requests / 10 minutes / IP) and sends via Resend with `reply_to` set to the visitor's email.
  4. Success and error states are announced accessibly (`role="status"` / `role="alert"`).
- **Not configured** (default): the form validates locally, then opens the visitor's email client (`mailto:`) with the subject and message pre-composed. A fallback panel also offers an "Open email app" button and a "Copy message" button. Nothing is stored or sent by the site.
- **Honeypot:** a hidden `website` field; if filled, the API returns success without sending anything.

The rate limiter is in-memory and per server instance — adequate for a personal portfolio inbox, but for higher-traffic or multi-instance setups use a durable store (e.g. Upstash Redis / Vercel KV).

---

## SEO & accessibility

- Per-page metadata through `createMetadata()` — titles, descriptions, canonical URLs, Open Graph and Twitter cards.
- `metadataBase` derived from `NEXT_PUBLIC_SITE_URL`; dynamic `sitemap.xml` and `robots.txt`.
- Generated Open Graph / Twitter image (1200×630) and SVG favicon.
- JSON-LD: `Person` on the homepage, `BlogPosting` on articles.
- Semantic landmarks (`header`, `nav`, `main`, `footer`), skip-to-content link, visible focus styles, `aria-current` for navigation and TOC, labelled form fields with `aria-invalid` / `aria-describedby`, alt text for every screenshot.
- `prefers-reduced-motion` respected globally in CSS and in Framer Motion (`useReducedMotion`).
- Dark and light themes with system preference support; the dark instrument panels are intentionally always dark for contrast.

---

## Testing & quality checks

```bash
npm run typecheck   # TypeScript strict
npm run lint        # ESLint
npm test            # 65 Vitest tests
npm run build       # Production build
```

The Vitest suite covers:

- `tests/blog-utils.test.ts` — reading time, search/filter, related-post ranking, featured post, heading/TOC extraction.
- `tests/projects.test.ts` — data integrity (unique slugs, real GitHub links only, no dead demos, labelled learning builds), filters, counts, adjacency.
- `tests/contact.test.ts` — contact schema validation, honeypot, field errors, mailto composition, HTML escaping, email config detection.
- `tests/utils.test.ts` — `cn`, `slugify`, `formatDate`, `absoluteUrl`, skills data integrity & honest levels.

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab.
2. In Vercel, **Add New → Project** and import the repository. The framework preset (Next.js) and build settings are detected automatically.
3. Add environment variables:
   - `NEXT_PUBLIC_SITE_URL` = your production URL (e.g. `https://your-domain.com`)
   - Optional: `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
4. Deploy. `next.config.ts` includes `outputFileTracingIncludes` so the local MDX files in `src/content/blog/` are bundled with the serverless functions, and adds baseline security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

The portfolio is otherwise fully static — pages are prerendered at build time, and only `/api/contact` runs on demand.

---

## Honesty principles baked into the site

This portfolio intentionally avoids inflated claims:

- **Project screenshots, metrics and results are real or explicitly absent.** Verified figures (e.g. StockPilot's README-recorded test run) are quoted with their source and context.
- **No fake testimonials, user counts, uptime, revenue or credentials.**
- **Learning is labelled learning.** AWS, Docker, Terraform, Python, Spark, Glue, Athena, Redshift and Airflow are marked *Currently Learning*; no professional experience is claimed for them.
- **The journey page is a roadmap, not a track record.** 2027–2029 phases are marked *Planned*.
- **No dead links.** Demo URLs that are not currently reachable (the old Render demos) are set to `null` rather than linked. Learning builds have `repositoryUrl: null` until public repositories exist.
- **Private work stays private.** Student Management System (CampusCore) is described only at a high level.
- **Contact form never pretends.** If email delivery is not configured, it composes a message in the visitor's mail client instead of showing a fake success message.

See [`CONTENT_REVIEW.md`](./CONTENT_REVIEW.md) for the short list of placeholders to confirm before going live.
