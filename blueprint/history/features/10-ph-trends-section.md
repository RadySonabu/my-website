# Feature: PH trends section

**From build-plan:** feature 10
**Status:** verified

## Goal

Add a "What's Trending in the Philippines" section to the single-page scroll
site, rendered from a committed JSON data file. The scheduled PH trends task
(see `AGENTS.md`, "Scheduled PH trends updates") refreshes that one file twice
daily, so this feature builds the schema, the seed data, and the section that
the task will keep up to date.

## In scope

- Zod schema, types, and parse helper in `app/lib/ph-trends.ts` (the contract
  the scheduled task is checked against).
- Seed `app/data/ph-trends.json` with real, current trends so the section is
  visible on the preview.
- `PhTrendsSection` server component: trend cards (title, category, summary,
  source link, date spotted, optional "New" badge) and a "Last updated" line
  in PHT.
- Page wiring: `#trends` section between Services and Contact, plus a
  "Trends" nav link.
- Safe failure: if the data is missing, empty, or invalid, the section and
  its nav link are not rendered and the rest of the page is unaffected.

## Out of scope

- Admin editing, Redis storage, or any API route for trends.
- Changing the scheduled task itself (already updated to the data-only rules).
- Fetching trends at request time; data only changes through commits.
- SEO changes (sitemap, JSON-LD) for the section.

## Build loop

Build one step at a time, never the whole feature at once.

1. Plan mode lays out the step before any code.
2. The AI implements just that step.
3. It shows the diff (not full files); you read it and understand it.
4. You approve, then choose whether to commit a checkpoint or roll straight on.
   Checkpoints are optional; `/complete` makes the real feature-level commit at the end.

Never accept a step you haven't read. If a diff is too big to review, the step was too big, so split it.

## Build steps

- [x] **Step 1 - Schema and parse helper** - `app/lib/ph-trends.ts` with the
  Zod schema, exported types, `parsePhTrends(raw: unknown)` that returns the
  parsed data or `null` (invalid or zero trends), and
  `formatUpdatedAtPht(iso: string)`; plus `app/lib/ph-trends.test.ts`.
  *Done when:* tests cover a valid file, more than 12 trends, an 81-char
  title, a 281-char summary, an `http://` link, a `javascript:` link, an HTML
  tag in text, a markdown link in text, a bad category, a bad date, an empty
  list (returns `null`), and the PHT formatter; `npm run test` passes.
- [x] **Step 2 - Seed data** - `app/data/ph-trends.json` with 6 to 10 real,
  current PH trends, written in original words, matching the schema.
  *Done when:* `parsePhTrends` accepts the file (covered by a test that
  imports the real file) and every link is a working `https://` source.
- [x] **Step 3 - Section component** - `app/components/PhTrendsSection.tsx`,
  a server component that takes parsed data and renders responsive cards in
  the same visual style as `ServicesSection`, with outbound links using
  `target="_blank" rel="noopener noreferrer nofollow"` and text rendered as
  plain React text only. *Done when:* the component type-checks and renders
  every field; no `dangerouslySetInnerHTML` anywhere.
- [x] **Step 4 - Page wiring** - in `app/page.tsx`, import the JSON, run
  `parsePhTrends`, render `<section id="trends">` (heading "What's Trending
  in the Philippines", wrapped in `ScrollReveal`) between Services and
  Contact, and add a "Trends" nav link only when the data parsed.
  *Done when:* with valid data the section and nav link appear; with the
  JSON replaced by `{"updatedAt":"x","trends":[]}` locally, neither appears
  and the rest of the page renders.
- [x] **Step 5 - Verify on a preview deploy** - push the `feature/` branch
  (separate yes required) so Vercel runs `npm run build` and a preview
  deploy. *Done when:* the Vercel preview build succeeds, the section looks
  right on desktop and mobile widths, and the nav link scrolls to it.

## Files / areas

- `app/lib/ph-trends.ts` (new)
- `app/lib/ph-trends.test.ts` (new)
- `app/data/ph-trends.json` (new; afterwards the only file the scheduled task may change)
- `app/components/PhTrendsSection.tsx` (new)
- `app/page.tsx` (section and conditional nav link)

## Data / contracts

**Load-bearing.** The scheduled task writes this shape and is checked against
the schema in `app/lib/ph-trends.ts`. Field names and limits must match the
"PH trends data" model in `project-overview.md` and the limits in `AGENTS.md`.

```ts
type PhTrendCategory =
  | "Social media" | "News" | "Entertainment" | "Sports"
  | "Tech" | "Music" | "Lifestyle";

interface PhTrend {
  id: string;          // kebab-case slug, unique within the file
  title: string;       // 1 to 80 chars, plain text
  category: PhTrendCategory;
  summary: string;     // 1 to 280 chars, plain text
  sourceName: string;  // 1 to 60 chars
  sourceUrl: string;   // https:// only
  spottedOn: string;   // YYYY-MM-DD
  isNew?: boolean;
}

interface PhTrendsData {
  updatedAt: string;   // ISO 8601 with +08:00 offset
  trends: PhTrend[];   // 0 to 12; zero means "hide the section"
}
```

Text fields reject `<` followed by a letter or `/` (HTML tags) and the
markdown link pattern `](`. Duplicate `id` values are rejected.

## Testing

- Vitest is configured (`npm run test`), so the test gate is on for Step 1
  and Step 2 (schema, parse helper, formatter, seed file validity).
- Steps 3 and 4 are UI and ride on build plus preview screenshots, per
  `coding-standards.md`.
- **Environment limit:** `node_modules` is not installed in this session and
  package installs are blocked, so `npm run test` and `npm run build` cannot
  run here. Step 5's Vercel preview build is the build gate. The unit tests
  need a run where dependencies are available (your machine, or a CI run)
  before `/complete`; that gap is reported, not waived.

## Notes for the AI

- Server components only; nothing here needs `'use client'`.
- Static JSON import is deliberate: a syntax error in the file fails the
  Vercel build, so the live site keeps its previous deploy instead of
  breaking. Schema-level problems are caught at render by `parsePhTrends`.
- Format "Last updated" with `Intl.DateTimeFormat` and
  `timeZone: "Asia/Manila"` so output is the same on any server.
- Match `ServicesSection` card styling and existing Tailwind tokens; no new
  dependencies.
- `AGENTS.md` asks for the Next.js docs in `node_modules/next/dist/docs/`
  before writing code; they are unavailable here, so use only patterns
  already present in this repo (server components, static imports) and add
  no new Next.js APIs.
- No em dashes in code comments, content, or commit messages.

## Completion evidence

- Tests: `npm run test` passed in GitHub Actions run 47704492419 on commit
  `2867344` (7 files, 50 tests, including 19 in `app/lib/ph-trends.test.ts`).
- Build: `npm run build` passed on Vercel for commits `886cef6`
  (dpl_EVJroJF2NFcweP6ECD4VRmgdfoc3) and `2867344`
  (dpl_E4Qa1ryjdr8Y9yAjfxBo3E2NtSwo), including TypeScript.
- Not observed in a browser: the rendered section, the Trends nav link, the
  empty-data hiding in Step 4, and the desktop and mobile check in Step 5. The
  preview sits behind Vercel SSO and the regular check gate is `manual`.
- Known gap: the CI `Verify` build step fails in GitHub Actions because the
  Redis env vars are not set there; this predates feature 10 and is addressed
  by the planned Redis removal.
- The branch also carries the CI setup from `/ci` (`.github/workflows/verify.yml`,
  the `verify` script, and the Verify line in `AGENTS.md`).
