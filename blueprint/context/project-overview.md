# my-website - Project Overview

<!-- blueprint:source-hash c1cb28c21c30d1184364748f2a3cd77dad3702ac5c29068c6410a6a00c3c6385 -->

> A company portfolio website for Ubanox, an AI solutions company, showcasing
> projects and services to prospective clients, with a private admin area for
> managing project content without redeploying.

## Problem

Businesses and individuals evaluating an AI solutions provider need to assess
capability quickly and find a way to get in touch. A company portfolio site
solves this by presenting projects and services in a fast-scanning format,
with a low-friction contact path. Managing project content today would
otherwise require a redeploy for every edit; a private admin area removes
that friction.

## Users

- **Businesses and individuals seeking AI solutions (public, primary)** - need
  fast scanning, clear proof of capability, and an easy path to contact.
- **Company admin (private, secondary)** - accesses a hidden admin login to
  create and edit projects without touching code or redeploying.

## Features

1. **Site shell** - single-page scroll layout with Home/About/Contact sections
   and anchor-linked nav.
2. **Projects grid & detail pages** - card grid embedded in the scroll flow;
   each card links to a dedicated `/projects/[slug]` detail page. Uses
   placeholder data until feature 5 wires up storage.
3. **Resume download** *(retired)* - a downloadable PDF link that shipped for
   the personal-portfolio version of the site. Removed from the hero along
   with the personal name and LinkedIn link when the site repositioned to a
   company portfolio; no longer part of the active feature set.
8. **SEO & real bio content** - real About-section content, plus metadata,
   Open Graph tags, JSON-LD structured data, `sitemap.xml`, and `robots.txt`,
   so search results surface for company and service searches (e.g.
   "Ubanox", "AI solutions company", "AI development" + Philippines).
4. **Contact form** - form UI plus a Nodemailer/Gmail SMTP backend, with
   honeypot and basic rate-limiting spam protection.
5. **Project data wiring** - Upstash Redis storage; replaces placeholder data
   with real reads for the grid and detail pages.
6. **Admin login** - secret, unlinked route; bcrypt-hashed password checked
   server-side; session via signed cookie.
7. **Admin project management** - create/edit/delete project records (writes
   to Redis) from the admin UI, split into a dashboard list (7a), create
   form (7b), edit form (7c), and delete action (7d).
9. **Services section** - a "Services" section in the single-page
   scroll site listing Ubanox's service lines: custom software/web
   development (Next.js/React), AI integration & automation (LLM features,
   chatbots, agents, workflow automation), data & backend systems (APIs,
   databases, pipelines), consulting/strategy, marketing, UI/UX design, and
   training/workshops. Engagement model is end-to-end (idea to launch).
   Static content only - no admin editing, no storage, same tier as the
   About section.
10. **PH trends section** *(next up)* - a "What's Trending in the
   Philippines" section on the single-page scroll site listing 6 to 12
   current Philippine trends. Rendered as plain text from
   `app/data/ph-trends.json`, validated by a Zod schema in
   `app/lib/ph-trends.ts`; the section hides itself if the data is missing,
   empty, or invalid. Refreshed twice daily by the scheduled task described
   in `AGENTS.md` ("Scheduled PH trends updates"). No admin editing, no
   Redis.

## Data model

### Project record

Stored as JSON in Upstash Redis under key `project:{id}`, plus a separate
index list of project IDs for ordering. No fixed schema - fields can be added
later without migrating existing records.

MVP fields:

- `id` / `slug` (string) - unique identifier, used in the URL
  (`/projects/my-project`). **Load-bearing**: feature 2 routes on this before
  feature 5 makes it a real Redis key.
- `title` (string) - project name
- `summary` (string) - one-liner for the card grid
- `description` (string) - fuller write-up for the detail page (can be
  drafted with Claude Haiku during admin authoring)
- `techStack` (array of string) - e.g. `["Next.js", "Postgres", "Tailwind"]`
- `role` (string) - the company's role on the project (e.g. "Full-stack
  developer")
- `year` / `dateCompleted` (string/date) - for sorting and context
- `thumbnailUrl` (string) - card grid image
- `liveUrl` (string) - link to a live demo/site, if any
- `repoUrl` (string) - link to the GitHub repo, if public
- `featured` (boolean) - pins standout projects to the top of the grid
- `createdAt` / `updatedAt` (timestamp) - auto-managed, not admin-edited

Deferred (post-MVP, no migration needed to add later): `images` (array of
additional screenshots), `order` (number, manual sort control), `status`
(`"published"` | `"draft"`).

### PH trends data (feature 10)

Stored as a committed JSON file, `app/data/ph-trends.json`, not in Redis.
**Load-bearing**: the scheduled task writes this shape and the schema in
`app/lib/ph-trends.ts` is the contract it is checked against.

- `updatedAt` (string, ISO 8601 with `+08:00` offset) - shown as
  "Last updated" in PHT
- `trends` (array, 0 to 12 items) of:
  - `id` (string, kebab-case slug) - stable React key
  - `title` (string, 1 to 80 chars)
  - `category` (enum) - `Social media`, `News`, `Entertainment`, `Sports`,
    `Tech`, `Music`, `Lifestyle`
  - `summary` (string, 1 to 280 chars) - original wording, plain text
  - `sourceName` (string, 1 to 60 chars)
  - `sourceUrl` (string, `https://` URL only)
  - `spottedOn` (string, `YYYY-MM-DD`)
  - `isNew` (boolean, optional) - set by the PM run for items added since
    the AM run

Text fields reject HTML tags and markdown link syntax.

## Tech stack

- **Next.js** - framework (App Router, no `src/` directory)
- **ShadCN UI** - component library
- **Tailwind v4** - styling, CSS-first `@theme` config
- **Upstash Redis** (Vercel Marketplace, free tier) - project record storage
- **bcrypt** - admin password hashing, checked server-side; session via
  signed cookie
- **Claude Haiku** - drafts project descriptions and page copy during admin
  authoring (not a standalone feature - an authoring convenience inside
  feature 7)
- **Nodemailer + Gmail SMTP** - contact form backend via a Next.js API route;
  Google App Password (2FA-enabled Gmail account) stored as an env var

## Monetization

The site itself doesn't process payments or subscriptions - it's a
marketing/portfolio site for a company whose revenue comes from client work
delivered off-site.

> TODO (open question) - Vercel's Hobby tier is licensed for non-commercial
> use. Now that Ubanox is an actual company using this site commercially,
> confirm whether a paid Vercel plan is needed before/at launch rather than
> assuming Hobby still applies.

## UI/UX

- **Tone** - dark, moody, high-contrast; minimalist but distinctive
- **Motion** - subtle fade/slide-in animations on scroll; restrained, not
  flashy
- **Navigation** - single-page scroll (Home/About/Services/Trends/Contact) with
  anchor links; the Projects section links out to standalone detail pages
- **Admin UI** - functional/plain; does not need to match the public site's
  polish
- **About section** - real company content (not placeholder), written to
  naturally surface company/service keywords for search
- **Services section** - static content, same tier as About; no admin
  editing or storage (feature 9)

Routes:

- `/` - single-page scroll site (Home/About/Services/Trends/Contact, Projects grid)
- `/projects/[slug]` - project detail page
- admin route - secret, unlinked path; not documented here per the plan's
  intent to keep it undiscoverable

## Deployment

- **Host** - Vercel, GitHub-connected, auto-deploy on push to `main`
- **Status** - already live; project `my-website` under `radysonabus-projects`,
  linked to `RadySonabu/my-website`
- **Build** - `next build` (Vercel default detection, no `vercel.json` needed)
- **Env vars** (names only) - Upstash Redis connection credentials, admin
  password hash, Gmail App Password for Nodemailer SMTP, Claude Haiku API key
- **Automated content** - the scheduled PH trends task commits and pushes
  only `app/data/ph-trends.json` to `main` twice daily (rules in
  `AGENTS.md`), triggering a Vercel deploy each time (about 60/month,
  within Hobby limits). Every other change goes through the reviewed loop.
- **Cost** - currently $0/month (Vercel Hobby + Upstash free tier), aside from
  minor one-time Claude Haiku API usage during content drafting - pending the
  Hobby-tier commercial-use question above

## Open questions

- Vercel Hobby tier vs. commercial use (see Monetization) - needs a decision
  before/at launch.
