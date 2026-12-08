import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "#about", text: "About" },
  { href: "#experience", text: "Experience" },
  { href: "#projects", text: "Projects" },
  { href: "#contact", text: "Contact" },
]

export function SiteNav() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background">
      <nav className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="font-semibold">
          KK
        </a>
        <div className="flex items-center gap-1 text-sm sm:gap-4">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="px-1 py-2 text-muted-foreground transition-colors hover:text-foreground">
              {link.text}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
