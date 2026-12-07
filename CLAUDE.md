@AGENTS.md

# Portfolio — Keegan Knudsen
Stack: Next.js (App Router), TypeScript, Tailwind, shadcn/ui. Deployed on Vercel.

## Workflow
- New page or section: run /egm:egm-brainstorm and get a reviewed spec before writing code.
- Build to the spec. Keep components small; prefer shadcn primitives over custom ones.
- shadcn/ui uses Base UI primitives (not Radix). Add components via `npx shadcn add`, don't hand-write Radix imports.
- UI polish happens only after a page works: the user runs /unslop in the main session.
  Subagents should not apply design overhauls on their own.

## Design guardrails
- No purple/blue gradients, or glows (glows okay for dark mode night skiing background).
- Consistent spacing scale from Tailwind; one accent color.