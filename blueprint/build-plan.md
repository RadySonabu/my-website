# Build Plan

> One of the two planning docs you provide. Write it directly, develop it through
> any AI conversation, or optionally run `/discovery`. Keep the items high-level
> even when `project-plan.md` is detailed; later `/feature` specs hold the depth
> for each build item.

The features that make up this project, high level and in rough build order, one
line each, no detail (that comes per feature). Rough is fine at first, but before
`/overview` runs this file should be shaped into a checkbox list the build loop
can track.

Keep it as a checklist. Run `/feature` with no number to spec the **next
unchecked** item, or `/feature 3` / `/feature "login"` to pick a specific one.
Completed features get checked off here, so the build plan doubles as your
progress tracker. A big item gets split into sub-items (4a, 4b, etc.) when you
spec it.

## Continuing after the initial build

This is a living roadmap, not a plan that freezes when the first release is
done. Keep completed items checked, then append new unchecked features as the
project grows. Optional milestone headings such as `## MVP` and `## Post-MVP`
keep a longer plan readable without changing how `/feature` finds the next
unchecked item.

Do not renumber completed features because their archived specs refer back to
those numbers. Continue with the next unused number. If a new feature materially
changes the product direction, users, data, stack, monetization, UI/UX, or
deployment, update the relevant part of `project-plan.md` too. Then re-run
`/overview` before spec'ing the feature.

You can edit this file directly or ask the AI to start a new feature by name. If
`/feature "team workspaces"` does not match an existing item, it will propose the
new build-plan line and any necessary project-plan changes, wait for approval,
refresh the overview, and then write the feature spec.

Scaffolding the app (create-next-app, etc.) and prototyping the look are
pre-build steps, not features (see the README), so don't list them here. Start
with your first real slice of functionality.

A common order that works well: build the core UI with placeholder data first,
then wire up data, auth, and integrations. Add deployment readiness only when
the app is worth shipping or a provider config change is part of the work. Adapt
it to your project.

## Format

Use checkboxes. Each item should be a feature-sized outcome, not a loose task or
a whole product area.

Good:

- [ ] 1. **Skill submission** - upload a skill package and save its metadata
- [ ] 2. **Validation result** - run checks and show pass/fail status for a skill
- [ ] 3. **Directory listing** - browse and filter published skills
- [ ] 4. **Deployment readiness** - configure Render or Vercel and verify the
  production build

Avoid:

- Upload stuff
- Database
- Make it look nice
- Auth, billing, dashboard, validation, and deploy

If your first pass is just rough bullets, that is okay. Run `/overview` after
filling both planning docs; it will flag plan-shape problems and can propose a
cleaned-up checkbox version before generating the project overview.

- [x] 1. **Site shell** - single-page scroll layout with Home/About/Contact sections and anchor nav
- [x] 2. **Projects grid & detail pages** - card grid on the scroll page + `/projects/[slug]` detail pages, using placeholder project data
- [x] 3. **Resume download** - downloadable PDF link (retired: removed from the
  hero along with the personal name/LinkedIn link when the site repositioned
  from a personal to a company portfolio; see `project-plan.md` §3)
- [x] 8. **SEO & real bio content** - real About-section bio (from resume), meta tags, Open Graph, JSON-LD Person structured data, sitemap.xml, robots.txt
- [x] 4. **Contact form** - form UI + Nodemailer/Gmail SMTP backend with honeypot/rate-limiting
- [x] 5. **Project data wiring** - Upstash Redis storage, replace placeholder data with real reads for the grid and detail pages
- [x] 6. **Admin login** - secret route, bcrypt password check, signed-cookie session
- [x] 7. **Admin project management**
  - [x] 7a. **Dashboard project list** - replace the placeholder dashboard with a real list read from Redis, each with an Edit link, plus a "New project" link
  - [x] 7b. **Create project** - form with an auto-generated (editable) slug, Zod validation, and a Redis write
  - [x] 7c. **Edit project** - pre-filled form and a Redis write updating the existing record
  - [x] 7d. **Delete project** - remove a project record and its index entry, with a confirmation step
- [x] 9. **Services section** - "Services" section on the single-page scroll site listing what Ubanox offers, using static content (no admin editing, no storage)
- [x] 10. **PH trends section** - "What's Trending in the Philippines" section on the single-page scroll site, rendered from a validated JSON data file that the scheduled PH trends task refreshes twice daily
