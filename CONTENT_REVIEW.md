# Content review checklist

Before sharing this portfolio publicly, review the following items. Everything else is wired to real, verified information (CV, GitHub repositories, LinkedIn profile).

## 1. Production domain

- [ ] **`NEXT_PUBLIC_SITE_URL`** defaults to `https://zsth.engineering` in `src/lib/site.ts`. Set the real production URL in your hosting environment (e.g. Vercel) so canonical URLs, Open Graph tags, `sitemap.xml`, `robots.txt` and the JSON-LD `url` are correct.
- [ ] The generated Open Graph card (`src/app/opengraph-image.tsx`) displays `zsth.engineering`. Update the label there if the final domain differs.

## 2. Contact email delivery

- [ ] Without `RESEND_API_KEY` and `CONTACT_FROM_EMAIL`, the contact form falls back to opening the visitor's email client (`mailto:`). This works everywhere with no secrets, but automated delivery requires:
  - a [Resend](https://resend.com) account and API key (`RESEND_API_KEY`),
  - a verified sender domain or address (`CONTACT_FROM_EMAIL`),
  - optionally a different recipient (`CONTACT_TO_EMAIL`; defaults to `zweshinnthanthtun256@gmail.com`).
- [ ] The sender address must be verified in Resend, or delivery will fail with a 502 and the visitor will be asked to email directly.

## 3. Project entries to refresh as work progresses

| Project | Current state in `src/lib/projects.ts` | What to update later |
| --- | --- | --- |
| **CoreFlow CRM** | Portfolio build, public repo linked, no hosted demo (`demoUrl: null`), screenshot used | If a demo is deployed and kept online, add its URL to `demoUrl` |
| **StockPilot** | Portfolio build, public repo linked, no hosted demo, README-recorded verification: 14 tests / 31 assertions | Update the verification figures if the README changes; add `demoUrl` if hosted |
| **JobSphere** | Portfolio build, public repo linked, old Render demo removed (`demoUrl: null`) | Add `demoUrl` if a new hosted demo exists |
| **Student Management System (CampusCore)** | Private project — high-level description only, screenshot used, `repositoryUrl: null` | Keep private details out; adjust only if the project becomes public |
| **AWS Data Pipeline Lab** | Learning build · In progress — no repo linked, no metrics | Link the repository and update status/implementation as the lab is built |
| **AWS Terraform Baseline** | Learning build · Planned — no repo linked, no metrics | Link the repository and update as milestones complete |

## 4. Skills & roadmap

- [ ] Skill levels are deliberately conservative (see `src/lib/skills.ts`). When real work proves a skill, move it from *Currently Learning* → *Practicing* → *Professional Experience* and update the note.
- [ ] The 2027–2029 roadmap in `src/lib/journey.ts` is labelled **planned**. Add the **AWS Certified Cloud Practitioner** certification only when it is actually earned, in `src/lib/profile.ts` (`certifications`).

## 5. Blog articles

Eight articles exist, one per category:

| Article | Category | Framing |
| --- | --- | --- |
| `from-application-developer-to-data-engineer.mdx` | Data Engineering | Learning note |
| `tenant-isolation-multi-tenant-laravel-crm.mdx` | Software Engineering | From practice (featured) |
| `planning-first-aws-batch-pipeline-s3-glue-athena.mdx` | AWS | Learning note |
| `designing-authoritative-laravel-api-for-react-spa.mdx` | Laravel | From practice |
| `what-gitlab-ci-taught-me-about-cloud-engineering.mdx` | DevOps | From practice + learning |
| `stock-is-a-ledger-not-a-number.mdx` | SQL | From practice |
| `python-habits-for-data-engineering.mdx` | Python | Learning note |
| `aws-cloud-foundation-roadmap-2027.mdx` | Cloud Engineering | Learning note |

- [ ] The `learningCategories` set in `src/app/blog/[slug]/page.tsx` decides which categories display the **Learning note** badge and sidebar disclaimer (AWS, Cloud Engineering, Python, Data Engineering). Adjust if an article's framing changes.
- [ ] Code excerpts in articles are illustrative simplifications of the real implementations. If you publish full companion repositories, link them from the article prose.

## 6. CV

- [ ] `public/cv/zwe-shin-thant-htun-cv.pdf` is the real CV. Its heading reads "Laravel & Java Full-Stack Developer" while the site title is "Full-Stack Developer | Cloud Engineering | Data Engineering" — update the PDF if you want them to match exactly.
- [ ] If you replace it with a new filename, update `siteConfig.cv` in `src/lib/site.ts`.

## 7. Final checks

- [ ] `npm run typecheck && npm run lint && npm test && npm run build` all pass locally.
- [ ] Open `/`, `/about`, `/experience`, `/skills`, `/projects`, `/projects/coreflow-crm`, `/journey`, `/blog`, `/blog/tenant-isolation-multi-tenant-laravel-crm`, `/contact` and a non-existent URL.
- [ ] Toggle light/dark theme and test at mobile and desktop widths.
- [ ] Submit the contact form once with and (if configured) without email delivery.
