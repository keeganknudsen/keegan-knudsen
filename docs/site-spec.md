# Portfolio Site Spec

* **Author:** Keegan Knudsen
* **Date:** 2026-12-07
* **Status:** Phase 1 shipped (PR #1). Phase 2 visual pass shipped (PR #2). Phase 3 skier background built on branch `phase-3-skiers`. See Status below.

## Status

**Phase 1 shipped** (PR #1, live at `keegan-knudsen.vercel.app`): five sections, project cards driven by `content/projects.ts`, sticky nav with a theme toggle, social icon links, metadata, a generated preview image and icon, and Vercel Web Analytics. Done checks passed locally: static build; Lighthouse mobile scores of accessibility 100, best practices 96, SEO 100; anchors clear the nav; no hydration warning; no sideways scroll at 360px. These were checked with headless Chrome scripts, not by clicking through manually.

**Deviations from the spec:**
* The preview image and icon are generated in code (`app/opengraph-image.tsx`, `app/icon.tsx`) instead of a hand-made PNG. Both still build as static images. Their blue is hard-coded (`#1d5aa6`) to match the provisional `--primary`.
* Email was removed from the site and the spec entirely. The intro and Contact use LinkedIn, GitHub, and X only.
* Social links are brand-logo icons drawn inline in `components/social-links.tsx` (lucide no longer ships brand icons, so no new package). Contact is a centered horizontal row.
* `CLAUDE.md` now allows glows in the dark-mode night-skiing background. The no-glows wording elsewhere in this spec predates that change.

**Decisions made along the way:** the DealMerge link is `https://dealmerge.com`. The Phase 1 accent is a placeholder (`oklch(0.46 0.14 252)` light, `oklch(0.75 0.12 240)` dark). Every other token is still the shadcn neutral.

**Phase 2 shipped** (PR #2, `/unslop` polish pass on branch `phase-2-unslop`):
* Tahoe blue locked: `#1d5aa6` light (6.2:1 on the background), `#6fa8e8` dark (7.8:1). These are picked values, not sampled from a photo. `app/icon.tsx` and `app/opengraph-image.tsx` already used `#1d5aa6`, so they did not change.
* Warm light ramp (background `#f7f4ee`, card `#fdfbf7`, text `#1f1b16`, muted `#71685c`) and night dark ramp (background `#0b0d14`, card `#11141c`, text `#eef0f5`, muted `#8a91a3`). Borders are hairlines. `--sidebar-*` and `--chart-*` deleted.
* Spacing: the hero fills the first screen with its content slightly above center (room for the Phase 3 skiers). Sections use `py-16` and `scroll-mt-14`, so anchored headings land 64px below the nav. Page edges are 16px on mobile and 24px from `sm` up.
* Name at weight 600 (not 700, see Type); section headings 500. Experience dates in Geist Mono with tabular figures, right-aligned.
* Project status is quiet mono text instead of a badge, with a small Tahoe-blue square (the trail-marker signature) on `in-progress` and `next` only. The `next` label is now "Next run", the site's one ski term.
* Contact stays centered on purpose: it closes the page like a footer.
* Gotcha: at 360px the nav fits exactly four links plus the toggle. A fifth link needs a mobile menu or must stay out of the nav.
* Checked with headless Chrome at 1440×900 and 360px (no sideways scroll, static build). Lighthouse not re-run.

**Phase 3 built** (branch `phase-3-skiers`, its own PR):
* `components/ski-slope.tsx`: a hand-written `<canvas>` with 6 stick figures about 14px tall (3 skiers with skis, body and poles; 3 snowboarders with a sideways board and arms out for balance; all lean into their turns). Half are `--primary` and half `--muted-foreground`. Tracks use `--input`, fade over 3s, and are drawn as one line for a board and two for skis. Colors are re-read when the `<html>` class changes, so the theme toggle recolors without a reload.
* `components/ski-slope-loader.tsx`: `next/dynamic` with `ssr: false`, which has to live in a client component. The canvas is not in the static HTML.
* Obstacles are the intro's `h1`, `p` and `a` elements, measured as tight text boxes (links include their padding). Figures steer toward the nearer side edge and slow down near them. Near the cursor they pick a side and brake (a cursor dead ahead would otherwise give no sideways push).
* Deviation: the intro `<section>` is now full-bleed so the skiers cover the whole width. `<main>` lost its column classes, and the other four sections sit in one column `div`. The layout is otherwise unchanged.
* Checked with headless Chrome at 1440×900 and 360px:
  * no figure pixels inside the text or button boxes over 10s in either size;
  * figures never reached a mouse parked in their path (closest about 30px);
  * the loop pauses off screen and when the tab is hidden;
  * reduced motion draws one frame and makes no further animation frames;
  * touch emulation keeps the figures skiing on their own;
  * the theme toggle recolors the figures;
  * no hydration warning, no sideways scroll, `/` still static.
* Lighthouse mobile, 3 runs each: performance 100 with the canvas on and off, blocking time about 10ms both ways. Accessibility 100, best practices 96, SEO 100.
* Polish pass (branch `polish/phase-3`):
  * 2 of 6 figures in Tahoe blue (one skier, one snowboarder), so the accent stays sparing.
  * Figures and tracks fade in over the top 48px of the intro and out over the bottom 96px, instead of cutting off at the section edges.
  * Below 640px wide, 3 figures instead of 6.
  * A figure only steers toward a side with a 28px lane beside the text, and only brakes while it is above the text. Where there is no lane (a 360px phone), it fades out above the text and back in below it. This fixed figures getting stuck against the screen edge on phones.
  * Checked with headless Chrome against the dev server: no figure pixels over the text at 1440px or 360px; no figures pinned at the phone's edges; pausing still works.

**Type size bump** (branch `polish/phase-3`, site-wide, one step up for readability):
* Body 16 → 18px; roles, dates, card text, stack lines and link buttons 14 → 16px; status labels 12 → 14px.
* Section headings 24 → 30px, the DealMerge heading 18 → 20px, card titles 16 → 18px. Intro unchanged.
* Nav links are 16px from `sm` up and stay 14px on phones (see the 360px nav gotcha above).

**Open TODOs:** FreeFuse "my role" line; About skiing detail and photo; confirm Space Grotesk; check the deployed link preview in LinkedIn or Slack; confirm Analytics is enabled in the Vercel dashboard. The Lighthouse scores were measured before the social-icon and centering changes. Accessibility was re-checked afterwards (still 100); the other categories were not.

## Overview

A single-page personal site that shows the projects Keegan has built and says a little about who Keegan is. It is not a résumé rewrite. Visitors are mainly hiring managers and recruiters for forward-deployed engineering roles (first choice) and software engineering roles. A visitor should learn three things in under a minute: what Keegan does, what Keegan has built, and how to get in touch.

Stack and rules come from `CLAUDE.md`: Next.js 16 (App Router), TypeScript, Tailwind v4, shadcn/ui on Base UI, deployed on Vercel. Read `node_modules/next/dist/docs/` before writing code (per `AGENTS.md`).

## Positioning

The site leads with one idea: **an engineer who builds full-stack software and works directly with the people who use it.** The evidence:

* DealMerge: shipped full-stack features to production, including a fix for a pilot customer's problem, and did business development that brought in 3 of the platform's roughly 5 pilots.
* First Chair: a live full-stack project whose README explains, in plain English, the bugs Keegan hit and how they were fixed.

The site does not mention location or availability.

## Page Structure

One route (`/`), statically built. A sticky top nav with anchor links (About, Experience, Projects, Contact) and a light/dark toggle. No per-project pages.

Section order:

1. Intro (skiing background added in Phase 3)
2. About
3. Experience
4. Projects
5. Contact

Experience comes before Projects because DealMerge is the strongest evidence. Swap the order once three or more projects have status `live`.

Anchor targets need a scroll offset so headings don't hide under the sticky nav.

### Theme toggle

The existing `ThemeProvider` (`components/theme-provider.tsx`: next-themes, defaults to system theme, `d` key toggles) stays as is. Add a visible toggle button in the nav. Render both the sun and moon icons and show one with CSS (`dark:` classes), so the server and browser render the same markup (no hydration warning).

### Metadata

Recruiters often see the site first as a pasted link, so:

* Page title "Keegan Knudsen", description = the intro line.
* `metadataBase` set to the Vercel URL (custom domain later; see Out of Scope).
* A static 1200×630 `app/opengraph-image.png` (name, intro line, accent color).
* Replace the scaffold `app/favicon.ico` with an `app/icon` (for example "KK" in the accent color).

### Analytics

Vercel Web Analytics: install `@vercel/analytics`, render `<Analytics />` in `app/layout.tsx`, and enable it in the Vercel dashboard. It's small enough to include in Phase 1. If it causes any trouble, drop it and add it later.

## Section Content

### Intro

* Name: Keegan Knudsen.
* One line under it. Draft: *"Full-stack engineer. I build software and work directly with the people who use it."*
* Main link goes to **Experience** (`#experience`), not Projects, so visitors reach DealMerge first.
* A small row of social icon links under the intro line: LinkedIn, GitHub, X (brand logos, each with an accessible label).
* No location label, no availability line, no résumé button.

### About

Short first-person paragraph, based on Keegan's own words:

> I graduated from Arizona State in May 2026 with a degree in Computer Science. For a little over a year I worked at DealMerge, a workflow startup for commercial real estate teams. I started as a software engineering intern and moved into a full-time role split between engineering and business development, which meant building features and APIs during the day and then talking with the teams who'd use them. Outside of work, I ski in the winter and golf in the summer.

* Add one specific skiing detail that links the hobby to the projects (for example "I grew up skiing around Lake Tahoe, and chasing powder days is why I'm building a weather tracker").
* Optional: one real photo of Keegan skiing or golfing instead of a headshot.

### Experience

Written directly in the page markup (not a data file). One entry.

**DealMerge**, remote. Link: DealMerge's current live site.

* Software Engineer & Business Development, May 2026 – Oct 2026
* Software Engineer Intern (Full-Stack), Aug 2025 – May 2026
* Bullets (three at most):
  * A pilot customer's task list was loading slowly. Built cursor-based infinite pagination that cut initial data retrieval time by 60%, and it was adopted across the platform.
  * Shipped full-stack features to production in Next.js, React, TypeScript, tRPC, Drizzle, and PostgreSQL.
  * Ran LinkedIn outreach and customer discovery that brought in 3 of the platform's roughly 5 pilots, and supported product demos with the CTO.
* Author's wording limits, **not displayed on the site**: demos were "supported", not "ran"; the CTO scoped the pagination ticket.
* The company has wound down. If its site goes offline, remove the link.

### Projects

Cards stored as typed data (see Content Model). Each card has a name, a one-line description, a short stack line, an optional label, and link buttons. Link buttons render as `<a>` elements (Base UI's `Button` renders a `<button>` by default; use its `render` prop or a styled link).

Order:

1. **This portfolio site.** Next.js, TypeScript, Tailwind, shadcn/ui on Vercel. Links: GitHub repo (public), live site. Status `live` once deployed.
2. **First Chair.** Full-stack skiing blog: React + Vite client on Vercel, Express API on Render, PostgreSQL on Neon. Links: GitHub (`github.com/keeganknudsen/first-chair`) first, live site (`first-chair-bice.vercel.app`) second, because the README is currently stronger than the live site. Status `in-progress`.
3. **FreeFuse: Real-Time Computer Vision (ASU Capstone).** Team capstone with an outside partner. System that detects objects in live video and sends events and overlays to a frontend; trained a YOLOv8 model in Python and built an Azure Custom Vision proof of concept, comparing cloud and local inference against latency needs. No public links. Status `no-links`. Before launch, add one line on Keegan's own part and the outcome.
4. **Ski weather tracker.** Recommends the best place to ski at a given time. Not built. Status `next`.

### Contact

Shown as a horizontal row of the same brand-logo icon links as the intro (no text links).

* LinkedIn: `linkedin.com/in/keegan-knudsen-632b01251`
* GitHub: `github.com/keeganknudsen`
* X: `x.com/KKnudsen775`. Keep only while the account is active and fine for a recruiter to see.
* No phone number, no contact form, no downloadable résumé, no email.

## Content Model

Projects live in one typed data file (for example `content/projects.ts`). Adding a project means adding one entry and pushing. No CMS, database, or per-project routes. Experience is not part of this model.

Each entry: `name`, `description`, `stack`, optional `githubUrl`, optional `liveUrl`, optional `note` (for example "ASU Capstone"), and `status`:

| Status | Label shown | Links shown |
| --- | --- | --- |
| `live` | none | GitHub, then live site (whichever exist) |
| `in-progress` | "In progress" | GitHub, then live site |
| `no-links` | the entry's `note`, if any | none |
| `next` | "What I'm building next" | none, ever |

A project counts as "finished" for the section-order rule when its status is `live`.

## Visual Direction (guide for `/unslop`)

**Feel:** personal and a little playful in the copy, plain in the layout. Closest reference is aahil-khan.xyz for voice and type, without its density (no skills logo grid, GitHub calendar, award badges, or games). benscott.dev is too close to the default template look.

**Type:** Space Grotesk, identified by eye from a screenshot of aahil-khan.xyz; confirm with the browser inspector. It replaces Geist on `--font-sans`. The name uses 600 (decided in Phase 2: hierarchy comes from size, not weight); headings 500; regular for body text.

**Color tokens** (`app/globals.css`, both `:root` and `.dark`):

* **Accent: Lake Tahoe blue**, because Keegan grew up there. There is no official Tahoe color: sample it from a real photo of the lake's deep water (deep cobalt, not the turquoise shallows, which are too light for text). Fallback if no sampled value works: the blue-square trail-marker blue.
* The accent goes in **`--primary`** and **`--ring`** (with a matching `--primary-foreground`). **Not `--accent`**: in shadcn, `--accent` is the neutral hover background, and making it blue would turn every hover blue. Leave `--accent` neutral.
* It must pass WCAG AA (4.5:1) as link text on both the light and dark backgrounds. Light and dark get separate values.
* Light mode is a warm off-white. Re-tune these tokens away from the current cold neutral greys: `--background`, `--foreground`, `--card`, `--card-foreground`, `--popover`, `--popover-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--border`, `--input`.
* Delete the unused `--sidebar-*` and `--chart-*` tokens. Dark `--sidebar-primary` is currently an indigo that could be mistaken for the accent.
* Use the accent flat and sparingly: links, the intro button, small details. No gradients or glows (`CLAUDE.md`).

**Dark mode: night skiing.** A dark slope and the same blue tuned for contrast. Lighting is flat and hard-edged: lighter shapes, no glows, halos, or blur, so it doesn't break the no-glows rule. Dark mode must look complete on its own before the animation exists.

**Avoid:** uppercase letter-spaced labels, cursor glows, gradient text, emoji labels, a stack-icon grid, literal ski clip art (lift icons, golf-ball bullets, snowy stock photos), falling snow.

**Skiing references:** lead with skiing because two projects point there; golf gets a mention in About. At most one section or label on the whole site uses a ski term (for example naming the weather tracker card "Next run" instead of "What I'm building next").

## Intro Background: Skiers Dodging the Cursor (Phase 3)

Behind the intro, a slope with a few small skiers and snowboarders heading downhill. They steer away from the cursor and leave thin tracks that fade.

| | Light mode | Dark mode (night skiing) |
| --- | --- | --- |
| Slope | warm off-white background | dark background |
| Figures | Tahoe blue and dark grey | Tahoe blue (dark value) and light grey |
| Tracks | light grey, fading | slightly lighter than the slope, fading |

Requirements and budget:

* **At most 6 figures.** Simple stick figures, no detailed illustrations.
* **Hand-written `<canvas>` code, no animation library.** Loaded as a client component after first paint (dynamic import), so the page appears without waiting for it.
* **No change to Lighthouse performance scores** with it on vs. off, on mobile.
* **Colors read from CSS variables**, so the animation follows the theme without separate code.
* **Text stays readable:** the name, intro line, and buttons are obstacles the figures steer around.
* **Pointer input:** the canvas has `pointer-events: none` so it never takes clicks. Listen for the pointer on the intro `<section>` instead.
* **Touch screens:** figures ski on their own (no tap-dodging).
* **Reduced motion:** draw one fixed frame (figures mid-turn with tracks) and don't animate.
* **Pause** when the intro is off screen or the tab is hidden.
* **Accessibility:** `aria-hidden`, decorative only.
* **Time limit:** if Phase 3 runs over, ship without it, or use a static topographic contour-line background instead.

## Phases

**Phase 1: plain page.** Placeholder visuals: Space Grotesk, a provisional Tahoe blue in `--primary`/`--ring`, existing neutral backgrounds.

* Replace `app/page.tsx` with the five sections, server-rendered. The theme toggle is the only new client component.
* Add shadcn components with `npx shadcn add` as needed (for example `card`, `badge`).
* Metadata, Open Graph image, icon, analytics.
* Deploy to Vercel.
* **Done when:** nav anchors land below the sticky nav; the toggle and the `d` key both work with no hydration warning; adding one project entry renders a correct card with no other edits; each status shows the right label and links; there is no horizontal scroll at 360px wide; Lighthouse mobile scores 95+ for accessibility, best practices, and SEO; `/` builds as a static page; a pasted link shows the title, description, and preview image.

**Phase 2: visual pass.** Keegan runs `/unslop` in the main session.

* Sample and lock the Tahoe blue (light and dark values).
* Re-tune the warm light and night dark token sets. Delete sidebar and chart tokens.
* **Done when:** the accent passes 4.5:1 on both backgrounds; nothing from the Avoid list appears; dark mode looks complete without the animation.

**Phase 3: skier animation**, in its own PR.

* **Done when:** every requirement in the Intro Background section passes in both themes; reverting the PR restores the Phase 1/2 background with no other changes.

## Goals vs. Non-Goals

**In scope:** the single page with five sections; project data in the repo; light mode and night-skiing dark mode with a visible toggle; metadata, preview image, and icon; Vercel Web Analytics; the skier background in Phase 3.

**Out of scope for now:**

* Custom domain (use the Vercel URL; add a domain later and update `metadataBase`).
* Downloadable résumé or résumé page.
* Per-project write-up pages.
* Blog, CMS, database, contact form.
* Location, availability, or relocation details.
* Falling snow.

## Alternatives Weighed

* **Lead with SWE ("full-stack engineering at scale", as on the résumé).** Rejected by author: forward-deployed is the first choice. The intro line covers both.
* **Project detail pages with write-ups.** Rejected by author: cards link out to GitHub and live sites.
* **DealMerge as a project card.** Not chosen: it was a job with titles, dates, and two kinds of work. It sits in Experience.
* **FreeFuse in Experience.** Rejected by author: it moves to Projects as a card with no links.
* **Archived (Wayback Machine) link for DealMerge.** Rejected by author: link to the current live site and remove the link if it goes down.
* **Experience as typed data.** Rejected by author: written directly in the page.
* **Résumé in the repo's `docs/` folder.** Rejected: it would publish the phone number in git history.
* **Downloadable résumé.** Rejected by author for now.
* **Contact form.** Not chosen: needs a backend or third-party service for no gain over a `mailto:` link.
* **Location and availability in the intro.** Rejected by author.
* **Custom domain now.** Deferred by author.
* **Accent in `--accent` or a new `--brand` token.** Not chosen: `--accent` is the hover background; `--primary` needs no new token.
* **Tap-to-dodge on touch screens.** Not chosen: figures ski on their own, which is simpler and doesn't fight scrolling.
* **Falling snow that reacts to the cursor.** Rejected: a common effect that reads as holiday decoration.
* **Topographic contour-line background.** Kept only as the fallback if Phase 3 runs over.
* **Light mode only.** Rejected by author in favor of night-skiing dark mode.

## Open Items

* Confirm the font is Space Grotesk.
* Optional: sample the Tahoe blue from a real photo to replace the picked Phase 2 values.
* Add Keegan's own role and the outcome to the FreeFuse card.
* Choose the About skiing detail and whether to use a photo.
* Update the résumé to match the site (60%, and the summary line if it moves toward forward-deployed).
