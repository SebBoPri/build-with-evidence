import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PORTFOLIO_EMAIL } from "@/components/site/site-variant";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";

export function PersonalHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-[4.5rem] items-center justify-between border-b border-personal-ink/10 bg-personal-paper/95 px-4 backdrop-blur-md sm:px-6 md:h-[5.125rem] md:px-8">
      <Link
        to="/"
        aria-label="Sebastian Bouvier home"
        className={`flex shrink-0 items-center gap-2.5 text-[0.8125rem] font-bold tracking-[-0.045em] sm:text-base ${focusRing}`}
      >
        <span
          aria-hidden="true"
          className="grid size-6 -rotate-6 place-items-center rounded-[7px] bg-personal-cobalt text-xs font-extrabold text-personal-paper"
        >
          S
        </span>
        <span>Sebastian Bouvier<span className="text-personal-coral">.</span></span>
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1.5">
        <Link
          to="/work"
          className={`rounded-full px-2.5 py-2 text-[0.6875rem] transition-colors hover:bg-personal-soft sm:px-3.5 sm:text-xs ${focusRing}`}
        >
          Work
        </Link>
        <Link
          to="/"
          hash="approach"
          className={`hidden rounded-full px-3.5 py-2 text-xs transition-colors hover:bg-personal-soft sm:block ${focusRing}`}
        >
          Approach
        </Link>
        <Link
          to="/about"
          className={`hidden rounded-full px-3.5 py-2 text-xs transition-colors hover:bg-personal-soft sm:block ${focusRing}`}
        >
          About
        </Link>
        <Link
          to="/"
          hash="contact"
          className={`ml-1 rounded-full bg-personal-cobalt px-3 py-2 text-[0.6875rem] font-medium text-personal-paper transition-opacity hover:opacity-90 sm:px-4 sm:text-xs ${focusRing}`}
        >
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}

export function PersonalFooter() {
  return (
    <footer className="flex flex-wrap justify-between gap-3 border-t border-personal-ink/10 px-5 pb-7 pt-6 text-[0.6875rem] text-personal-muted md:px-8">
      <span>© 2026 Sebastian Bouvier</span>
      <span>Product · Discovery · Curiosity</span>
      <span>Stockholm, Sweden</span>
    </footer>
  );
}

export function PersonalShell({ children }: { children: ReactNode }) {
  return (
    <div className="personal-site min-h-screen bg-personal-canvas text-personal-ink">
      <div className="mx-auto min-h-screen max-w-[94.375rem] overflow-clip bg-personal-paper md:my-7 md:rounded-[18px]">
        <PersonalHeader />
        <main id="top">{children}</main>
        <PersonalFooter />
      </div>
    </div>
  );
}

export function PersonalContact() {
  return (
    <section id="contact" aria-labelledby="personal-contact-title" className="scroll-mt-24 px-3 pb-3 pt-12 md:px-8 md:pb-8 md:pt-16">
      <div className="flex flex-col justify-between gap-7 rounded-2xl bg-personal-cobalt p-6 text-personal-paper md:flex-row md:items-end md:p-8">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-paper/80">
            Have an interesting problem?
          </p>
          <h2 id="personal-contact-title" className="mt-4 max-w-2xl text-[clamp(2.25rem,4.5vw,3.8rem)] font-semibold leading-[0.96] tracking-[-0.055em]">
            I&apos;d love to hear about it.
          </h2>
        </div>
        <div className="max-w-xs">
          <p className="text-sm leading-relaxed text-personal-paper/80">
            Always happy to talk about products, ideas and opportunities to make something better.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={`mailto:${PORTFOLIO_EMAIL}`}
              className={`inline-flex min-h-11 items-center rounded-full bg-personal-paper px-5 py-2.5 text-xs font-medium text-personal-cobalt transition-opacity hover:opacity-90 ${focusRing}`}
            >
              Email me <span aria-hidden="true" className="ml-2">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sebastian-bouvier/"
              target="_blank"
              rel="noreferrer"
              className={`inline-flex min-h-11 items-center rounded-full border border-personal-paper/50 px-5 py-2.5 text-xs font-medium text-personal-paper transition-colors hover:border-personal-paper ${focusRing}`}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
