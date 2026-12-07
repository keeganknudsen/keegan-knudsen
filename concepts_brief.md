# Concepts Brief: Portfolio Site

* **Target:** `docs/site-spec.md` (Draft, 2026-12-07)
* **Mode:** BRAINSTORM
* **Reviewers:** 7 of 7 completed

| Reviewer | Status |
| --- | --- |
| `egm-design` | completed |
| `egm-codebase-details` | completed |
| `egm-zoom-out` | completed |
| `egm-comprehension` | completed |
| `egm-implementation-readiness` | completed |
| `egm-structural` | completed |
| `egm-inventive-catalyst` | completed |

**Severity breakdown (after merging duplicates):** 0 Blockers, 15 Major, 12 Nits.

The reviewers took these author decisions as fixed and did not argue them again: link-out cards with no detail pages; no résumé, contact form, location or availability; DealMerge's site stays linked while it is live; the weather tracker appears as a "what I'm building next" card; the skier animation and night-skiing dark mode stay.

---

## Overview

The spec is strong and mostly lean. The positioning is clear, the author's decisions come with reasons, and the risky part (the animation) is already scheduled last. No reviewer found a false claim about the codebase or anything that blocks starting.

The problems fall into four groups:

1. **The page points away from its own best evidence.** The Intro's only link goes to Projects, which has one "In progress" project and one unbuilt idea. DealMerge, which the spec calls the strongest evidence, gets skipped. Contact, one of the "three things in under a minute", sits at the very bottom.
2. **The visual direction is harder to build than it reads.** "One Tahoe accent on warm off-white" means rewriting both colour-token blocks in `globals.css`, not changing one variable. Shadcn's `--accent` token is also the wrong slot for the brand colour. "Slope lights" in dark mode conflicts with the no-glows rule in CLAUDE.md.
3. **The data model and status rules are only half written.** Experience has no shape. The project statuses don't say what each one shows. "Finished project" is never defined, even though the section-order rule depends on it.
4. **Missing basics.** There is no page title, description, link-preview image or favicon (`app/layout.tsx` exports no `metadata`). There are no phases with exit checks, and no measurable performance budget for the animation.

## Analysis

### Major findings

**M1. The Intro sends visitors past the strongest evidence.** *(zoom-out, comprehension, inventive-catalyst)*
Sections: Intro, Page Structure, Positioning.
The single Intro link targets Projects. The claim "work directly with the people who use it" has no proof nearby.
**Change:** point the Intro link at `#experience`, or label it "See my work" and send it there. Optionally make the phrase "work directly with the people who use it" a plain text link to the DealMerge entry, so the claim sits one click from its proof.

**M2. Contact is only at the bottom.** *(zoom-out)*
Sections: Contact, Overview.
**Change:** add a small row of text links (Email, LinkedIn, GitHub) under the Intro line or in the nav. Keep the Contact section as the footer. No new components are needed.

**M3. DealMerge bullets don't connect customer contact to shipped code, and the 60% claim is vague.** *(comprehension, inventive-catalyst)*
Section: Experience > DealMerge.
**Change:**
* Lead the pagination bullet with the customer, for example: "A pilot customer's task list was too slow; built cursor-based pagination (on a ticket scoped with the CTO) that cut initial load time by 60%, later adopted platform-wide."
* State what the 60% measures (load time, rows fetched, or query time), and use the same wording on the résumé.
* Restore "3 of the platform's roughly 5 pilots" in the BD bullet, since the ratio is the stronger claim.
* Put final bullet text in the spec. Mark the wording limits as "Do not claim (not displayed)" so nobody renders them.

**M4. The brand colour has no token, and `--accent` is the wrong one.** *(design, codebase-details, implementation-readiness; also confirmed by the synthesizer in `app/globals.css`)*
Section: Visual Direction > Color.
In shadcn, `--accent` (`globals.css:63`) is the pale grey hover surface used by ghost and outline buttons. Putting Tahoe blue there turns every hover blue. `--primary` (`globals.css:57`) is near-black today and drives the default Button and the `link` variant (`button.tsx:19`).
**Change:** state the mapping. Recommended: Tahoe blue goes into `--primary` and `--ring` in both `:root` and `.dark`, and `--accent` stays neutral. The page has only one filled button (the Intro link), so this keeps the accent sparing at no extra cost. If more default buttons appear later, move to a separate `--brand` token. Write a provisional hex for light and dark now (Phase 2 confirms it by sampling), and check each at 4.5:1 against the real backgrounds.

**M5. "Warm off-white" and "night slope" mean rewriting the whole token set.** *(codebase-details, implementation-readiness)*
Section: Visual Direction > Color.
`components.json` uses `baseColor: neutral`, and every token in `globals.css` has zero chroma. A cream background with the existing cold grey borders and muted text will look off.
**Change:** list the tokens Phase 2 re-tunes in both schemes: `--background`, `--foreground`, `--card`, `--popover`, `--secondary`, `--muted`, `--muted-foreground`, `--border`, `--input`. Give the off-white and night-slope background values. Delete the unused `--sidebar-*` and `--chart-*` tokens. The dark `--sidebar-primary` is an indigo that someone could mistake for "the blue".

**M6. "Lit as if under slope lights" conflicts with "no glows".** *(design, zoom-out, inventive-catalyst, structural)*
Sections: Visual Direction > Dark mode, Intro Background > Art style.
Slope lighting read literally means radial glows. The art style also says "dark grey" figures, which won't show on a dark slope.
**Change:** define night mode as flat shapes only: hard-edged lighter ellipses under the lamps, or just lighter figures, with no blur. Put a two-row light/dark palette table (slope, figures, tracks) in the Intro Background section.

**M7. The canvas animation won't follow the theme by itself.** *(design, inventive-catalyst, codebase-details)*
Section: Intro Background.
A canvas doesn't react when the `.dark` class changes.
**Change:** the animation reads its colours from the same CSS variables the theme uses, and reads them again when `resolvedTheme` changes. No hard-coded hex values. Draw fading tracks as stored points whose transparency drops with age on a transparent canvas, not by painting a see-through background over each frame. That trick bakes in one background colour and leaves smears after a theme switch.

**M8. The pointer listener vs. "never captures clicks", and the open touch decision.** *(design, zoom-out, comprehension, implementation-readiness)*
Section: Intro Background > Touch screens, Accessibility.
A canvas with `pointer-events: none` never receives pointer events, and "ski on their own or dodge a tap" leaves the choice to whoever builds it.
**Change:** attach one passive `pointermove` listener to the intro `<section>` and pass the position into the simulation. On touch, figures ski on their own (recommended by 3 of 4 reviewers: simplest, and no conflict with scrolling). Tap-dodging can be added later from the same listener.

**M9. Text readability has no mechanism.** *(inventive-catalyst, design)*
Section: Intro Background > Restraint.
**Change:** treat the bounding boxes of the name and intro line as permanent obstacles in the same dodge logic. Figures and tracks then stay off the text by behaviour, and can be drawn visibly instead of faded to near nothing. Re-measure the boxes with a ResizeObserver.

**M10. The animation has no measurable budget, and its scope can grow.** *(implementation-readiness, zoom-out, comprehension, design)*
Section: Intro Background > Performance.
**Change:** replace "must not slow down phones" with checks:
* At most 6 figures (fewer on mobile).
* Hand-written canvas 2D, no animation library, about 15 KB gzipped at most.
* Loaded on the client after first paint.
* LCP (the name heading) and CLS unchanged with the animation on vs. off.
* Pause with IntersectionObserver and `visibilitychange`.
* Device pixel ratio capped at 2.
* Under reduced motion, draw one fixed-seed frame and never start the loop.

Add a stopping point: if it isn't working within a set time, ship the plain background, or fall back to the contour-line option already listed in Alternatives.

**M11. No metadata, link-preview image or favicon.** *(zoom-out, implementation-readiness, design, codebase-details)*
Missing section. `app/layout.tsx` has no `metadata` export, and `app/favicon.ico` is the scaffold default.
**Change:** add a short Metadata item:
* `export const metadata` with title "Keegan Knudsen", the intro line as description, and `metadataBase`.
* A static 1200x630 `app/opengraph-image.png`.
* A replacement `app/icon`.

Decide the domain (custom or `*.vercel.app`), since `metadataBase` and the résumé need it. Check the file conventions in `node_modules/next/dist/docs/` first, per AGENTS.md.

**M12. There is no experience shape, and the status rules are scattered.** *(comprehension, implementation-readiness, structural, design)*
Sections: Content Model, Experience, Projects.
**Change:** put a status table in Content Model:

| Status | Label | Links |
| --- | --- | --- |
| `live` | none | GitHub, then live site |
| `in-progress` | "In progress" | GitHub, then live site |
| `next` | "What I'm building next" | never shown |

Then do one of these for Experience (see Key Decisions):
* Write it as markup in the page.
* Give it a type, for example `{ company, url?, location?, roles: { title, start, end }[], points: string[] }`, that allows FreeFuse's "senior year" and missing link.

Name the file (for example `lib/content.ts`) and put the contact links there too, so removing X is a one-line edit.

**M13. "Finished project" is undefined.** *(comprehension, zoom-out)*
Sections: Page Structure, Projects.
The rationale says one project is finished, but First Chair is labelled "In progress", so by the spec's own labels nothing is finished. The swap rule ("three or more finished projects") can't be tested.
**Change:** define "finished = status `live`", or delete the swap rule and decide when it comes up.

**M14. There are no phases or "done" checks.** *(structural, implementation-readiness)*
Sections: Intro Background > Build order (the only place build order appears), Goals.
**Change:** add a Phases section after Goals with an exit check for each phase (see Key Decisions & Staging). Mark Visual Direction as Phase 2 and Intro Background as Phase 3. Change the dark-mode line to "dark scheme complete without the animation, re-checked in Phase 3".

**M15. Link buttons must render as links.** *(design, codebase-details)*
Sections: Projects, Intro, Contact.
`components/ui/button.tsx` wraps Base UI's `Button`, which renders a native `<button>` by default. Wrapping it around an `<a>` produces invalid HTML and breaks middle-click.
**Change:** state one pattern. Either use `buttonVariants({ variant: "outline" })` on a plain `<a>`, or use `<Button render={<a href=... />} nativeButton={false}>`. No Radix `asChild`, per CLAUDE.md. Section anchors are plain `<a href="#...">`, not `next/link`.

### Nits

* **N1. Font wiring.** *(codebase-details, design, implementation-readiness)* Replace Geist with `Space_Grotesk` from `next/font/google` on the same `--font-sans` variable in `app/layout.tsx`. Space Grotesk goes up to 700 only, so change "heavy weight" to "bold (700)". Drop Geist_Mono unless something uses it. Swapping fonts later is a one-line change, so confirming the font shouldn't block Phase 1.
* **N2. The toggle can cause a hydration mismatch.** *(design, codebase-details, implementation-readiness)* Use `Button variant="ghost" size="icon"`, `aria-label="Toggle dark mode"`, and render both lucide Sun and Moon icons switched with `dark:` classes, so the icon never reads `resolvedTheme` during render. No shadcn Toggle needed.
* **N3. A toggle click stops following the OS theme.** *(codebase-details)* `setTheme("light"|"dark")` saves an explicit choice. Accept this in the spec, or ask for a light/dark/system control.
* **N4. The ski-term naming rule can be read three ways.** *(comprehension)* Rewrite as: "The next card keeps the visible label 'What I'm building next' with an optional ski-term title such as 'Next run'. Headings and nav labels stay plain. Ski wording appears in at most two places."
* **N5. Nav contents and mobile behaviour.** *(comprehension, implementation-readiness, structural, zoom-out)* Specify a sticky nav: name, Experience, Projects, Contact, and the toggle; links wrap inline with no hamburger. Add `scroll-mt-*` on sections. Smooth scrolling only under `motion-safe`. One `h1` (the name) and an `h2` per section. Add a skip link.
* **N6. FreeFuse doesn't say what Keegan did.** *(comprehension)* Add his role and team size, and end with the outcome, for example which inference option was chosen and why.
* **N7. First Chair's card should surface the README.** *(zoom-out, inventive-catalyst)* Make the description point at it, for example "Skiing blog; the README walks through the bugs I hit and how I fixed them", or deep-link the GitHub button to that README heading.
* **N8. Pick one date format.** *(comprehension, implementation-readiness)* "05/2026" (Experience) and "May 2026" (About) differ. Use "May 2026 – Oct 2026" everywhere.
* **N9. Decisions are repeated 3–4 times.** *(structural)* No résumé, no location, falling snow and the section list each appear in several places. Keep each once in Non-Goals, with its reason in Alternatives. Move Goals near the top.
* **N10. Open Items and revisit triggers.** *(structural)* Give each Open Item "blocks: Phase N" and "default if unresolved". Move "make the résumé match" to an off-site note. Collect the future-trigger rules (the DealMerge link, X, the "In progress" label, the tracker shipping, the section swap) into one Revisit Triggers list.
* **N11. Analytics.** *(implementation-readiness, codebase-details)* Either add `@vercel/analytics` or list "no analytics" as a non-goal.
* **N12. Scaffold leftovers.** *(design, codebase-details)* `app/page.tsx` is the "Project ready!" placeholder with a "Press d" hint. Say whether the final page keeps a small `d` hint. Confirm `/` builds as static. Judge theme flashes on `next build && next start`, not `next dev`.

## Goals vs. Non-Goals

**Goals (unchanged from the spec, plus what review added):**
* One static page: Intro, About, Experience, Projects, Contact.
* A visitor learns what Keegan does, what he built, and how to reach him in under a minute. The added contact row (M2) and the Intro link to Experience (M1) are how the page meets this.
* Projects as typed data, extended by adding one entry.
* Light mode and a night-skiing dark mode with a visible toggle, using flat colour only.
* Skier intro background as a separate final phase, with a measurable budget and a fallback.
* *Added:* page title, description, link-preview image and favicon.

**Non-goals (unchanged):** résumé download or page, per-project pages, blog, CMS, database, contact form, location, availability, falling snow.
**Proposed additions to non-goals:**
* Tap-dodging on touch, for now.
* Radial lighting or glow in night mode.
* A light/dark/system three-way toggle (unless the author wants it).
* Analytics (unless chosen in N11).

## Alternatives Weighed

| Question | Options raised | Recommendation |
| --- | --- | --- |
| Where Tahoe blue lives | `--accent` / `--primary` + `--ring` / new `--brand` token | `--primary` + `--ring`. `--accent` breaks hovers. `--brand` only if more filled buttons appear. |
| Touch behaviour | Ski on their own / dodge a tap / both | Ski on their own now. Tap later from the same listener. |
| Night lighting | Radial glow / flat light pools / colour swap only | Flat hard-edged pools or a plain colour swap. A glow breaks CLAUDE.md. |
| Keeping text readable | Fade figures until they barely show / check contrast on the worst frame / text boxes as obstacles | Text boxes as obstacles. It reuses the dodge code and guarantees readability. |
| Reduced-motion and first-paint art | Separate still mode / one server-rendered SVG used as first paint, fallback and no-JS view | Either works. The shared SVG is neat but adds a matching burden. A fixed-seed single canvas frame is the cheaper default. |
| Experience storage | Typed data / markup in the page | Markup (zoom-out): one entry, careful wording, rarely changes. Typed data is fine if the author prefers consistency; then define the shape (M12). |
| Project type | Optional URL fields / union type where `next` has no URLs / ordered `links[]` | Optional URLs, with the card ignoring links when status is `next`. A union type is stricter but more code than this needs. |
| FreeFuse placement | Experience / Projects card with no links | **Author's call.** Moving it gives Projects two built things and leaves DealMerge alone in Experience (zoom-out, inventive-catalyst). |
| DealMerge link durability | Live link, removed by hand / Wayback snapshot / "(wound down 2026)" note | **Author's call.** A Wayback link never dies, but check that it renders first. |
| Projects looks thin | Leave it / add this site as a `live` card | Adding this site's repo as a card turns the animation and theming into inspectable work. It needs the repo public and tidy, so it's the **author's call**. |

## Key Decisions & Staging for Next Steps

### Decisions for the author before building
1. Intro link target: `#experience` (recommended) or `#projects`.
2. Contact row under the Intro: yes or no.
3. FreeFuse: stay in Experience or move to Projects.
4. DealMerge link: live site, Wayback snapshot, or a "wound down" note.
5. Experience as markup or typed data.
6. Domain: custom or `*.vercel.app`.
7. Analytics: none or Vercel Web Analytics.
8. Add this site as a project card: yes or no.
9. Confirm the 60% wording and "3 of roughly 5 pilots".

### Spec edits (no new decisions needed)
* Add a Phases section with exit checks (below), a status table, the accent token mapping and token list, flat-only night lighting, one touch behaviour, an animation budget, and a Metadata item.
* Define "finished = `live`" or drop the swap rule. Rewrite the ski-term rule. Mark the wording guardrails as not displayed. Merge repeated decisions.

### Staging

**Phase 1: plain page (can start now).** Use placeholder values: Space Grotesk, a provisional Tahoe hex in `--primary`/`--ring`, and shadcn neutral backgrounds.
* Replace `app/page.tsx` with five server-rendered sections. `ThemeToggle` is the only client component.
* `npx shadcn add card badge`. Link buttons are `<a>`.
* Add metadata, an OG image and a favicon.
* *Done when:* nav anchors land below the sticky nav; the toggle and `d` key both work with no hydration warning; adding one project entry renders a card with no other edits; each status shows the right label and links; there is no horizontal scroll at 360px; Lighthouse mobile scores 95+ for accessibility, best practices and SEO; `/` builds static; the site is deployed to a Vercel preview.

**Phase 2: visual pass (the user runs `/unslop` in the main session).**
* Sample and lock the Tahoe light and dark values.
* Re-tune the warm and night token sets (M5). Delete the sidebar and chart tokens.
* *Done when:* the accent passes 4.5:1 on both backgrounds; none of the spec's "Avoid" items appear; dark mode is complete without the animation.

**Phase 3: skier animation (its own PR).**
* A canvas client component loaded after first paint, with colours read from CSS variables, text boxes as obstacles, one section-level pointer listener, auto-skiing on touch, and a single fixed-seed frame under reduced motion.
* *Done when:* the M10 budget passes in both themes; the canvas is `aria-hidden` with `pointer-events: none`; it pauses off screen and in hidden tabs; reverting the PR restores the Phase 1 background.

**If Phase 3 runs over:** ship without it, or use the contour-line background.
