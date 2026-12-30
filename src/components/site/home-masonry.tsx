import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChapterHeader } from "@/components/site/personal-shell";
import salmagenConcept from "@/assets/nix-concept-color.png.asset.json";
import tedxTeam from "@/assets/tedxfika-team.jpg.asset.json";
import linasLogo from "@/assets/linas-wordmark.png.asset.json";
import slLogo from "@/assets/sl-logo.svg.asset.json";
import spotifyLogo from "@/assets/spotify-wordmark.png.asset.json";

const cardFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";
const cardMotion =
  "identity-card motion-reduce:transition-none";
/** Every card is one full-width row: panel on top on phones, text left and panel right from tablet width. */
const cardBase = `group relative flex flex-col overflow-hidden rounded-2xl sm:min-h-56 sm:flex-row-reverse lg:min-h-60 ${cardMotion} ${cardFocus}`;

const cardTitle = "max-w-3xl lg:max-w-none text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance";
/** One panel width for all seven cards, so the darker band forms one straight edge down the page. */
const panelBase = "relative flex min-h-28 shrink-0 items-center justify-center px-6 py-6 sm:w-[32%] lg:w-[22rem]";
const panelTint = "bg-personal-ink/5";
const cardContent = "flex min-w-0 flex-1 flex-col justify-between gap-8 p-5 md:p-7";
const cardLight = "border border-personal-line/70 text-personal-ink";

/** Navigation tags in the order supplied by each case. They wrap as balanced lines, so no tag is left alone. */
function CardTop({ tags }: { tags: string[] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
      <ul className="-mb-1.5 min-w-0 text-balance leading-none">
        {tags.map((tag) => (
          <li
            key={tag}
            className="mb-1.5 mr-1.5 inline-flex last:mr-0 w-fit whitespace-nowrap rounded-full border border-current px-2.5 py-1 align-top text-[0.6875rem] font-medium leading-none tracking-[-0.01em]"
          >
            {tag}
          </li>
        ))}
      </ul>
      <span
        aria-hidden="true"
        className="text-xl leading-none motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        ↗
      </span>
    </div>
  );
}

/** One unlabelled line on Sebastian's own contribution, taken from the confirmed case summaries. */
function Role({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-md text-[0.8125rem] leading-relaxed opacity-80">{children}</p>;
}

/** Subject logos inherit the card's existing colour, preserving the supplied artwork. */
function CardLogo({ url, name, className, ratio }: { url: string; name: string; className: string; ratio: string }) {
  return (
    <div aria-hidden="true" data-testid={`${name}-card-logo`} className={`flex shrink-0 items-center justify-center ${className}`}>
      <span
        className="block w-full bg-current"
        style={{ aspectRatio: ratio, maskImage: `url("${url}")`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }}
      />
    </div>
  );
}

/** The darker band that holds a logo, mark, drawing or photo. */
function Panel({ name, className, children }: { name: string; className: string; children: ReactNode }) {
  return (
    <div data-testid={`${name}-card-panel`} className={`${panelBase} ${className}`}>
      {children}
    </div>
  );
}

/** Femea has no supplied logo, so its name is set in the site's own display type. */
function FemeaMark() {
  return (
    <span aria-hidden="true" className="font-display text-3xl leading-none tracking-[-0.02em] lg:text-[2rem]">
      Femea
    </span>
  );
}

/** A quiet grid of records, most of them settled, a few still open. Abstract, so it states no figures. */
const openRecords = new Set([3, 9, 16, 22]);
function DataQualityMark() {
  return (
    <span aria-hidden="true" className="grid grid-cols-5 gap-2">
      {Array.from({ length: 25 }, (_, index) => (
        <span
          key={index}
          className={`size-2 rounded-full ${openRecords.has(index) ? "border border-current opacity-60" : "bg-current"}`}
        />
      ))}
    </span>
  );
}

/** Pass number on the home page, where each section opens with a rule and a section number. */
export function HomeMasonry({ heading = "Selected work", number }: { heading?: string; number?: string }) {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-title"
      className={`scroll-mt-24 px-3 ${number ? "mt-4 md:mt-8 md:px-8" : "md:px-6"}`}
    >
      {number ? (
        <ChapterHeader number={number} title={heading} note="Seven cases" titleId="selected-work-title" />
      ) : (
        <div className="flex items-baseline justify-between gap-6 px-2 pb-5 md:px-2">
          <h2 id="selected-work-title" className="identity-eyebrow text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
            {heading}
          </h2>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">Seven cases</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-3">
        <Link
          to="/work/linas-matkasse-growth-strategy"
          className={`${cardBase} border border-personal-ink/15 bg-personal-neon text-personal-ink`}
        >
          <Panel name="linas" className={panelTint}>
            <CardLogo url={linasLogo.url} name="linas" ratio="1342 / 456" className="w-44 lg:w-52" />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Product Growth Strategy", "Retention", "Subscription e-commerce", "Hyper Island", "2026"]} />
            <div>
              <h3 className={cardTitle}>Growth strategy for Linas Matkasse</h3>
              <Role>A 2027 growth plan for a Swedish meal kit company, built on getting new customers through their first six weeks.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/sl-app-strategy"
          className={`${cardBase} border border-transparent bg-personal-cobalt text-personal-paper`}
        >
          <Panel name="sl" className="bg-personal-ink/25">
            <CardLogo url={slLogo.url} name="sl" ratio="210 / 171" className="w-20" />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Feature strategy", "Adoption", "Retention", "Public transport", "Hyper Island", "2026"]} />
            <div>
              <h3 className={cardTitle}>Feature strategy for the SL app</h3>
              <Role>Planned the work and facilitated the team from data to decision.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/data-quality-migration"
          className={`${cardBase} ${cardLight} bg-personal-pale`}
        >
          <Panel name="data-quality" className={panelTint}>
            <DataQualityMark />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Product delivery", "Professional", "Shipped", "2022–2024"]} />
            <div>
              <h3 className={cardTitle}>Sizing an unknown risk before a fixed go-live</h3>
              <Role>Owned the data quality dashboard and drove the remediation team.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/spotify-feature-prioritisation"
          className={`${cardBase} ${cardLight} bg-personal-soft`}
        >
          <Panel name="spotify" className={panelTint}>
            <CardLogo url={spotifyLogo.url} name="spotify" ratio="3432 / 940" className="w-32 lg:w-40" />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Feature prioritisation", "Hyper Island", "Recommendation", "2026"]} />
            <div>
              <h3 className={cardTitle}>
                Testing value before building: which Spotify features first?
              </h3>
              <Role>Wrote the interview guide and ran about five of the 12 interviews.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/femea"
          className={`${cardBase} ${cardLight} bg-personal-sage`}
        >
          <Panel name="femea" className={panelTint}>
            <FemeaMark />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Build and test", "Hyper Island", "Prototype", "2026"]} />
            <div>
              <h3 className={cardTitle}>Guiding women to the right preventive health check</h3>
              <Role>Owned the Public route in the three-lane navigator.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/salmagen"
          className={`${cardBase} ${cardLight} bg-personal-paper`}
        >
          <Panel name="salmagen" className={panelTint}>
            <img
              src={salmagenConcept.url}
              alt="Concept drawing of the Sälmagen rescue vest with its yellow rescue line and hook"
              width={838}
              height={1188}
              loading="lazy"
              className="max-h-56 w-auto max-w-full object-contain mix-blend-multiply sm:max-h-40"
            />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Product design", "Bachelor thesis", "Prototype", "2018"]} />
            <div>
              <h3 className={cardTitle}>When the user can&apos;t think straight, remove the wrong choice</h3>
              <Role>Developed the Sälmagen rescue vest within the NIX team.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/tedxfika"
          className={`${cardBase} ${cardLight} bg-personal-soft`}
        >
          <Panel name="tedxfika" className="aspect-[16/10] bg-personal-dark sm:aspect-auto">
            <img
              src={tedxTeam.url}
              alt="The Hyper Island team holding large TEDx letters"
              width={657}
              height={588}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[50%_35%]"
            />
          </Panel>
          <div className={cardContent}>
            <CardTop tags={["Concept sprint", "Hyper Island", "Concept", "2026"]} />
            <div>
              <h3 className={cardTitle}>Keeping a 700-person audience engaged between events</h3>
              <Role>Planned the sprint and facilitated our concept decisions.</Role>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
