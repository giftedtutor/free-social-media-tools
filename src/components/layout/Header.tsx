import Link from "next/link";
import { Logo } from "./Logo";
import { tools } from "@/lib/tools-data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function MenuIcon() {
  return (
    <svg
      className="h-6 w-6"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 md:glass">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <details className="nav-details relative">
            <summary className="flex cursor-pointer list-none items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary hover:text-foreground [&::-webkit-details-marker]:hidden">
              Tools
              <ChevronDownIcon />
            </summary>
            <div className="absolute right-0 top-full mt-1 w-72 rounded-xl border border-border bg-card p-2 shadow-xl">
              {tools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/tools/${tool.slug}`}
                  className="block rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-secondary"
                >
                  <span className="font-medium text-foreground">{tool.name}</span>
                  <span className="mt-0.5 block line-clamp-1 text-xs text-muted-foreground">
                    {tool.description}
                  </span>
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <details className="nav-details relative md:hidden">
          <summary
            className="cursor-pointer list-none rounded-lg p-2 text-foreground [&::-webkit-details-marker]:hidden"
            aria-label="Open menu"
          >
            <MenuIcon />
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute left-0 right-0 top-full border-t border-border bg-card"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-border pt-2">
                <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tools
                </p>
                {tools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/tools/${tool.slug}`}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
