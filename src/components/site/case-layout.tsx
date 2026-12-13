import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Wordmark } from "@/components/site/brand";
import { CtaButton } from "@/components/site/cta-button";
import { cn } from "@/lib/utils";
import { casePath, indexPath, PORTFOLIO_EMAIL, useSiteVariant, type CaseSlug, type PortfolioCaseSlug } from "@/components/site/site-variant";

const homeNav = [
  { label: "The problem", hash: "problem" },
  { label: "The Discovery Sprint", hash: "sprint" },
  { label: "Approach", hash: "approach" },
];

export function PortfolioHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 w-full max-w-[84rem] items-center justify-between px-6 md:px-10">
        <Link to="/portfolio" className="font-display text-xl text-foreground md:text-2xl">
          Sebastian Bouvier
        </Link>
        <CtaButton
          href="#get-in-touch"
          className="h-10 whitespace-nowrap px-5 max-sm:h-9 max-sm:gap-2 max-sm:px-3 max-sm:text-xs"
        >
          Get in touch
        </CtaButton>
      </div>
    </header>
  );
}

/** Personal closing block used on the standalone portfolio instead of the consultancy pitch. */
export function PortfolioContact() {
  return (
    <div id="get-in-touch" className="max-w-3xl scroll-mt-28">
      <h2 className="display-md text-balance">Want to talk about how I work?</h2>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        I&rsquo;m happy to walk through any of these cases in more detail.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={`mailto:${PORTFOLIO_EMAIL}`}
          className="btn-solid inline-flex h-10 items-center bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Email me
        </a>
        <a
          href="https://www.linkedin.com/in/sebastian-bouvier/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center border border-input px-4 text-xs font-medium text-foreground transition-colors hover:border-foreground"
        >
          LinkedIn
        </a>
        <a
          href="/Sebastian-Bouvier-CV.pdf"
          download
          className="inline-flex h-10 items-center border border-input px-4 text-xs font-medium text-foreground transition-colors hover:border-foreground"
        >
          Download CV (PDF)
        </a>
      </div>
    </div>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="rule-t">
      <div className="mx-auto w-full max-w-[84rem] px-6 py-10 text-sm text-muted-foreground md:px-10">
        <p>Sebastian Bouvier, Stockholm</p>
        <p className="mt-1">© 2026</p>
      </div>
    </footer>
  );
}

const studioLink = "text-[0.9375rem] text-foreground transition-opacity hover:opacity-60";
const studioActive = { className: "underline decoration-foreground/40 underline-offset-8" };

/** Dark Slipstream Labs header for /work pages, matching the home page header. */
export function StudioHeader() {
  return (
    <header className="theme-dark-band sticky top-0 z-50 border-b border-hairline !bg-black">
      <div className="mx-auto flex h-16 w-full max-w-[84rem] items-center justify-between px-6 md:px-10 lg:h-20">
        <Link to="/" aria-label="Slipstream Labs home">
          <Wordmark />
        </Link>
        <div className="flex items-center gap-10">
          <nav aria-label="Primary" className="hidden items-center gap-10 lg:flex">
            {homeNav.map((item) => (
              <Link key={item.hash} to="/" hash={item.hash} className={studioLink}>
                {item.label}
              </Link>
            ))}
            <Link to="/work" className={studioLink} activeProps={studioActive}>
              Work
            </Link>
            <Link to="/" hash="about" className={studioLink}>
              About
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/" className="hidden text-sm font-medium text-foreground sm:inline lg:hidden">
              Home
            </Link>
            <Link
              to="/work"
              className="text-sm font-medium text-foreground lg:hidden"
              activeProps={studioActive}
            >
              Work
            </Link>
            <a
              href="/#contact"
              className="inline-flex h-10 items-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 max-sm:h-9 max-sm:px-4"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function CaseHeader() {
  if (useSiteVariant() === "portfolio") return <PortfolioHeader />;
  return <StudioHeader />;
}

export type Chapter = readonly [number: string, label: string, id: string];

/** Sticky chapter bar under the header; highlights the chapter in view. */
export function ChapterNav({ chapters, accentClass }: { chapters: readonly Chapter[]; accentClass: string }) {
  const [active, setActive] = useState<string>(chapters[0]?.[2] ?? "");

  useEffect(() => {
    const els = chapters
      .map(([, , id]) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          const first = visible[0];
          if (first) setActive(first.target.id);
        }
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <nav
      aria-label="Case chapters"
      className="sticky top-20 z-40 border-b border-hairline bg-background/90 backdrop-blur-md"
    >
      <ol className="mx-auto flex w-full max-w-[72rem] snap-x gap-1 overflow-x-auto px-4 [scrollbar-width:none] md:px-8 [&::-webkit-scrollbar]:hidden">
        {chapters.map(([number, label, id]) => {
          const isActive = active === id;
          return (
            <li key={id} className="shrink-0 snap-start">
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "flex h-12 items-center gap-2 border-b-2 px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-foreground",
                  isActive
                    ? "border-current text-foreground"
                    : "border-transparent text-foreground/55 hover:text-foreground",
                )}
              >
                <span className={cn("font-mono text-[0.6875rem]", accentClass)}>{number}</span>
                <span className="whitespace-nowrap">{label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function CaseSection({
  id,
  index,
  title,
  lead,
  accentClass,
  figure,
  wide,
  children,
}: {
  id: string;
  index: string;
  title: string;
  lead?: string;
  accentClass: string;
  figure?: ReactNode;
  wide?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-36 border-t border-hairline pt-10 md:pt-14">
      <div className="grid gap-6 md:grid-cols-12 md:gap-16">
        <div className="md:sticky md:top-36 md:col-span-4 md:self-start">
          <p className={cn("font-display text-3xl leading-none md:text-4xl", accentClass)}>{index}</p>
          <h2 className="mt-4 font-display text-2xl text-foreground md:mt-5 md:text-3xl">{title}</h2>
        </div>
        <div className="md:col-span-8">
          {lead ? (
            <p className="max-w-[38rem] font-display text-xl leading-snug text-foreground md:text-2xl">{lead}</p>
          ) : null}
          <div className="mt-6 max-w-[38rem] space-y-6 text-[1.0625rem] leading-[1.7] text-foreground/80">
            {children}
          </div>
        </div>
      </div>
      {figure ? <div className="mt-12 md:mt-16">{figure}</div> : null}
      {wide ? <div className="mt-12 space-y-14 md:mt-16 md:space-y-20">{wide}</div> : null}
    </section>
  );
}

export function CaseFigure({
  children,
  caption,
  tag,
}: {
  children: ReactNode;
  caption: ReactNode;
  tag?: string;
}) {
  return (
    <figure>
      {children}
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs leading-relaxed text-muted-foreground md:ml-[calc(33.333%+1.333rem)]">
        {tag ? (
          <span className="label-mono shrink-0 rounded-full border border-hairline px-3 py-1 text-[0.625rem]">
            {tag}
          </span>
        ) : null}
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}

export function CaseIntro({
  title,
  myPart,
  shows,
  team,
  meta,
  keyFigure,
  overview,
  accentClass,
}: {
  title: ReactNode;
  myPart?: string;
  shows?: string;
  team?: string;
  meta: { label: string; value: string }[];
  keyFigure?: { value: string; label: string };
  overview: [string, string][];
  accentClass: string;
}) {
  const variant = useSiteVariant();
  const portfolioSummary = variant === "portfolio" && Boolean(myPart || shows);
  const summaryMeta = variant === "portfolio"
    ? meta.filter((field) => field.label !== "Skills" && field.label !== "Contribution" && (!team || field.label !== "Team"))
      .flatMap((field) => field.label === "Timeframe" && team ? [field, { label: "Team", value: team }] : [field])
    : meta;
  const summaryOverview = portfolioSummary
    ? overview.filter(([label]) => label !== "Contribution" && label !== "Skills")
    : overview;
  return (
    <section>
      <div className="mx-auto w-full max-w-[72rem] px-6 pb-10 pt-12 md:px-10 md:pb-14 md:pt-20">
        <p className="label-mono fade-up">
          <Link to={indexPath(variant)} className="transition-colors hover:text-foreground">
            {variant === "portfolio" ? "Portfolio" : "Work"}
          </Link>
          {" / "}Case
        </p>
        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12 lg:items-end">
          <h1 className="display-md fade-up delay-1 max-w-3xl text-balance lg:col-span-8">{title}</h1>
          {keyFigure ? (
            <div className="fade-up delay-2 lg:col-span-4">
              <p className={cn("font-display text-5xl leading-none md:text-6xl", accentClass)}>{keyFigure.value}</p>
              <p className="mt-3 max-w-xs text-sm leading-snug text-foreground/75">{keyFigure.label}</p>
            </div>
          ) : null}
        </div>
        <dl className="fade-up delay-2 mt-10 grid gap-x-px gap-y-5 border-t border-hairline pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {summaryMeta.map((m) => (
            <div key={m.label} className="px-4 md:px-5">
              <dt className={cn("label-mono", accentClass)}>{m.label}</dt>
              <dd className="mt-1 text-[0.9rem] leading-snug text-foreground/90">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="fade-up delay-3 mt-10">
          {portfolioSummary ? (
            <dl className="grid gap-px bg-hairline md:grid-cols-2">
              {myPart ? (
                <div className="bg-brand-gold/20 px-4 py-4 md:px-5 md:py-5">
                  <dt className="label-mono">My part</dt>
                  <dd className="mt-2 text-sm text-foreground/90">{myPart}</dd>
                </div>
              ) : null}
              {shows ? (
                <div className="bg-brand-gold/20 px-4 py-4 md:px-5 md:py-5">
                  <dt className="label-mono">Shows</dt>
                  <dd className="mt-2 text-sm text-foreground/90">{shows}</dd>
                </div>
              ) : null}
            </dl>
          ) : null}
          <dl className={cn("grid grid-cols-2 gap-px bg-hairline", summaryOverview.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4", portfolioSummary && "mt-px")}>
            {summaryOverview.map(([label, value]) => (
              <div key={label} className="bg-background px-4 py-4 md:px-5 md:py-5">
                <dt className="label-mono">{label}</dt>
                <dd className="mt-2 text-sm text-foreground/90">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

type PortfolioNextCase = {
  slug: PortfolioCaseSlug;
  title: string;
  context: string;
  surfaceClass: string;
};

const portfolioNextCases: Record<PortfolioCaseSlug, PortfolioNextCase> = {
  "sl-app-strategy": {
    slug: "femea",
    title: "Guiding women to the right preventive health check",
    context: "Femea · Hyper Island team project · Nov 2026",
    surfaceClass: "bg-brand-purple text-primary-foreground",
  },
  femea: {
    slug: "data-quality-migration",
    title: "Sizing an unknown risk before a fixed go-live",
    context: "HR data migration, 2022 to 2024",
    surfaceClass: "bg-brand-gold text-brand-ink",
  },
  "data-quality-migration": {
    slug: "spotify-feature-prioritisation",
    title: "Testing value before building: which Spotify features first?",
    context: "Hyper Island course project, September 2026",
    surfaceClass: "bg-brand-ink text-primary-foreground",
  },
  "spotify-feature-prioritisation": {
    slug: "salmagen",
    title: "When the user can't think straight, remove the wrong choice",
    context: "University thesis, 2018",
    surfaceClass: "bg-case-highlight text-case-highlight-foreground",
  },
  salmagen: {
    slug: "tedxfika",
    title: "Keeping a 700-person audience engaged between events",
    context: "Hyper Island sprint, September 2026",
    surfaceClass: "bg-brand-gold text-brand-ink",
  },
  tedxfika: {
    slug: "sl-app-strategy",
    title: "Cutting SL's sales costs by moving riders from shops to the app",
    context: "Hyper Island course project, December 2026",
    surfaceClass: "bg-case-highlight text-case-highlight-foreground",
  },
};

export function NextCase({
  to,
  title,
  context,
  surfaceClass,
}: {
  to: `/work/${CaseSlug}`;
  title: string;
  context: string;
  surfaceClass: string;
}) {
  const variant = useSiteVariant();
  const pathname = useLocation({ select: (location) => location.pathname });
  const currentSlug = pathname.split("/").filter(Boolean).pop();
  const portfolioNext = variant === "portfolio" && currentSlug && currentSlug in portfolioNextCases
    ? portfolioNextCases[currentSlug as PortfolioCaseSlug]
    : undefined;
  const target = portfolioNext
    ? casePath("portfolio", portfolioNext.slug)
    : casePath(variant, to.replace("/work/", "") as CaseSlug);
  const nextTitle = portfolioNext?.title ?? title;
  const nextContext = portfolioNext?.context ?? context;
  const nextSurfaceClass = portfolioNext?.surfaceClass ?? surfaceClass;
  return (
    <section className="mx-auto w-full max-w-[72rem] px-6 py-16 md:px-10 md:py-24">
      <p className="label-mono">Next case</p>
      <Link
        to={target}
        className={cn(
          "next-case-card group mt-6 block px-7 py-10 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:px-12 md:py-14",
          nextSurfaceClass,
        )}
      >
        <p className="label-mono opacity-70">{nextContext}</p>
        <p className="mt-5 max-w-3xl font-display text-3xl leading-tight md:text-5xl">{nextTitle}</p>
        <p className="mt-8 text-sm">
          Read the case <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
        </p>
      </Link>
      {variant === "portfolio" ? (
        <div className="mt-16"><PortfolioContact /></div>
      ) : (
      <div className="mt-16 max-w-3xl">
        <h2 className="display-md text-balance">If this sounds familiar, let&rsquo;s find out.</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          Two to four weeks from uncertainty to a decision you can act on.
        </p>
        <CtaButton href="/#contact" className="mt-8">
          Let's explore together
        </CtaButton>
      </div>
      )}
    </section>
  );
}

export function CaseFooter() {
  if (useSiteVariant() === "portfolio") return <PortfolioFooter />;
  return (
    <footer className="rule-t">
      <div className="mx-auto flex w-full max-w-[84rem] flex-col gap-3 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-end md:justify-between md:px-10">
        <div className="space-y-1">
          <p>Slipstream Labs</p>
          <p>Product discovery &amp; strategy</p>
          <p>Find what&rsquo;s worth building.</p>
          <p>Stockholm, Sweden</p>
          <p>© 2026 Slipstream Labs</p>
        </div>
        <p className="label-mono">Evidence before build</p>
      </div>
    </footer>
  );
}
