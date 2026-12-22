import { Link } from "@tanstack/react-router";

const beliefs = [
  "Start with the person, not the request.",
  "Name the real problem before anyone designs anything.",
  "Find the assumption that could sink it, and test that first.",
  "Evidence only matters if it ends in a decision.",
];

const facts = [
  { value: "5 years", label: "Consulting in data and IT transformation" },
  { value: "MSc", label: "Design and Product Development, Linköping University" },
  { value: "2026–", label: "Product Manager programme, Hyper Island" },
];

export function ApproachSection() {
  return (
    <section id="approach" className="mt-3 scroll-mt-6 px-3 md:px-6">
      <div className="rounded-2xl bg-personal-dark px-5 py-10 text-personal-paper md:px-10 md:py-14">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-[clamp(2.25rem,3.8vw,3.25rem)] font-semibold leading-[0.98] tracking-[-0.055em]">How I like to work.</h2>
          <p className="max-w-sm text-sm leading-relaxed text-personal-paper/75">
            I&apos;m most energised when a team is still figuring out what matters, and can turn uncertainty into a direction worth pursuing.
          </p>
        </div>
        <ol className="mt-8 md:mt-10">
          {beliefs.map((statement, index) => (
            <li
              key={statement}
              className="grid gap-x-6 gap-y-2 border-t border-personal-paper/15 py-5 md:grid-cols-[3rem_minmax(0,1fr)] md:py-6"
            >
              <span className="flex items-center gap-2.5 self-start text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-personal-paper/75 md:pt-1.5">
                <span
                  aria-hidden="true"
                  className={`size-[8px] rounded-full ${index === beliefs.length - 1 ? "bg-personal-coral" : "bg-personal-paper/60"}`}
                />
                0{index + 1}
              </span>
              <h3 className="max-w-4xl font-display text-[clamp(1.45rem,2.5vw,2.2rem)] italic leading-[1.12] tracking-[-0.015em]">
                {statement}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-preview-title" className="mx-3 scroll-mt-6 px-2 py-14 md:mx-8 md:px-0 md:py-20">
      <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div>
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">Background</p>
          <h2 id="about-preview-title" className="mt-5 max-w-xl text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1] tracking-[-0.05em]">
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
            className="mt-7 inline-flex min-h-11 items-center rounded-full border border-personal-line px-5 py-2.5 text-xs font-medium transition-colors hover:border-personal-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt"
          >
            More about my background <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>
      <dl className="mt-12 grid gap-x-8 gap-y-7 border-t border-personal-line pt-7 sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.value}>
            <dt className="font-display text-2xl italic text-personal-ink">{fact.value}</dt>
            <dd className="mt-2 max-w-xs text-sm leading-relaxed text-personal-muted">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
