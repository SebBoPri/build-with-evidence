import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChapterHeader } from "@/components/site/personal-shell";
import { BankPlatformVisual } from "@/components/site/bank-platform-visual";
import salmagenConcept from "@/assets/nix-concept-color.png.asset.json";
import tedxTeam from "@/assets/tedxfika-team.jpg.asset.json";
import linasLogo from "@/assets/linas-wordmark.png.asset.json";
import slLogo from "@/assets/sl-logo.svg.asset.json";
import spotifyLogo from "@/assets/spotify-wordmark.png.asset.json";
import bankOffice from "@/assets/bank-office-summer-colleagues.webp.asset.json";

const cardFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";
const cardMotion =
  "identity-card motion-reduce:transition-none";
/** Work page rows: panel on top on phones, text left and panel right from tablet width. */
const cardBase = `group relative flex flex-col overflow-hidden rounded-2xl sm:min-h-56 sm:flex-row-reverse lg:min-h-60 ${cardMotion} ${cardFocus}`;
/** Home page cards: panel on top, text below, at every width. */
const stackedBase = `group relative flex flex-col overflow-hidden rounded-2xl ${cardMotion} ${cardFocus}`;

const cardTitle = "max-w-3xl lg:max-w-none text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-balance";
/** One panel width for every row, so the darker band forms one straight edge down the Work page. */
const sidePanel = "min-h-28 px-6 py-6 sm:w-[32%] lg:w-[22rem]";
const panelTint = "bg-personal-ink/5";
const cardContent = "flex min-w-0 flex-1 flex-col justify-between gap-8 p-5 md:p-7";

const tones = {
  neon: "border border-personal-ink/15 bg-personal-neon text-personal-ink",
  cobalt: "border border-transparent bg-personal-cobalt text-personal-paper",
  gray: "border border-personal-line/70 bg-personal-card-gray text-personal-ink",
};

type PanelLayout = "side" | "featured" | "more";

/** Navigation tags in the order supplied by each case. They wrap as balanced lines, so no tag is left alone. */
function CardTop({ tags }: { tags: readonly string[] }) {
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
      <Arrow />
    </div>
  );
}

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="text-xl leading-none motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      ↗
    </span>
  );
}

/** One unlabelled line on Sebastian's own contribution, taken from the confirmed case summaries. */
function Role({ children }: { children: ReactNode }) {
  return <p className="mt-4 max-w-md text-[0.8125rem] leading-relaxed opacity-80">{children}</p>;
}

/** Subject logos inherit the card's existing colour, preserving the supplied artwork. */
function CardLogo({ url, name, className, ratio }: { url: string; name: string; className: string; ratio: string }) {
  return (
    <div aria-hidden="true" data-testid={`${name}-card-logo`} className={`flex max-w-full shrink-0 items-center justify-center ${className}`}>
      <span
        className="block w-full bg-current"
        style={{ aspectRatio: ratio, maskImage: `url("${url}")`, maskSize: "contain", maskRepeat: "no-repeat", maskPosition: "center" }}
      />
    </div>
  );
}

const panelLayouts: Record<PanelLayout, string> = {
  side: sidePanel,
  featured: "h-32 px-6 py-5 md:h-36",
  more: "h-44 px-5 py-4 lg:h-48",
};

/** The darker band that holds a logo, mark, drawing or photo. */
function Panel({ name, layout, className, children }: { name: string; layout: PanelLayout; className: string; children: ReactNode }) {
  return (
    <div
      data-testid={`${name}-card-panel`}
      className={`relative flex shrink-0 items-center justify-center overflow-hidden ${panelLayouts[layout]} ${className}`}
    >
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

/**
 * The cases in their confirmed order. The first tag is the single label shown on home page cards;
 * the Work page shows every tag. Titles and contribution lines are shared by both layouts.
 */
const cases = [
  {
    name: "linas",
    to: "/work/linas-matkasse-growth-strategy",
    tone: tones.neon,
    panel: panelTint,
    tags: ["Product Growth Strategy", "Retention", "Subscription e-commerce", "Hyper Island", "2026"],
    title: "Growth strategy for Linas Matkasse",
    role: "A 2027 growth plan for a Swedish meal kit company, built on getting new customers through their first six weeks.",
    visual: () => <CardLogo url={linasLogo.url} name="linas" ratio="1342 / 456" className="w-44 lg:w-52" />,
  },
  {
    name: "sl",
    to: "/work/sl-app-strategy",
    tone: tones.cobalt,
    panel: "bg-personal-ink/25",
    tags: ["Feature strategy", "Adoption", "Retention", "Public transport", "Hyper Island", "2026"],
    title: "Feature strategy for the SL app",
    role: "Planned the work and facilitated the team from data to decision.",
    visual: () => <CardLogo url={slLogo.url} name="sl" ratio="210 / 171" className="w-20" />,
  },
  {
    name: "data-quality",
    to: "/work/data-quality-migration",
    tone: tones.gray,
    panel: panelTint,
    tags: ["Product delivery", "Professional", "Shipped", "2022–2024"],
    title: "Sizing an unknown risk before a fixed go-live",
    role: "Owned the data quality dashboard and drove the remediation team.",
    visual: () => <DataQualityMark />,
  },
  {
    name: "spotify",
    to: "/work/spotify-feature-prioritisation",
    tone: tones.gray,
    panel: panelTint,
    tags: ["Feature prioritisation", "Hyper Island", "Recommendation", "2026"],
    title: "Testing value before building: which Spotify features first?",
    role: "Wrote the interview guide and ran about five of the 12 interviews.",
    visual: () => <CardLogo url={spotifyLogo.url} name="spotify" ratio="3432 / 940" className="w-32 lg:w-40" />,
  },
  {
    name: "femea",
    to: "/work/femea",
    tone: tones.gray,
    panel: panelTint,
    tags: ["Build and test", "Hyper Island", "Prototype", "2026"],
    title: "Guiding women to the right preventive health check",
    role: "Owned the Public route in the three-lane navigator.",
    visual: () => <FemeaMark />,
  },
  {
    name: "salmagen",
    to: "/work/salmagen",
    tone: tones.gray,
    panel: panelTint,
    tags: ["Product design", "Bachelor thesis", "Prototype", "2018"],
    title: "When the user can't think straight, remove the wrong choice",
    role: "Developed the Sälmagen rescue vest within the NIX team.",
    visual: (layout: PanelLayout) => (
      <img
        src={salmagenConcept.url}
        alt="Concept drawing of the Sälmagen rescue vest with its yellow rescue line and hook"
        width={838}
        height={1188}
        loading="lazy"
        className={`w-auto max-w-full object-contain mix-blend-multiply ${layout === "side" ? "max-h-56 sm:max-h-40" : "max-h-full"}`}
      />
    ),
  },
  {
    name: "tedxfika",
    to: "/work/tedxfika",
    tone: tones.gray,
    panel: "bg-personal-dark",
    sidePanel: "aspect-[16/10] sm:aspect-auto",
    tags: ["Concept sprint", "Hyper Island", "Concept", "2026"],
    title: "Keeping a 700-person audience engaged between events",
    role: "Planned the sprint and facilitated our concept decisions.",
    visual: () => (
      <img
        src={tedxTeam.url}
        alt="The Hyper Island team holding large TEDx letters"
        width={657}
        height={588}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-[50%_35%]"
      />
    ),
  },
  {
    name: "bank",
    to: "/work/bank-data-platform",
    tone: tones.gray,
    panel: panelTint,
    tags: ["Product delivery", "Professional", "Delivered", "2025–2026"],
    title: "Turning a set roadmap into clear delivery",
    role: "Gathered needs from analytics and AI teams, wrote requirements and framed priorities by business value.",
    visual: (layout: PanelLayout) => layout === "more" ? (
      <img
        src={bankOffice.url}
        alt="Illustrative colleagues chatting over coffee in a sunny Scandinavian office courtyard, AI-generated, not the client’s premises or employees"
        width={1448}
        height={1086}
        loading="lazy"
        className="absolute inset-0 size-full object-cover object-[50%_75%]"
      />
    ) : <BankPlatformVisual />,
  },
] as const;

const featuredCases = cases.slice(0, 4);
const moreCases = cases.slice(4);

const homeSection = "scroll-mt-24 px-3 md:px-8";

/** Home page, section 01: the four lead cases, two per row from tablet width. */
export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="featured-work-title" className={`${homeSection} mt-4 md:mt-8`}>
      <ChapterHeader number="01" title="Featured work" note="Four cases" titleId="featured-work-title" />
      <div data-testid="featured-grid" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3.5">
        {featuredCases.map((item) => (
          <Link key={item.name} to={item.to} className={`${stackedBase} ${item.tone}`}>
            <Panel name={item.name} layout="featured" className={item.panel}>
              {item.visual("featured")}
            </Panel>
            <div className="flex min-w-0 flex-1 flex-col gap-3 p-5 md:p-6">
              <CardTop tags={item.tags.slice(0, 1)} />
              <div>
                <h3 className="text-[1.375rem] font-semibold leading-[1.15] tracking-[-0.025em] text-balance lg:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-md text-[0.8125rem] leading-relaxed opacity-80">{item.role}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Home page, section 02: four lighter cards with a taller picture area. */
export function MoreWork() {
  return (
    <section aria-labelledby="more-work-title" className={`${homeSection} mt-16 md:mt-24`}>
      <ChapterHeader number="02" title="More work and prototypes" note="Four cases" titleId="more-work-title" />
      <div data-testid="more-grid" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-3.5">
        {moreCases.map((item) => (
          <Link key={item.name} to={item.to} className={`${stackedBase} ${item.tone}`}>
            <Panel name={item.name} layout="more" className={item.panel}>
              {item.visual("more")}
            </Panel>
            <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 text-personal-muted">
                <p className="text-[0.6875rem] font-medium uppercase tracking-[0.1em]">{item.tags[0]}</p>
                <Arrow />
              </div>
              <h3 className="text-lg font-semibold leading-tight tracking-[-0.02em] text-balance">{item.title}</h3>
              <p className="text-[0.8125rem] leading-relaxed text-personal-muted">{item.role}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** Work page: all eight cases, one full-width row each. */
export function HomeMasonry({ heading = "Selected work" }: { heading?: string }) {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="scroll-mt-24 px-3 md:px-6">
      <div className="flex items-baseline justify-between gap-6 px-2 pb-5 md:px-2">
        <h2 id="selected-work-title" className="identity-eyebrow text-2xl font-semibold tracking-[-0.025em] md:text-3xl">
          {heading}
        </h2>
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">Eight cases</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {cases.map((item) => (
          <Link key={item.name} to={item.to} className={`${cardBase} ${item.tone}`}>
            <Panel
              name={item.name}
              layout="side"
              className={"sidePanel" in item ? `${item.sidePanel} ${item.panel}` : item.panel}
            >
              {item.visual("side")}
            </Panel>
            <div className={cardContent}>
              <CardTop tags={item.tags} />
              <div>
                <h3 className={cardTitle}>{item.title}</h3>
                <Role>{item.role}</Role>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
