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

type CaseDestination =
  | "/portfolio/sl-app-strategy"
  | "/portfolio/femea"
  | "/portfolio/data-quality-migration"
  | "/portfolio/spotify-feature-prioritisation"
  | "/portfolio/salmagen"
  | "/portfolio/tedxfika";

type CaseCard = {
  to: CaseDestination;
  tag: string;
  title: string;
  meta: string;
  surface: string;
  height: string;
};

const cases: CaseCard[] = [
  {
    to: "/portfolio/sl-app-strategy",
    tag: "Strategy · Hyper Island",
    title: "Cutting SL's sales costs by moving riders from shops to the app",
    meta: "Segmentation · Prioritisation · Gated roadmap",
    surface: "bg-personal-cobalt text-personal-paper",
    height: "md:min-h-[19rem]",
  },
  {
    to: "/portfolio/femea",
    tag: "Build and test · Femea",
    title: "Guiding women to the right preventive health check",
    meta: "Three build-and-test loops · November 2026",
    surface: "border border-personal-line/70 bg-personal-soft text-personal-ink",
    height: "md:min-h-[19rem]",
  },
  {
    to: "/portfolio/data-quality-migration",
    tag: "Delivery · Data quality",
    title: "Sizing an unknown risk before a fixed go-live",
    meta: "10-person remediation team · 2022 to 2024",
    surface: "bg-personal-butter text-personal-ink",
    height: "md:min-h-[19rem]",
  },
  {
    to: "/portfolio/spotify-feature-prioritisation",
    tag: "Discovery · Spotify",
    title: "Testing value before building: which Spotify features first?",
    meta: "Research · Evidence-based prioritisation",
    surface: "bg-personal-dark text-personal-paper",
    height: "md:min-h-[16rem]",
  },
  {
    to: "/portfolio/salmagen",
    tag: "Discovery and design · Sälmagen",
    title: "When the user can't think straight, remove the wrong choice",
    meta: "University thesis · 2018",
    surface: "border border-personal-line/70 bg-personal-pale text-personal-ink",
    height: "md:min-h-[16rem]",
  },
  {
    to: "/portfolio/tedxfika",
    tag: "Concept · TEDxFika",
    title: "Keeping a 700-person audience engaged between events",
    meta: "Hyper Island sprint · September 2026",
    surface: "border border-personal-line/70 bg-personal-soft text-personal-ink",
    height: "md:min-h-[16rem]",
  },
];

export function HomeMasonry() {
  return (
    <section id="work" aria-labelledby="selected-work-title" className="scroll-mt-6 px-3 md:px-6">
      <h2 id="selected-work-title" className="sr-only">Selected work</h2>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {cases.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`group flex min-h-[16rem] flex-col justify-between gap-12 rounded-2xl p-5 ${item.height} ${item.surface} ${cardMotion} ${cardFocus}`}
          >
            <div className="flex items-start justify-between gap-4">
              <Tag>{item.tag}</Tag>
              <span aria-hidden="true" className="text-xl leading-none motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </div>
            <div>
              <h3 className="max-w-lg text-[clamp(1.5rem,2.4vw,2.15rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
                {item.title}
              </h3>
              <p className="mt-4 text-[0.6875rem] font-medium uppercase tracking-[0.09em]">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
