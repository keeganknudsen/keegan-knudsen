@AGENTS.md

# Portfolio — Keegan Knudsen
A one-page site for hiring managers and recruiters; `docs/site-spec.md` covers who it's for, the copy, and the visual direction. Deployed on Vercel from `main`.

## Proving your work
- Run `npm run verify` (typecheck, lint, unit tests, e2e against a production build) and see it pass before you say a change is done.
- If a mistake keeps happening, add a lint rule, type, or test for it instead of a line here.
- A lint `eslint-disable` needs a `-- reason`; the reason is for the reviewer, so make it specific.

## Workflow
- New page or section: run /egm:egm-brainstorm and get a reviewed spec before writing code.
- Add UI components with `npx shadcn add <name>`, not by hand.
- UI polish happens only after a page works: the user runs /unslop in the main session. Subagents should not apply design overhauls on their own.
- Comments say why, not what.
