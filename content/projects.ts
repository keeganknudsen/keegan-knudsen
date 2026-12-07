export type ProjectStatus = "live" | "in-progress" | "no-links" | "next"

export type Project = {
  name: string
  description: string
  stack: string
  githubUrl?: string
  liveUrl?: string
  note?: string
  status: ProjectStatus
}

// To add a project, add an entry here. Status rules live in components/project-card.tsx.
export const projects: Project[] = [
  {
    name: "This portfolio",
    description: "The site you're on: a single page built from a reviewed spec.",
    stack: "Next.js, TypeScript, Tailwind, shadcn/ui, Vercel",
    githubUrl: "https://github.com/keeganknudsen/keegan-knudsen",
    // shortcut: no liveUrl until the Vercel URL exists; add it after the first deploy
    status: "live",
  },
  {
    name: "First Chair",
    description: "A full-stack skiing blog, built in phases to learn each layer of the stack.",
    stack: "React, Vite, Express, PostgreSQL (Vercel, Render, Neon)",
    githubUrl: "https://github.com/keeganknudsen/first-chair",
    liveUrl: "https://first-chair-bice.vercel.app",
    status: "in-progress",
  },
  {
    name: "FreeFuse: Real-Time Computer Vision",
    description:
      "Detects objects in live video and sends events and overlays to a frontend. Trained a YOLOv8 model and built an Azure Custom Vision proof of concept, comparing cloud and local inference against latency needs.",
    stack: "Python, YOLOv8, Azure Custom Vision",
    note: "ASU Capstone",
    status: "no-links",
  },
  {
    name: "Ski weather tracker",
    description: "Recommends the best place to ski at a given time based on weather and a user profile.",
    stack: "Not started",
    status: "next",
  },
]
