import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { casePath, indexPath, useSiteVariant, type CaseSlug, type PortfolioCaseSlug } from "@/components/site/site-variant";
import { PersonalContact, PersonalFooter, PersonalHeader } from "@/components/site/personal-shell";

export function CaseHeader() {
  return <PersonalHeader />;
}

export function CaseFooter() {
  return <PersonalFooter />;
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
      className="sticky top-[4.5rem] z-40 border-y border-personal-line bg-personal-paper/95 backdrop-blur-md md:top-[5.125rem]"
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
                  "flex h-11 items-center gap-2 border-b-2 px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-personal-cobalt",
                  isActive
                    ? "border-current text-personal-ink"
                    : "border-transparent text-personal-muted hover:text-personal-ink",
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
          <span className="label-mono shrink-0 rounded-full border border-hairline px-3 py-1 text-[0.6875rem]">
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
      <div className="mx-auto w-full max-w-[72rem] px-6 pb-10 pt-12 md:px-10 md:pb-12 md:pt-16">
        <p className="label-mono">
          <Link to={indexPath(variant)} className="transition-colors hover:text-personal-cobalt">
            Work
          </Link>
          {" / "}Case
        </p>
        <div className="mt-8 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end">
          <h1 className="max-w-4xl text-[clamp(2.35rem,5vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-personal-ink lg:col-span-8">{title}</h1>
          {keyFigure ? (
            <div className="lg:col-span-4">
              <p className={cn("font-display text-5xl leading-none md:text-6xl", accentClass)}>{keyFigure.value}</p>
              <p className="mt-3 max-w-xs text-sm leading-snug text-personal-muted">{keyFigure.label}</p>
            </div>
          ) : null}
        </div>
        <dl className="mt-10 grid gap-x-6 gap-y-5 border-t border-personal-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
          {summaryMeta.map((m) => (
            <div key={m.label}>
              <dt className={cn("label-mono", accentClass)}>{m.label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-personal-ink/90">{m.value}</dd>
            </div>
          ))}
        </dl>
        {portfolioSummary ? (
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {myPart ? (
              <div className="rounded-xl bg-personal-pale/60 px-5 py-5">
                <dt className="label-mono">My part</dt>
                <dd className="mt-2 text-sm leading-relaxed text-personal-ink/90">{myPart}</dd>
              </div>
            ) : null}
            {shows ? (
              <div className="rounded-xl bg-personal-pale/60 px-5 py-5">
                <dt className="label-mono">Shows</dt>
                <dd className="mt-2 text-sm leading-relaxed text-personal-ink/90">{shows}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
        <dl className={cn("mt-8 grid gap-x-6 gap-y-5 border-t border-personal-line pt-6 sm:grid-cols-2", summaryOverview.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
          {summaryOverview.map(([label, value]) => (
            <div key={label}>
              <dt className="label-mono">{label}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-personal-ink/85">{value}</dd>
            </div>
          ))}
        </dl>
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
    surfaceClass: "bg-personal-soft text-personal-ink",
  },
  femea: {
    slug: "data-quality-migration",
    title: "Sizing an unknown risk before a fixed go-live",
    context: "HR data migration, 2022 to 2024",
    surfaceClass: "bg-personal-butter text-personal-ink",
  },
  "data-quality-migration": {
    slug: "spotify-feature-prioritisation",
    title: "Testing value before building: which Spotify features first?",
    context: "Hyper Island course project, September 2026",
    surfaceClass: "bg-personal-dark text-personal-paper",
  },
  "spotify-feature-prioritisation": {
    slug: "salmagen",
    title: "When the user can't think straight, remove the wrong choice",
    context: "University thesis, 2018",
    surfaceClass: "bg-personal-sage text-personal-ink",
  },
  salmagen: {
    slug: "tedxfika",
    title: "Keeping a 700-person audience engaged between events",
    context: "Hyper Island sprint, September 2026",
    surfaceClass: "bg-personal-soft text-personal-ink",
  },
  tedxfika: {
    slug: "sl-app-strategy",
    title: "Cutting SL's sales costs by moving riders from shops to the app",
    context: "Hyper Island course project, December 2026",
    surfaceClass: "bg-personal-cobalt text-personal-paper",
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
    <section className="mx-auto w-full max-w-[72rem] px-6 py-12 md:px-10 md:py-16">
      <p className="label-mono">Next case</p>
      <Link
        to={target}
        className={cn(
          "group mt-5 block rounded-2xl px-6 py-8 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt md:px-8 md:py-10",
          nextSurfaceClass,
        )}
      >
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] opacity-70">{nextContext}</p>
        <p className="mt-4 max-w-3xl font-display text-2xl leading-tight md:text-4xl">{nextTitle}</p>
        <p className="mt-6 text-sm">
          Read the case <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
        </p>
      </Link>
      <PersonalContact />
    </section>
  );
}
