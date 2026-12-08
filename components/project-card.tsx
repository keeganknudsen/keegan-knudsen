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
  next: { label: "Next run", showLinks: false },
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
    <Card className="gap-4 [--card-spacing:--spacing(6)]">
      <CardHeader className="gap-2">
        {label && (
          <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            {/* Signature: blue-square trail marker, only on project status. */}
            {project.status !== "no-links" && <span aria-hidden="true" className="size-2 bg-primary" />}
            {label}
          </p>
        )}
        <CardTitle>{project.name}</CardTitle>
        <CardDescription className="leading-relaxed">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">{project.stack}</CardContent>
      {links.length > 0 && (
        <CardFooter className="mt-auto gap-2 border-t-0 bg-transparent">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "outline" })}
            >
              {link.text}
            </a>
          ))}
        </CardFooter>
      )}
    </Card>
  )
}
