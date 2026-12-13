import { Link } from "@tanstack/react-router";
import { WorkSubheading } from "@/components/site/sections";
import { casePath } from "@/components/site/site-variant";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground";

export function PortfolioCaseList() {
  return (
    <section>
      <div className="mx-auto w-full max-w-[84rem] px-6 pb-24 md:px-10 md:pb-32">
        <div className="mb-6 flex flex-col gap-4 border-b border-hairline pb-4 md:flex-row md:items-end md:justify-between">
          <h2 className="shrink-0 font-display text-sm italic text-foreground">Featured work</h2>
          <p className="max-w-xl text-xs leading-relaxed text-muted-foreground md:text-right">
            Each case: the problem, what I did, what happened, and what I&apos;d test first today.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <Link
            to={casePath("portfolio", "sl-app-strategy")}
            className={`next-case-card group relative flex min-h-96 min-w-0 flex-col justify-between overflow-hidden bg-brand-blue p-6 text-primary-foreground md:col-span-8 md:min-h-[26rem] min-[900px]:aspect-[2/1] min-[900px]:min-h-0! lg:p-8 ${focusRing}`}
          >
            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-widest">Strategy</span>
              <span className="font-mono text-xs text-primary-foreground/40">01</span>
            </div>
            <div className="relative z-10">
              <h3 className="mb-3 max-w-2xl font-display text-2xl">
                Cutting SL&apos;s sales costs by moving riders from shops to the app
              </h3>
              <p className="text-xs uppercase tracking-widest text-primary-foreground/70">
                Hyper Island course project · December 2026 · Read the case
              </p>
            </div>
            <svg
              className="absolute -right-[8%] top-[18%] w-1/2 opacity-15 transition-opacity duration-500 group-hover:opacity-25"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <path d="M10,85 L10,20 M30,85 L30,45 M50,85 L50,65 M70,85 L70,78" stroke="currentColor" strokeWidth="6" />
              <path d="M5,85 L95,85" stroke="currentColor" strokeWidth="0.8" />
            </svg>
          </Link>

          <Link
            to={casePath("portfolio", "femea")}
            className={`next-case-card group relative block aspect-[4/5] min-w-0 overflow-hidden bg-brand-purple text-primary-foreground md:col-span-4 md:aspect-auto ${focusRing}`}
          >
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="border border-primary-foreground/30 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                  Build and test
                </span>
                <span className="font-mono text-xs text-primary-foreground/40">02</span>
              </div>
              <div>
                <h3 className="mb-3 font-display text-2xl">
                  Guiding women to the right preventive health check
                </h3>
                <p className="text-xs font-medium uppercase tracking-widest text-primary-foreground/70">
                  Femea · Hyper Island team project · Nov 2026 · Read the case
                </p>
              </div>
            </div>
            <svg className="absolute right-0 top-[20%] w-3/4 opacity-15 transition-opacity duration-500 group-hover:opacity-25" viewBox="0 0 200 200" aria-hidden="true">
              <path d="M25 20 V85 Q25 105 45 105 H150 M75 20 V65 Q75 85 95 85 H150 M125 20 V45 Q125 65 145 65 H150" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Link>

          <Link
            to={casePath("portfolio", "data-quality-migration")}
            className={`next-case-card group relative block aspect-[4/5] min-w-0 overflow-hidden bg-brand-gold text-brand-ink md:col-span-4 md:aspect-auto ${focusRing}`}
          >
            <div className="absolute inset-0 z-10 flex flex-col justify-between p-6 lg:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="border border-brand-ink/30 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                  Delivery
                </span>
                <span className="font-mono text-xs text-brand-ink/40">03</span>
              </div>
              <div>
                <h3 className="mb-3 font-display text-2xl">
                  Sizing an unknown risk before a fixed go-live
                </h3>
                <p className="text-xs font-medium uppercase tracking-widest text-brand-ink/60">
                  HR data migration · 2022–2024 · Read the case
                </p>
              </div>
            </div>
            <svg
              className="absolute -bottom-[10%] -right-[10%] w-3/4 opacity-15 transition-all duration-700 group-hover:scale-105 group-hover:opacity-25"
              viewBox="0 0 200 200"
              aria-hidden="true"
            >
              <circle cx="100" cy="100" r="80" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M20,100 L180,100 M100,20 L100,180" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </Link>

          <Link
            to={casePath("portfolio", "spotify-feature-prioritisation")}
            className={`next-case-card group relative flex min-h-96 min-w-0 flex-col justify-between overflow-hidden bg-brand-ink p-6 text-primary-foreground md:col-span-8 md:min-h-[26rem] min-[900px]:aspect-[2/1] min-[900px]:min-h-0! lg:p-8 ${focusRing}`}
          >
            <div className="relative z-10 flex items-start justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary-foreground/60">
                Discovery
              </span>
              <span className="font-mono text-xs text-primary-foreground/30">04</span>
            </div>
            <div className="relative z-10">
              <h3 className="mb-3 max-w-2xl font-display text-2xl">
                Testing value before building: which Spotify features first?
              </h3>
              <p className="text-xs uppercase tracking-widest text-primary-foreground/60">
                Hyper Island course project · Sep 2026 · Read the case
              </p>
            </div>
            <svg
              className="absolute bottom-0 right-0 w-1/2 translate-x-1/4 translate-y-1/4 opacity-20"
              viewBox="0 0 100 100"
              aria-hidden="true"
            >
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </Link>
        </div>

        <div className="mt-20 md:mt-24">
          <WorkSubheading as="h2">More work</WorkSubheading>
          <div>
            <Link
              to={casePath("portfolio", "salmagen")}
              className={`group grid gap-3 border-b border-hairline py-7 md:grid-cols-12 md:items-center md:gap-6 ${focusRing}`}
            >
              <span className="font-mono text-xs text-muted-foreground md:col-span-1">05</span>
              <h3 className="font-display text-xl leading-snug text-foreground md:col-span-4">
                Sälmagen rescue vest
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-3">
                When the user can&apos;t think straight, remove the wrong choice
              </p>
              <p className="label-mono md:col-span-3">University thesis · 2018</p>
              <span className="whitespace-nowrap text-sm font-medium text-foreground md:col-span-1 md:text-right">
                Read <span aria-hidden="true">→</span>
              </span>
            </Link>

            <Link
              to={casePath("portfolio", "tedxfika")}
              className={`group grid gap-3 border-b border-hairline py-7 md:grid-cols-12 md:items-center md:gap-6 ${focusRing}`}
            >
              <span className="font-mono text-xs text-muted-foreground md:col-span-1">06</span>
              <h3 className="font-display text-xl leading-snug text-foreground md:col-span-4">
                Keeping a 700-person audience engaged between events
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground md:col-span-3">
                One talk, one question, one room, once a month
              </p>
              <p className="label-mono md:col-span-3">Hyper Island sprint · September 2026</p>
              <span className="whitespace-nowrap text-sm font-medium text-foreground md:col-span-1 md:text-right">
                Read <span aria-hidden="true">→</span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
