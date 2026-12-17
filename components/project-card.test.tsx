import { cleanup, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"

import { ProjectCard } from "@/components/project-card"
import type { Project, ProjectStatus } from "@/content/projects"

afterEach(cleanup)

const base: Project = {
  name: "Demo",
  description: "A demo project",
  stack: "TypeScript",
  githubUrl: "https://github.com/example/demo",
  liveUrl: "https://demo.example.com",
  note: "Capstone",
  status: "live",
}

// The status table from docs/site-spec.md: which label shows, and whether links show.
const table: [ProjectStatus, string | null, string[]][] = [
  ["live", null, ["GitHub", "Live site"]],
  ["in-progress", "In progress", ["GitHub", "Live site"]],
  ["no-links", "Capstone", []],
  ["next", "Next run", []],
]

test.each(table)(
  "status %s shows label %s and links %j",
  (status, label, links) => {
    render(<ProjectCard project={{ ...base, status }} />)
    for (const text of ["In progress", "Capstone", "Next run"])
      expect(screen.queryByText(text) !== null).toBe(text === label)
    expect(screen.queryAllByRole("link").map((a) => a.textContent)).toEqual(
      links
    )
  }
)

test("links open in a new tab without leaking the opener", () => {
  render(<ProjectCard project={base} />)
  for (const a of screen.getAllByRole("link")) {
    expect(a.getAttribute("target")).toBe("_blank")
    expect(a.getAttribute("rel")).toContain("noopener")
  }
})
