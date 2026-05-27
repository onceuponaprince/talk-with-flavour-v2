"use client";

import { HEADER_NAV_LINKS } from "@/config/site-nav";
import MobileNav from "@/components/layout/mobile-nav";
import ScrollTracker from "@/components/layout/scroll-tracker";
import ThemeToggle from "@/components/layout/theme-toggle";

export default function Header() {
  return (
    <header className="fixed left-1/2 top-4 z-50 -translate-x-1/2 min-[860px]:top-6">
      <nav
        aria-label="Primary"
        className="theme-inverted relative flex flex-nowrap items-center gap-1 whitespace-nowrap rounded-full border border-rule bg-surface/85 px-2 py-1.5 shadow-lg backdrop-blur-xl min-[860px]:gap-2 min-[860px]:px-3 min-[860px]:py-2"
      >
        <ThemeToggle />

        <span
          aria-hidden
          className="mx-1 hidden h-4 w-px bg-[color:var(--rule)] min-[860px]:block"
        />

        <a
          href="#hero"
          className="px-3 py-1.5 font-body text-[11px] font-bold uppercase tracking-[0.12em] text-ink transition-colors duration-[180ms] ease-editorial hover:text-accent min-[860px]:px-4 min-[860px]:text-xs"
          aria-label="Talk with Flavour — home"
        >
          talk<span className="text-accent">with</span>flavour
        </a>

        <span
          aria-hidden
          className="mx-1 hidden h-4 w-px bg-[color:var(--rule)] min-[860px]:block"
        />

        <ul className="hidden items-center gap-1 min-[860px]:flex">
          {HEADER_NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-1.5 text-xs uppercase tracking-[0.08em] text-ink-muted transition-colors duration-[180ms] ease-editorial hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <span
          aria-hidden
          className="mx-1 hidden h-4 w-px bg-[color:var(--rule)] min-[860px]:block"
        />

        <a
          href="#book"
          className="ml-1 rounded-full bg-lime px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-forest-deep transition-colors duration-[180ms] ease-editorial hover:bg-lime-soft min-[860px]:text-xs"
        >
          Book
        </a>

        <MobileNav />

        <ScrollTracker />
      </nav>
    </header>
  );
}
