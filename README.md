# Keegan Knudsen — Portfolio

My personal site: a single page with my experience, projects, and contact links. Behind the hero, skiers and snowboarders carve down a canvas slope and steer around the text and your cursor.

**Live:** https://keegan-knudsen.vercel.app

## Stack

- [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com) primitives
- `next-themes` for light/dark mode, `lucide-react` for icons
- Deployed on [Vercel](https://vercel.com) with Vercel Analytics

## Getting started

Requires Node.js 22.12 or newer (Vitest needs it). Run `npx playwright install chromium` once for the e2e tests.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Script              | What it does                                              |
| ------------------- | --------------------------------------------------------- |
| `npm run dev`       | Start the dev server                                      |
| `npm run build`     | Production build                                          |
| `npm run start`     | Serve the production build                                |
| `npm run lint`      | ESLint (no warnings) and knip (unused code)               |
| `npm run typecheck` | Type-check with `tsc --noEmit`                            |
| `npm run test`      | Unit tests (Vitest)                                       |
| `npm run test:e2e`  | E2E tests (Playwright) against a production build         |
| `npm run verify`    | All of the above, in order, stopping at the first failure |
| `npm run format`    | Format with Prettier                                      |

## Project layout

```
app/
  layout.tsx             Root layout, metadata, theme provider
  page.tsx               The whole site: hero, experience, projects, contact
  icon.tsx               Generated favicon
  opengraph-image.tsx    Generated social preview image
components/
  ski-slope.tsx          Canvas animation behind the hero
  ski-slope-loader.tsx   Loads the animation client-side after first paint
  project-card.tsx       Project card; status rules live here
  site-nav.tsx, social-links.tsx, theme-toggle.tsx, theme-provider.tsx
  ui/                    shadcn/ui components
content/
  projects.ts            Project data
lib/
  brand.ts               Accent hex for the generated images
e2e/                     Playwright smoke tests
docs/
  site-spec.md           The reviewed spec the site is built from
```

## Adding a project

Add an entry to the `projects` array in [`content/projects.ts`](content/projects.ts). Each project has a `status` (`live`, `in-progress`, `no-links`, or `next`) that controls how its card and links render; see [`components/project-card.tsx`](components/project-card.tsx).

## Adding UI components

Use the shadcn CLI rather than writing components by hand:

```bash
npx shadcn@latest add <component>
```

## The ski slope background

[`components/ski-slope.tsx`](components/ski-slope.tsx) draws the animated figures on a `<canvas>`. A few details:

- Figures route around the hero text, and pass behind it as faint "ghosts" (40% opacity) when there is no room beside it. Spawn points come from `lib/ski-spawn.ts`.
- They swerve away from the cursor.
- Narrow screens get fewer figures.
- With `prefers-reduced-motion`, it renders a single still frame instead of animating.
- It loads with `ssr: false` in its own chunk, so it never blocks the first paint.

## Deployment

Pushes to `main` deploy to production on Vercel. The site URL used for metadata and Open Graph images comes from Vercel's `VERCEL_PROJECT_PRODUCTION_URL`.
