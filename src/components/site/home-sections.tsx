import { Link } from "@tanstack/react-router";
import { ChapterHeader } from "@/components/site/personal-shell";

const facts = [
  { value: "5 years", label: "Consulting in data and IT transformation" },
  { value: "MSc", label: "Design and Product Development, Linköping University" },
  { value: "2026–", label: "Product Manager programme, Hyper Island" },
];

export function AboutPreview() {
  return (
    <section
      id="about"
      aria-labelledby="about-preview-title"
      className="mt-20 scroll-mt-[4.5rem] bg-personal-pale px-3 pb-14 pt-6 md:mt-28 md:scroll-mt-[5.125rem] md:px-8 md:pb-20 md:pt-7"
    >
      <ChapterHeader number="02" title="Background" note="About me" rule={false} />
      <div className="grid gap-8 pt-2 md:grid-cols-[0.85fr_1.15fr] md:gap-16 md:pt-4">
        <div>
          <h2 id="about-preview-title" className="max-w-xl text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
            Five years on the delivery side. Now building the discovery side.
          </h2>
        </div>
        <div>
          <div className="max-w-2xl space-y-4 text-base leading-relaxed text-personal-muted">
            <p>
              My path has taken me from customer-facing work at SAVR to consulting across data and AI, and into product ownership. Across those roles, I&apos;ve enjoyed working between business, technology and users, especially when the problem isn&apos;t obvious yet.
            </p>
            <p>
              I&apos;m now studying Product Management at Hyper Island to deepen my craft in discovery, product strategy and building products that people value.
            </p>
          </div>
          <Link
            to="/about"
            className="mt-7 inline-flex min-h-11 items-center rounded-full border border-personal-ink/20 px-5 py-2.5 text-xs font-medium transition-colors hover:border-personal-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt"
          >
            More about my background <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>
      <dl className="mt-12 grid gap-x-8 gap-y-7 border-t border-personal-ink/15 pt-7 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.value}>
            <dt className="font-display text-2xl text-personal-cobalt">{fact.value}</dt>
            <dd className="mt-2 max-w-xs text-sm leading-relaxed text-personal-muted">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
