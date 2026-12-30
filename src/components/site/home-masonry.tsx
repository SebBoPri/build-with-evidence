import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Cross, Database, Check } from "lucide-react";
import salmagenConcept from "@/assets/nix-concept-color.png.asset.json";
import tedxTeam from "@/assets/tedxfika-team.jpg.asset.json";
import linasLogo from "@/assets/linas-wordmark.png.asset.json";
import slLogo from "@/assets/sl-logo.svg.asset.json";
import spotifyLogo from "@/assets/spotify-wordmark.png.asset.json";

const cardFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";
const cardMotion =
  "identity-card motion-reduce:transition-none";
const cardBase = `group relative flex flex-col overflow-hidden rounded-2xl ${cardMotion} ${cardFocus}`;

const titleLarge = "text-[clamp(1.75rem,3vw,2.65rem)] font-semibold leading-[1.1] tracking-[-0.03em]";
const titleSmall = "text-[clamp(1.5rem,2.2vw,2rem)] font-semibold leading-[1.1] tracking-[-0.03em]";
const logoPanel = "relative flex min-h-28 shrink-0 items-center justify-center bg-personal-ink/5 px-6 py-6 lg:w-[36%]";

/** Navigation tags in the order supplied by each case. */
function CardTop({ tags }: { tags: string[] }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
      <ul className="flex min-w-0 flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="inline-flex w-fit rounded-full border border-current px-2.5 py-1 text-[0.6875rem] font-medium leading-none tracking-[-0.01em]"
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

/** Topic icons describe the cases, rather than representing official project logos. */
function TopicPanel({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div aria-hidden="true" data-testid={`${name}-card-icon`} className={logoPanel}>
      {children}
    </div>
  );
}

export function HomeMasonry({ heading = "Selected work" }: { heading?: string }) {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="scroll-mt-6 px-3 md:px-6">
      <div className="flex items-baseline justify-between gap-6 px-2 pb-5 md:px-2">
        <h2 id="selected-work-title" className="identity-eyebrow text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
          {heading}
        </h2>
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">Seven cases</p>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-12">
        <Link
          to="/work/linas-matkasse-growth-strategy"
          className={`${cardBase} border border-personal-ink/15 bg-personal-neon text-personal-ink sm:flex-row-reverse md:col-span-2 lg:col-span-12`}
        >
          <CardLogo url={linasLogo.url} name="linas" ratio="1342 / 456" className="min-h-28 bg-personal-ink/5 px-12 py-6 sm:w-[36%] sm:px-8 md:px-12" />
          <div className="flex flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tags={["Product Growth Strategy", "Retention", "Subscription e-commerce", "Hyper Island", "2026"]} />
            <div>
              <h3 className={`max-w-2xl ${titleLarge}`}>Growth strategy for Linas Matkasse</h3>
              <Role>A 2027 growth plan for a Swedish meal kit company, built on getting new customers through their first six weeks.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/sl-app-strategy"
          className={`${cardBase} bg-personal-cobalt text-personal-paper sm:flex-row md:col-span-2 lg:col-span-7 lg:self-start`}
        >
          <div className={`${logoPanel} sm:w-[36%]`}>
            <CardLogo url={slLogo.url} name="sl" ratio="210 / 171" className="w-20 lg:w-24" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tags={["Feature strategy", "Adoption", "Retention", "Public transport", "Hyper Island", "2026"]} />
            <div>
              <h3 className={`max-w-2xl ${titleLarge}`}>Feature strategy for the SL app</h3>
              <Role>Planned the work and facilitated the team from data to decision.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/data-quality-migration"
          className={`${cardBase} border border-personal-line/70 bg-personal-pale text-personal-ink md:col-span-2 lg:col-span-5 lg:flex-row-reverse`}
        >
          <TopicPanel name="data-quality">
            <div className="relative">
              <Database className="size-16 lg:size-20" strokeWidth={1.5} />
              <Check className="absolute -bottom-1 -right-2 size-6 rounded-full bg-personal-pale" strokeWidth={2} />
            </div>
          </TopicPanel>
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tags={["Product delivery", "Professional", "Shipped", "2022–2024"]} />
            <div>
              <h3 className={titleSmall}>Sizing an unknown risk before a fixed go-live</h3>
              <Role>Owned the data quality dashboard and drove the remediation team.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/spotify-feature-prioritisation"
          className={`${cardBase} border border-personal-line/70 bg-personal-soft text-personal-ink lg:col-span-7 lg:flex-row`}
        >
          <div className={logoPanel}>
            <CardLogo url={spotifyLogo.url} name="spotify" ratio="3432 / 940" className="w-32 lg:w-40" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tags={["Feature prioritisation", "Hyper Island", "Recommendation", "2026"]} />
            <div>
              <h3 className={`max-w-2xl ${titleLarge}`}>
                Testing value before building: which Spotify features first?
              </h3>
              <Role>Wrote the interview guide and ran about five of the 12 interviews.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/femea"
          className={`${cardBase} border border-personal-line/70 bg-personal-soft text-personal-ink lg:col-span-5 lg:flex-row-reverse`}
        >
          <TopicPanel name="femea">
            <Cross className="size-16 lg:size-20" strokeWidth={1.5} />
          </TopicPanel>
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tags={["Build and test", "Hyper Island", "Prototype", "2026"]} />
            <div>
              <h3 className={titleSmall}>Guiding women to the right preventive health check</h3>
              <Role>Owned the Public route in the three-lane navigator.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/salmagen"
          className={`${cardBase} border border-personal-line/70 bg-personal-paper text-personal-ink sm:flex-row-reverse md:col-span-2 lg:col-span-7`}
        >
          <div className="flex items-center justify-center bg-personal-soft px-6 py-5 sm:w-[42%] sm:shrink-0 sm:px-4">
            <img
              src={salmagenConcept.url}
              alt="Concept drawing of the Sälmagen rescue vest with its yellow rescue line and hook"
              width={838}
              height={1188}
              loading="lazy"
              className="max-h-56 w-auto object-contain mix-blend-multiply sm:max-h-64"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-8 p-5 md:p-7">
            <CardTop tags={["Product design", "Bachelor thesis", "Prototype", "2018"]} />
            <div>
              <h3 className={titleSmall}>When the user can&apos;t think straight, remove the wrong choice</h3>
              <Role>Developed the Sälmagen rescue vest within the NIX team.</Role>
            </div>
          </div>
        </Link>

        <Link
          to="/work/tedxfika"
          className={`${cardBase} border border-personal-line/70 bg-personal-soft text-personal-ink md:col-span-2 lg:col-span-5`}
        >
          <div className="relative aspect-[16/10] bg-personal-dark">
            <img
              src={tedxTeam.url}
              alt="The Hyper Island team holding large TEDx letters"
              width={657}
              height={588}
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[50%_35%]"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-7 p-5 md:p-7">
            <CardTop tags={["Concept sprint", "Hyper Island", "Concept", "2026"]} />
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
