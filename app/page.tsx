import { ProjectCard } from "@/components/project-card"
import { SiteNav } from "@/components/site-nav"
import { SocialLinks } from "@/components/social-links"
import { buttonVariants } from "@/components/ui/button"
import { projects } from "@/content/projects"

// scroll-mt keeps anchored headings clear of the sticky nav (h-14).
const section = "scroll-mt-20 py-12"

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
      <main id="top" className="mx-auto max-w-3xl px-4">
        <section className="py-20">
          <h1 className="text-5xl font-bold sm:text-7xl">Keegan Knudsen</h1>
          <p className="mt-6 max-w-xl text-xl sm:text-2xl">
            Full-stack engineer. I build software and work directly with the people who use it.
          </p>
          <a href="#experience" className={buttonVariants({ size: "lg", className: "mt-8" })}>
            See my work
          </a>
          <SocialLinks className="mt-6 -ml-2.5" />
        </section>

        <section id="about" className={section}>
          <h2 className="text-2xl font-bold">About</h2>
          <p className="mt-4 leading-relaxed">
            I graduated from Arizona State University in May 2026 with a degree in Computer Science.
            For a little over a year I worked at DealMerge, a CRM and workflow startup for commercial real
            estate teams, where I started as a software engineering intern and moved into a full-time
            role split between engineering and business development. Outside of software I love to ski in the
            winter and golf in the summer.
          </p>
        </section>

        <section id="experience" className={section}>
          <h2 className="text-2xl font-bold">Experience</h2>
          <div className="mt-4">
            <h3 className="text-lg font-bold">
              <ExternalLink href="https://dealmerge.com">DealMerge</ExternalLink>
              <span className="font-normal text-muted-foreground"> · Remote</span>
            </h3>
            <ul className="mt-1 text-sm text-muted-foreground">
              <li>Software Engineer &amp; Business Development, May 2026 – Oct 2026</li>
              <li>Software Engineer Intern (Full-Stack), Aug 2025 – May 2026</li>
            </ul>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed">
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
          <h2 className="text-2xl font-bold">Projects</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section id="contact" className={`${section} text-center`}>
          <h2 className="text-2xl font-bold">Contact</h2>
          <SocialLinks className="mt-4 justify-center" />
        </section>
      </main>
    </>
  )
}
