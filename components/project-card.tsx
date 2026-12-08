import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Project, ProjectStatus } from "@/content/projects"

// Matches the status table in docs/site-spec.md.
const statusRules: Record<ProjectStatus, { label?: string; showLinks: boolean }> = {
  live: { showLinks: true },
  "in-progress": { label: "In progress", showLinks: true },
  "no-links": { showLinks: false },
  next: { label: "What I'm building next", showLinks: false },
}

export function ProjectCard({ project }: { project: Project }) {
  const rule = statusRules[project.status]
  const label = project.status === "no-links" ? project.note : rule.label
  const links = rule.showLinks
    ? [
        project.githubUrl && { href: project.githubUrl, text: "GitHub" },
        project.liveUrl && { href: project.liveUrl, text: "Live site" },
      ].filter((link): link is { href: string; text: string } => Boolean(link))
    : []

  return (
    <Card>
      <CardHeader>
        <CardTitle>{project.name}</CardTitle>
        {label && <Badge variant="secondary">{label}</Badge>}
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">{project.stack}</CardContent>
      {links.length > 0 && (
        <CardFooter className="gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {link.text}
            </a>
          ))}
        </CardFooter>
      )}
    </Card>
  )
}
