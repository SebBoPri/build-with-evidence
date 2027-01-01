import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PORTFOLIO_EMAIL } from "@/components/site/site-variant";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";

export function PersonalHeader() {
  return (
    <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b border-personal-ink/10 bg-personal-paper/95 px-4 backdrop-blur-md sm:h-[4.25rem] sm:px-6 md:px-8 lg:h-[4.5rem]">
      <Link
        to="/"
        aria-label="Sebastian Bouvier home"
        className={`flex shrink-0 items-center gap-2.5 text-[0.9375rem] font-semibold tracking-[-0.025em] sm:text-[1.0625rem] ${focusRing}`}
      >
        <span>Sebastian Bouvier<span className="text-personal-coral">.</span></span>
      </Link>

      <nav aria-label="Primary" className="flex items-center gap-0.5 sm:gap-1.5">
        <Link
          to="/work"
          className={`rounded-full px-3 py-2 text-[0.8125rem] transition-colors hover:bg-personal-soft sm:px-4 sm:text-sm ${focusRing}`}
        >
          Work
        </Link>
        <Link
          to="/about"
          className={`hidden rounded-full px-4 py-2 text-sm transition-colors hover:bg-personal-soft sm:block ${focusRing}`}
        >
          About
        </Link>
        <Link
          to="/"
          hash="contact"
          className={`ml-1.5 rounded-full bg-personal-cobalt px-4 py-2.5 text-[0.8125rem] font-medium text-personal-paper transition-opacity hover:opacity-90 sm:px-5 sm:text-sm ${focusRing}`}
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
      <span>© 2027 Sebastian Bouvier</span>
      <span>Product · Discovery · Curiosity</span>
      <span>Stockholm, Sweden</span>
    </footer>
  );
}

export function PersonalShell({ children }: { children: ReactNode }) {
  return (
    <div className="personal-site min-h-screen bg-personal-canvas text-personal-ink">
      <div className="mx-auto min-h-screen max-w-[74rem] overflow-clip bg-personal-paper md:my-7 md:rounded-[18px]">
        <PersonalHeader />
        <main id="top">{children}</main>
        <PersonalFooter />
      </div>
    </div>
  );
}

/**
 * Opens a home page section: a full-width rule, a small section number, the section name and a short note.
 * Pass titleId when the name is the section's heading; without it the name is a label above the real heading.
 */
export function ChapterHeader({
  number,
  title,
  note,
  titleId,
}: {
  number: string;
  title: string;
  note: string;
  titleId?: string;
}) {
  const Title = titleId ? "h2" : "p";
  return (
    <div
      data-testid="chapter-header"
      className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-6 border-t border-personal-ink pb-6 pt-4 md:pb-7"
    >
      <Title id={titleId} className="flex min-w-0 items-baseline gap-3.5 text-2xl font-normal tracking-[-0.025em] md:text-3xl">
        <span aria-hidden="true" className="text-[0.6875rem] font-medium tracking-[0.14em] text-personal-coral tabular-nums">
          {number}
        </span>
        {title}
      </Title>
      <p className="text-[0.6875rem] font-medium uppercase tracking-[0.14em] text-personal-muted">{note}</p>
    </div>
  );
}

type CopyState = "idle" | "copied" | "failed";

/** Copies the public email address. When the browser refuses, it shows the address so it can be selected by hand. */
function CopyEmailButton() {
  const [state, setState] = useState<CopyState>("idle");

  useEffect(() => {
    if (state !== "copied") return;
    const timer = window.setTimeout(() => setState("idle"), 2000);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (state === "failed") {
    return (
      <p role="status" className="basis-full select-all break-all text-xs font-medium text-personal-paper">
        {PORTFOLIO_EMAIL}
      </p>
    );
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="identity-action inline-flex min-h-11 items-center rounded-full border border-personal-paper/50 px-5 py-2.5 text-xs font-medium text-personal-paper hover:border-personal-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-paper"
    >
      <span aria-live="polite">{state === "copied" ? "Copied" : "Copy email"}</span>
    </button>
  );
}

export function PersonalContact({ chapter }: { chapter?: { number: string; note: string } }) {
  return (
    <section
      id="contact"
      aria-labelledby="personal-contact-title"
      className={`scroll-mt-24 px-3 pb-3 md:px-8 md:pb-8 ${chapter ? "mt-20 md:mt-28" : "pt-12 md:pt-16"}`}
    >
      {chapter ? <ChapterHeader number={chapter.number} title="Contact" note={chapter.note} /> : null}
      <div className="flex flex-col justify-between gap-7 rounded-2xl bg-personal-cobalt p-6 text-personal-paper md:flex-row md:items-end md:p-8">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-paper/80">
            Have an interesting problem?
          </p>
          <h2 id="personal-contact-title" className="mt-4 max-w-2xl text-[clamp(2.25rem,4.5vw,3.8rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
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
              className="identity-action inline-flex min-h-11 items-center rounded-full bg-personal-paper px-5 py-2.5 text-xs font-medium text-personal-cobalt focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-paper"
            >
              Email me <span aria-hidden="true" className="ml-2">↗</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sebastian-bouvier/"
              target="_blank"
              rel="noreferrer"
              className="identity-action inline-flex min-h-11 items-center rounded-full border border-personal-paper/50 px-5 py-2.5 text-xs font-medium text-personal-paper hover:border-personal-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-paper"
            >
              LinkedIn
            </a>
            <CopyEmailButton />
          </div>
        </div>
      </div>
    </section>
  );
}
