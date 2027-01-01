import type { ReactNode } from "react";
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
    <section id={id} className="identity-case-section scroll-mt-36 border-t border-hairline pt-10 md:pt-14">
      <div className="grid gap-6 md:grid-cols-12 md:gap-16">
        <div className="md:sticky md:top-36 md:col-span-4 md:self-start">
          <p className={cn("font-mono text-sm leading-none", accentClass)}>{index}<span aria-hidden="true" className="ml-3 inline-block h-px w-8 align-middle bg-personal-coral" /></p>
          <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-[-0.025em] text-foreground md:mt-5 md:text-3xl">{title}</h2>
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
  backgroundImage,
  visual,
  meta,
  tags,
  keyFigure,
  outcome,
  accentClass,
  children,
}: {
  title: ReactNode;
  backgroundImage?: {
    src: string;
    width: number;
    height: number;
    className?: string;
    alt?: string;
    presentation?: "background" | "framed";
  };
  /** A coded illustration when no real project image has been supplied. */
  visual?: ReactNode;
  /** One compact strip: Role, Context, Timeframe, Team, Project type. Omit when the case has no summary strip. */
  meta?: { label: string; value: string }[];
  /** Methods and deliverables named in the case text, shown as a quiet row of pills. */
  tags?: string[];
  /** Optional opening paragraph shown under the title. */
  children?: ReactNode;
  keyFigure?: { value: string; label: string };
  /** Short key outcome, shown when the case has no single headline figure. */
  outcome?: string;
  accentClass: string;
}) {
  const variant = useSiteVariant();
  const framed = Boolean(visual) || backgroundImage?.presentation === "framed";
  return (
    <section className="relative overflow-hidden">
      {!framed && backgroundImage ? (
        <img
          src={backgroundImage.src}
          alt=""
          aria-hidden="true"
          width={backgroundImage.width}
          height={backgroundImage.height}
          fetchPriority="high"
          decoding="async"
          className={cn(
            "pointer-events-none absolute inset-0 size-full object-cover opacity-[0.14]",
            backgroundImage.className,
          )}
        />
      ) : null}
      <div className="relative mx-auto w-full max-w-[72rem] px-6 pb-10 pt-12 md:px-10 md:pb-12 md:pt-16">
        <p className="identity-eyebrow label-mono">
          <Link to={indexPath(variant)} className="transition-colors hover:text-personal-cobalt">
            Work
          </Link>
          {" / "}Case
        </p>
        <div className={cn("mt-8 grid gap-8 md:mt-10", framed ? "md:grid-cols-12 md:items-center" : "lg:grid-cols-12 lg:items-end")}>
          {framed ? (
            <>
              <div className="md:col-span-8">
                <h1 className="max-w-4xl text-[clamp(2.35rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-personal-ink">{title}</h1>
                {children ? (
                  <div className="mt-8 max-w-[44rem] space-y-6 text-[1.0625rem] leading-[1.7] text-personal-ink/80 md:text-lg">{children}</div>
                ) : null}
                {keyFigure ? (
                  <div className="mt-8 rounded-xl border-l-2 border-personal-coral bg-personal-pale p-5">
                    <p className={cn("font-display text-5xl leading-none md:text-6xl", accentClass)}>{keyFigure.value}</p>
                    <p className="mt-3 max-w-xs text-sm leading-snug text-personal-muted">{keyFigure.label}</p>
                  </div>
                ) : outcome ? (
                  <div className="mt-8 rounded-xl border-l-2 border-personal-coral bg-personal-pale p-5">
                    <p className={cn("label-mono", accentClass)}>Outcome</p>
                    <p className="mt-3 max-w-sm text-base leading-relaxed text-personal-ink">{outcome}</p>
                  </div>
                ) : null}
              </div>
              <div className="rounded-xl border border-personal-line bg-personal-pale p-2 md:col-span-4">
                {visual ?? (backgroundImage ? <img
                  src={backgroundImage.src}
                  alt={backgroundImage.alt ?? ""}
                  width={backgroundImage.width}
                  height={backgroundImage.height}
                  fetchPriority="high"
                  decoding="async"
                  className={cn("aspect-[4/3] w-full rounded-lg object-cover", backgroundImage.className)}
                /> : null)}
              </div>
            </>
          ) : (
            <>
              <h1 className="max-w-4xl text-[clamp(2.35rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-personal-ink lg:col-span-8">{title}</h1>
              {keyFigure ? (
                <div className="rounded-xl border-l-2 border-personal-coral bg-personal-pale p-5 lg:col-span-4">
                  <p className={cn("font-display text-5xl leading-none md:text-6xl", accentClass)}>{keyFigure.value}</p>
                  <p className="mt-3 max-w-xs text-sm leading-snug text-personal-muted">{keyFigure.label}</p>
                </div>
              ) : outcome ? (
                <div className="rounded-xl border-l-2 border-personal-coral bg-personal-pale p-5 lg:col-span-4">
                  <p className={cn("label-mono", accentClass)}>Outcome</p>
                  <p className="mt-3 max-w-sm text-base leading-relaxed text-personal-ink">{outcome}</p>
                </div>
              ) : null}
            </>
          )}
        </div>
        {!framed && children ? (
          <div className="mt-8 max-w-[44rem] space-y-6 text-[1.0625rem] leading-[1.7] text-personal-ink/80 md:text-lg">{children}</div>
        ) : null}
        {meta && meta.length > 0 ? (
          <dl className="mt-10 grid gap-x-6 gap-y-5 border-t border-personal-line pt-6 sm:grid-cols-2 lg:grid-cols-6">
            {meta.map((m) => (
              <div key={m.label} className={m.label === "Context" ? "lg:col-span-2" : undefined}>
                <dt className={cn("label-mono", accentClass)}>{m.label}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-personal-ink/90">{m.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {tags && tags.length > 0 ? (
          <div
            data-testid="case-tags"
            className={cn(
              "grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-baseline sm:gap-6",
              meta && meta.length > 0 ? "mt-6" : "mt-10 border-t border-personal-line pt-6",
            )}
          >
            <p id="case-tags-label" className={cn("label-mono", accentClass)}>Methods and deliverables</p>
            <ul aria-labelledby="case-tags-label" className="flex min-w-0 flex-wrap gap-1.5">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex rounded-full border border-personal-line px-2.5 py-1 text-xs leading-none text-personal-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Closing section 04: one reflection as a pull quote with a short note. */
export function CaseLearning({
  quote,
  surfaceClass,
  labelClass,
  children,
}: {
  quote: ReactNode;
  surfaceClass: string;
  labelClass: string;
  children: ReactNode;
}) {
  return (
    <section id="learned" className={cn("scroll-mt-36 rounded-2xl px-7 py-12 md:px-14 md:py-16", surfaceClass)}>
      <h2 className={cn("label-mono", labelClass)}>04 / Looking back</h2>
      <blockquote className="mt-8 max-w-4xl border-l-2 border-personal-coral pl-6 font-display text-3xl leading-tight md:text-5xl">{quote}</blockquote>
      <div className="mt-8 max-w-2xl text-[1.0625rem] leading-[1.7] opacity-90">{children}</div>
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
  "linas-matkasse-growth-strategy": {
    slug: "sl-app-strategy",
    title: "Feature strategy for the SL app",
    context: "Hyper Island course project, December 2026",
    surfaceClass: "bg-personal-pale text-personal-ink",
  },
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
    surfaceClass: "bg-personal-pale text-personal-ink",
  },
  "data-quality-migration": {
    slug: "spotify-feature-prioritisation",
    title: "Testing value before building: which Spotify features first?",
    context: "Hyper Island course project, September 2026",
    surfaceClass: "bg-personal-soft text-personal-ink",
  },
  "spotify-feature-prioritisation": {
    slug: "salmagen",
    title: "When the user can't think straight, remove the wrong choice",
    context: "University thesis, 2018",
    surfaceClass: "bg-personal-soft text-personal-ink",
  },
  salmagen: {
    slug: "tedxfika",
    title: "Keeping a 700-person audience engaged between events",
    context: "Hyper Island sprint, September 2026",
    surfaceClass: "bg-personal-soft text-personal-ink",
  },
  tedxfika: {
    slug: "bank-data-platform",
    title: "Turning a set roadmap into clear delivery",
    context: "Professional, Oct 2025 to Aug 2026",
    surfaceClass: "bg-personal-pale text-personal-ink",
  },
  "bank-data-platform": {
    slug: "linas-matkasse-growth-strategy",
    title: "Growth strategy for Linas Matkasse",
    context: "Hyper Island course project, 2026",
    surfaceClass: "bg-personal-pale text-personal-ink",
  },
};

export function NextCase({
  to,
  title,
  context,
  surfaceClass,
}: {
  to: `/work/${PortfolioCaseSlug}`;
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
          "identity-card group mt-5 block rounded-2xl border border-personal-line px-6 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt md:px-8 md:py-10",
          nextSurfaceClass,
        )}
      >
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] opacity-70">{nextContext}</p>
        <p className="mt-4 max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.025em] md:text-4xl">{nextTitle}</p>
        <p className="mt-6 text-sm">
          Read the case <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
        </p>
      </Link>
      <PersonalContact />
    </section>
  );
}
