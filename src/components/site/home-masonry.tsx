import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

const cardFocus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt";
const cardMotion =
  "motion-safe:transition-[transform,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_10px_24px_rgba(32,35,43,0.09)] motion-reduce:transition-none";

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex w-fit rounded-full border border-current px-2.5 py-1 text-[0.5625rem] font-medium leading-none">
      {children}
    </span>
  );
}

function Tile({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <article className={`mb-3 flex break-inside-avoid flex-col justify-between gap-8 overflow-hidden rounded-2xl p-5 ${className}`}>
      {children}
    </article>
  );
}

type CaseDestination =
  | "/portfolio/sl-app-strategy"
  | "/portfolio/femea"
  | "/portfolio/data-quality-migration"
  | "/portfolio/spotify-feature-prioritisation"
  | "/portfolio/salmagen"
  | "/portfolio/tedxfika";

function CaseTile({
  to,
  tag,
  title,
  meta,
  className,
  children,
}: {
  to: CaseDestination;
  tag: string;
  title: string;
  meta: string;
  className: string;
  children?: ReactNode;
}) {
  return (
    <Link
      to={to}
      className={`group mb-3 flex break-inside-avoid flex-col justify-between gap-8 overflow-hidden rounded-2xl p-5 ${cardMotion} ${cardFocus} ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <Tag>{tag}</Tag>
        <span aria-hidden="true" className="text-xl leading-none motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
      </div>
      {children}
      <div className="relative z-10">
        <h2 className="max-w-lg text-[clamp(1.5rem,2.4vw,2.15rem)] font-semibold leading-[1.02] tracking-[-0.06em]">
          {title}
        </h2>
        <p className="mt-3 text-[0.6875rem] font-medium uppercase tracking-[0.09em]">{meta}</p>
      </div>
    </Link>
  );
}

const bars = [
  ["h-[34%]", "bg-personal-cobalt"],
  ["h-[58%]", "bg-personal-cobalt"],
  ["h-[42%]", "bg-personal-coral"],
  ["h-[84%]", "bg-personal-cobalt"],
  ["h-[66%]", "bg-personal-cobalt"],
  ["h-full", "bg-personal-coral"],
  ["h-[54%]", "bg-personal-cobalt"],
  ["h-[76%]", "bg-personal-cobalt"],
] as const;

export function HomeMasonry() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="scroll-mt-6 px-3 md:px-6">
      <h2 id="selected-work-title" className="sr-only">Selected work and personal notes</h2>
      <div className="columns-1 gap-3 md:columns-2 xl:columns-3">
        <Link
          to="/about"
          className={`mb-3 flex min-h-[11rem] break-inside-avoid flex-col justify-between gap-7 rounded-2xl bg-personal-soft p-5 text-personal-ink ${cardMotion} ${cardFocus}`}
        >
          <Tag>A bit about me</Tag>
          <div>
            <h2 className="max-w-sm text-3xl font-semibold leading-[1.02] tracking-[-0.06em]">
              Curious by nature.<br />Product-minded by choice.
            </h2>
            <p className="mt-4 text-xs text-personal-muted">Stockholm, Sweden · Currently at Hyper Island</p>
          </div>
        </Link>

        <CaseTile
          to="/portfolio/sl-app-strategy"
          tag="Strategy · Hyper Island"
          title="Cutting SL's sales costs by moving riders from shops to the app"
          meta="Segmentation · Prioritisation · Gated roadmap"
          className="min-h-[22rem] bg-personal-cobalt text-personal-paper"
        >
          <div className="grid grid-cols-2 gap-2" aria-hidden="true">
            <div className="rounded-xl border border-personal-paper/30 p-3">
              <span className="block text-3xl font-semibold tracking-[-0.07em]">53%</span>
              <span className="mt-1 block text-[0.625rem] opacity-70">daily riders</span>
            </div>
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-personal-paper/30 p-3">
              <span className="rounded-sm bg-personal-paper/80" />
              <span className="rounded-sm bg-personal-paper/25" />
              <span className="rounded-sm bg-personal-paper/25" />
              <span className="rounded-sm bg-personal-coral" />
            </div>
          </div>
        </CaseTile>

        <CaseTile
          to="/portfolio/data-quality-migration"
          tag="Delivery · Data quality"
          title="Sizing an unknown risk before a fixed go-live"
          meta="10-person remediation team · 2022 to 2024"
          className="min-h-[20rem] bg-personal-butter text-personal-ink"
        >
          <div>
            <div className="flex h-24 items-end gap-1.5" aria-hidden="true">
              {bars.map(([height, colour], index) => (
                <span key={index} className={`flex-1 rounded-sm ${height} ${colour}`} />
              ))}
            </div>
            <div className="mt-5 flex items-baseline gap-2">
              <strong className="text-4xl font-semibold tracking-[-0.07em]">8,000+</strong>
              <span className="text-[0.6875rem] opacity-70">issues resolved before go-live</span>
            </div>
          </div>
        </CaseTile>

        <Tile className="min-h-[12.5rem] bg-personal-dark text-personal-paper">
          <Tag>A thought</Tag>
          <div>
            <h2 className="max-w-sm text-3xl font-semibold leading-[1.03] tracking-[-0.06em]">Good questions are a competitive advantage.</h2>
            <p className="mt-4 text-xs text-personal-paper/65">Especially before the team starts building.</p>
          </div>
        </Tile>

        <CaseTile
          to="/portfolio/femea"
          tag="Build and test · Femea"
          title="Guiding women to the right preventive health check"
          meta="Three build-and-test loops · November 2026"
          className="min-h-[23rem] bg-personal-coral text-personal-ink"
        >
          <div className="grid grid-cols-3 gap-2" aria-hidden="true">
            {["Comes to you", "Ask your vårdcentral", "Do it yourself"].map((lane, index) => (
              <div key={lane} className="min-h-24 rounded-xl border border-personal-ink/25 bg-personal-paper/20 p-2.5">
                <span className="text-[0.625rem] opacity-60">0{index + 1}</span>
                <span className="mt-5 block text-[0.6875rem] font-medium leading-tight">{lane}</span>
              </div>
            ))}
          </div>
        </CaseTile>

        <Tile className="relative min-h-[15rem] bg-personal-soft text-personal-ink">
          <Tag>My approach</Tag>
          <h2 className="relative z-10 max-w-sm text-3xl font-semibold leading-[1.03] tracking-[-0.06em]">Find the right problem before building the solution.</h2>
          <span aria-hidden="true" className="absolute bottom-0 right-5 font-display text-8xl italic text-personal-cobalt">↗</span>
        </Tile>

        <CaseTile
          to="/portfolio/spotify-feature-prioritisation"
          tag="Discovery · Spotify"
          title="Testing value before building: which Spotify features first?"
          meta="Research · Evidence-based prioritisation"
          className="min-h-[21rem] bg-personal-dark text-personal-paper"
        >
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-personal-paper/10 p-4">
              <strong className="block text-4xl font-semibold tracking-[-0.07em]">12</strong>
              <span className="mt-1 block text-[0.6875rem] text-personal-paper/65">interviews</span>
            </div>
            <div className="rounded-xl bg-personal-paper/10 p-4">
              <strong className="block text-4xl font-semibold tracking-[-0.07em]">29</strong>
              <span className="mt-1 block text-[0.6875rem] text-personal-paper/65">survey responses</span>
            </div>
          </div>
        </CaseTile>

        <Tile className="min-h-[15rem] bg-personal-pale text-personal-ink">
          <Tag>Perspective</Tag>
          <div>
            <h2 className="max-w-md font-display text-3xl leading-[1.08] tracking-[-0.035em]">Technology is interesting. What people do with it is more interesting.</h2>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-personal-muted">I&apos;m drawn to products that solve real problems and earn a place in people&apos;s lives.</p>
          </div>
        </Tile>

        <CaseTile
          to="/portfolio/salmagen"
          tag="Discovery and design · Sälmagen"
          title="When the user can't think straight, remove the wrong choice"
          meta="University thesis · 2018"
          className="min-h-[19rem] bg-personal-sage text-personal-ink"
        >
          <svg viewBox="0 0 240 90" className="w-full text-personal-cobalt" fill="none" aria-hidden="true">
            <path d="M8 64 C48 16 88 18 121 51 C147 77 184 70 231 25" stroke="currentColor" strokeWidth="2" />
            <path d="M8 73 C50 27 84 29 115 59 C147 88 189 79 231 37" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" opacity=".55" />
            <circle cx="121" cy="51" r="7" fill="currentColor" />
          </svg>
        </CaseTile>

        <Tile className="min-h-[12.5rem] bg-personal-coral text-personal-ink">
          <Tag>Outside work</Tag>
          <div>
            <h2 className="max-w-sm text-3xl font-semibold leading-[1.03] tracking-[-0.06em]">Usually looking for the next adventure.</h2>
            <p className="mt-4 text-xs">Surfing · White-water kayaking · Training · Exploring</p>
          </div>
        </Tile>

        <CaseTile
          to="/portfolio/tedxfika"
          tag="Concept · TEDxFika"
          title="Keeping a 700-person audience engaged between events"
          meta="Hyper Island sprint · September 2026"
          className="min-h-[19rem] bg-personal-butter text-personal-ink"
        >
          <div className="rounded-xl border border-personal-ink/20 p-4">
            <span className="text-[0.625rem] uppercase tracking-[0.12em] opacity-60">Chosen concept</span>
            <p className="mt-3 text-xl font-semibold leading-tight tracking-[-0.04em]">One talk, one question, one room.</p>
          </div>
        </CaseTile>

        <Tile className="min-h-[10.5rem] bg-personal-pale text-personal-ink">
          <Tag>A small obsession</Tag>
          <h2 className="max-w-xs text-3xl font-semibold leading-[1.03] tracking-[-0.06em] text-personal-cobalt">Making complicated things feel simple.</h2>
        </Tile>
      </div>
    </section>
  );
}
