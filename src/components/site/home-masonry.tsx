import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import salmagenSketch from "@/assets/nix-concept-linework.png.asset.json";
import tedxTeam from "@/assets/tedxfika-team.jpg.asset.json";

const cardFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";
const cardMotion =
  "motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_10px_24px_rgba(32,35,43,0.09)] motion-reduce:transition-none";
const cardBase = `group relative flex flex-col overflow-hidden rounded-2xl ${cardMotion} ${cardFocus}`;

const titleLarge = "text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.055em]";
const titleSmall = "text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-[1.04] tracking-[-0.055em]";

function CardTop({ tag }: { tag: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="inline-flex w-fit rounded-full border border-current px-2.5 py-1 text-[0.5625rem] font-medium leading-none">
        {tag}
      </span>
      <span
        aria-hidden="true"
        className="text-xl leading-none motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        ↗
      </span>
    </div>
  );
}

/** One line on Sebastian's own contribution, taken from the confirmed case summaries. */
function Role({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 max-w-md text-[0.8125rem] leading-snug opacity-80">
      <span className="mr-1.5 text-[0.5625rem] font-semibold uppercase tracking-[0.14em]">My part</span>
      {children}
    </p>
  );
}

const dqFigures = [
  { value: "10,000+", label: "issues surfaced", bar: "w-full" },
  { value: "8,000+", label: "identified and resolved before go-live", bar: "w-4/5" },
  { value: "10", label: "people in the remediation team", bar: null },
];

export function HomeMasonry() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="scroll-mt-6 px-3 md:px-6">
      <div className="flex items-baseline justify-between gap-6 px-2 pb-5 md:px-2">
        <h2 id="selected-work-title" className="font-display text-2xl italic tracking-[-0.02em] md:text-3xl">
          Selected work
        </h2>
        <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-personal-muted">Six cases</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <Link
          to="/portfolio/sl-app-strategy"
          className={`${cardBase} min-h-[18rem] justify-between gap-12 bg-personal-cobalt p-5 text-personal-paper md:p-7 lg:col-span-7 lg:min-h-[23rem]`}
        >
          <CardTop tag="Strategy · Hyper Island" />
          <div>
            <h3 className={`max-w-2xl ${titleLarge}`}>
              Cutting SL&apos;s sales costs by moving riders from shops to the app
            </h3>
            <Role>Planned the work and facilitated the team from data to decision.</Role>
          </div>
        </Link>

        <Link
          to="/portfolio/femea"
          className={`${cardBase} min-h-[18rem] justify-between gap-12 border border-personal-line/70 bg-personal-soft p-5 text-personal-ink md:p-7 lg:col-span-5`}
        >
          <CardTop tag="Build and test · Femea" />
          <div>
            <h3 className={titleSmall}>Guiding women to the right preventive health check</h3>
            <Role>Owned the Public route in the three-lane navigator.</Role>
          </div>
        </Link>

        <Link
          to="/portfolio/data-quality-migration"
          className={`${cardBase} gap-8 bg-personal-butter p-5 text-personal-ink md:p-7 lg:col-span-5`}
        >
          <CardTop tag="Delivery · Data quality" />
          <div>
            <h3 className={titleSmall}>Sizing an unknown risk before a fixed go-live</h3>
            <Role>Owned the data quality dashboard and drove the remediation team.</Role>
          </div>
          <dl className="mt-auto border-t border-personal-ink/20">
            {dqFigures.map((figure) => (
              <div key={figure.label} className="border-b border-personal-ink/20 py-3 last:border-b-0 last:pb-0">
                <div className="flex items-baseline gap-3">
                  <dd className="order-1 text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-none tracking-[-0.06em] tabular-nums">
                    {figure.value}
                  </dd>
                  <dt className="order-2 text-xs leading-snug">{figure.label}</dt>
                </div>
                {figure.bar ? (
                  <div aria-hidden="true" className="mt-2.5 h-1.5 rounded-full bg-personal-ink/10">
                    <div className={`h-full rounded-full bg-personal-ink ${figure.bar}`} />
                  </div>
                ) : null}
              </div>
            ))}
          </dl>
        </Link>

        <Link
          to="/portfolio/spotify-feature-prioritisation"
          className={`${cardBase} min-h-[18rem] justify-between gap-12 bg-personal-dark p-5 text-personal-paper md:p-7 lg:col-span-7`}
        >
          <CardTop tag="Discovery · Spotify" />
          <div>
            <h3 className={`max-w-2xl ${titleLarge}`}>
              Testing value before building: which Spotify features first?
            </h3>
            <Role>Wrote the interview guide and ran about five of the 12 interviews.</Role>
          </div>
        </Link>

        <Link
          to="/portfolio/salmagen"
          className={`${cardBase} border border-personal-line/70 bg-white text-personal-ink sm:flex-row md:col-span-2 lg:col-span-7`}
        >
          <div className="flex flex-1 flex-col justify-between gap-12 p-5 md:p-7">
            <CardTop tag="Discovery and design · Sälmagen" />
            <div>
              <h3 className={titleSmall}>When the user can&apos;t think straight, remove the wrong choice</h3>
              <Role>Developed the Sälmagen rescue vest within the NIX team.</Role>
            </div>
          </div>
          <div className="flex items-center justify-center px-8 pb-6 sm:w-[42%] sm:shrink-0 sm:px-4 sm:py-6">
            <img
              src={salmagenSketch.url}
              alt="Line sketch of the Sälmagen rescue vest worn over a backpack"
              width={1025}
              height={1165}
              loading="lazy"
              className="max-h-64 w-auto object-contain mix-blend-multiply sm:max-h-72"
            />
          </div>
        </Link>

        <Link
          to="/portfolio/tedxfika"
          className={`${cardBase} border border-personal-line/70 bg-personal-soft text-personal-ink md:col-span-2 md:min-h-[17rem] md:flex-row lg:col-span-5 lg:flex-col`}
        >
          <div className="relative aspect-[16/9] md:aspect-auto md:w-[42%] md:shrink-0 lg:aspect-[16/9] lg:w-full">
            <img
              src={tedxTeam.url}
              alt="The Hyper Island team holding large TEDx letters"
              width={657}
              height={588}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[50%_35%]"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tag="Concept · TEDxFika" />
            <div>
              <h3 className={titleSmall}>Keeping a 700-person audience engaged between events</h3>
              <Role>Planned the sprint and facilitated our concept decisions.</Role>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
