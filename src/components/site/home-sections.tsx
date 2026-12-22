import { Link } from "@tanstack/react-router";
import sebastianPortrait from "@/assets/sebastian-bouvier.png.asset.json";

const beliefs = [
  {
    statement: "Start with the person, not the request.",
    note: "What someone asks for is rarely the whole story.",
  },
  {
    statement: "Name the real problem before anyone designs anything.",
    note: "Most wasted work starts with a fuzzy problem.",
  },
  {
    statement: "Find the assumption that could sink it, and test that first.",
    note: null,
  },
  {
    statement: "Evidence only matters if it ends in a decision.",
    note: null,
  },
];

const interests = ["Product discovery", "Data & AI", "Consumer products", "Strategy", "Stockholm"];

export function ApproachSection() {
  return (
    <section id="approach" className="mt-3 scroll-mt-6 px-3 md:px-6">
      <div className="rounded-2xl bg-personal-dark px-5 py-14 text-personal-paper md:px-10 md:py-20">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-[clamp(2.5rem,4.7vw,4rem)] font-semibold leading-[0.95] tracking-[-0.065em]">How I like to work.</h2>
          <p className="max-w-sm text-sm leading-relaxed text-personal-paper/75">
            I&apos;m most energised when a team is still figuring out what matters, and can turn uncertainty into a direction worth pursuing.
          </p>
        </div>
        <ol className="mt-12 md:mt-16">
          {beliefs.map((belief, index) => (
            <li
              key={belief.statement}
              className="grid gap-x-8 gap-y-3 border-t border-personal-paper/15 py-7 md:grid-cols-[4rem_minmax(0,1fr)] md:py-9"
            >
              <span className="flex items-center gap-2.5 self-start text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-personal-paper/75 md:pt-3">
                <span
                  aria-hidden="true"
                  className={`size-[9px] rounded-full ${index === beliefs.length - 1 ? "bg-personal-coral" : "bg-personal-paper/60"}`}
                />
                0{index + 1}
              </span>
              <div>
                <h3 className="max-w-4xl font-display text-[clamp(1.75rem,3.6vw,3.25rem)] italic leading-[1.06] tracking-[-0.02em]">
                  {belief.statement}
                </h3>
                {belief.note ? (
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-personal-paper/75">{belief.note}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section id="about" aria-labelledby="about-preview-title" className="mx-3 scroll-mt-6 px-2 py-16 md:mx-8 md:px-0 md:py-28">
      <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div className="relative overflow-hidden rounded-2xl bg-personal-dark">
          <img
            src={sebastianPortrait.url}
            alt="Sebastian Bouvier"
            width={1254}
            height={1254}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover object-top opacity-90 md:aspect-[4/5]"
          />
          <span className="absolute bottom-4 left-4 rounded-full border border-personal-paper/60 px-3 py-1.5 text-[0.625rem] text-personal-paper">
            Stockholm · Curious about the world
          </span>
        </div>
        <div>
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-personal-muted">Beyond the job title</p>
          <h2 id="about-preview-title" className="mt-5 max-w-2xl text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[0.98] tracking-[-0.06em]">
            Interested in people, products and how things work.
          </h2>
          <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-personal-muted">
            <p>
              My path has taken me from customer-facing work at SAVR to consulting across data and AI, and into product ownership. Across those roles, I&apos;ve enjoyed working between business, technology and users, especially when the problem isn&apos;t obvious yet.
            </p>
            <p>
              I&apos;m now studying Product Management at Hyper Island to deepen my craft in discovery, product strategy and building products that people value.
            </p>
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Areas of interest">
            {interests.map((interest) => (
              <li key={interest} className="rounded-full border border-personal-line px-3 py-2 text-[0.625rem]">{interest}</li>
            ))}
          </ul>
          <Link
            to="/about"
            className="mt-7 inline-flex rounded-full bg-personal-ink px-4 py-2.5 text-xs font-medium text-personal-paper transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt"
          >
            A little more about me <span aria-hidden="true" className="ml-2">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
