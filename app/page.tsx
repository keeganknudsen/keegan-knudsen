import { ProjectCard } from "@/components/project-card"
import { SiteNav } from "@/components/site-nav"
import { SkiSlopeLoader } from "@/components/ski-slope-loader"
import { SocialLinks } from "@/components/social-links"
import { buttonVariants } from "@/components/ui/button"
import { projects } from "@/content/projects"

// scroll-mt equals the sticky nav height (h-14), so headings land py-16 below it.
const section = "scroll-mt-14 py-16"
const heading = "text-3xl font-medium"
const column = "mx-auto max-w-3xl px-4 sm:px-6"

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline-offset-4 hover:underline">
      {children}
    </a>
  )
}

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="top" className="pb-16">
        {/* Full-bleed so the skiers cover the whole width; content fills the first screen, slightly above center. */}
        <section className="relative isolate overflow-hidden">
          <SkiSlopeLoader />
          <div className={`${column} flex min-h-[calc(100svh-3.5rem)] flex-col justify-center pt-16 pb-24 sm:pb-32`}>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">Keegan Knudsen</h1>
            <p className="mt-6 max-w-xl text-xl text-muted-foreground sm:text-2xl">
              Full-stack engineer. I build software and work directly with the people who use it.
            </p>
            <a href="#experience" className={buttonVariants({ className: "mt-8 h-11 self-start px-5 text-base" })}>
              See my work
            </a>
            <SocialLinks className="mt-6" />
          </div>
        </section>

        <div className={column}>
          <section id="about" className={section}>
            <h2 className={heading}>About</h2>
            <p className="mt-4 text-lg leading-relaxed">
              I graduated from Arizona State University in May 2026 with a degree in Computer Science.
              For a little over a year I worked at DealMerge, a CRM and workflow startup for commercial real
              estate teams, where I started as a software engineering intern and moved into a full-time
              role split between engineering and business development. Outside of software I love to ski in the
              winter and golf in the summer.
            </p>
          </section>

          <section id="experience" className={section}>
            <h2 className={heading}>Experience</h2>
            <div className="mt-4">
              <h3 className="text-xl font-medium">
                <ExternalLink href="https://dealmerge.com">DealMerge</ExternalLink>
                <span className="font-normal text-muted-foreground"> · Remote</span>
              </h3>
              <ul className="mt-2 space-y-1">
                <li className="flex flex-wrap justify-between gap-x-4">
                  <span>Software Engineer &amp; Business Development</span>
                  <span className="font-mono text-muted-foreground tabular-nums">May 2026 – Oct 2026</span>
                </li>
                <li className="flex flex-wrap justify-between gap-x-4">
                  <span>Software Engineer Intern (Full-Stack)</span>
                  <span className="font-mono text-muted-foreground tabular-nums">Aug 2025 – May 2026</span>
                </li>
              </ul>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed">
                <li>
                  A pilot customer&apos;s task list was loading slowly. Built cursor-based infinite
                  pagination that cut initial data retrieval time by 60%, and it was adopted across the
                  platform.
                </li>
                <li>
                  Shipped full-stack features to production in Next.js, React, TypeScript, tRPC,
                  Drizzle, and PostgreSQL.
                </li>
                <li>
                  Ran LinkedIn outreach, customer discovery and supported product demos with the CTO.
                </li>
              </ul>
            </div>
          </section>

          <section id="projects" className={section}>
            <h2 className={heading}>Projects</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </section>

          <section id="contact" className={`${section} text-center`}>
            <h2 className={heading}>Contact</h2>
            <SocialLinks className="mt-4 justify-center" />
          </section>
        </div>
      </main>
    </>
  )
}
