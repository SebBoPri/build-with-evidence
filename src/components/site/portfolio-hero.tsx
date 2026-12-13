import { PORTFOLIO_EMAIL } from "@/components/site/site-variant";

const facts = [
  { value: "5 years", label: "Consulting in data and IT transformation" },
  { value: "MSc", label: "Design and Product Development, Linköping University" },
  { value: "2026–", label: "Product Manager programme, Hyper Island" },
];

const solid =
  "btn-solid inline-flex h-10 items-center bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90";
const outline =
  "inline-flex h-10 items-center border border-input px-4 text-xs font-medium text-foreground transition-colors hover:border-foreground";

/** Personal hero for the standalone portfolio. The consultancy Work page keeps its own statement. */
export function PortfolioHero() {
  return (
    <section>
      <div className="mx-auto w-full max-w-[84rem] px-6 pb-16 pt-24 md:px-10 md:pb-16 md:pt-16">
        <p className="fade-up text-[0.6875rem] font-bold uppercase tracking-[0.14em] text-foreground">Product · Stockholm</p>

        <h1 className="fade-up delay-1 mt-8 max-w-[44rem] font-display text-5xl leading-[1.05] tracking-tight text-foreground md:text-5xl">
          Five years on the delivery side. Now building the discovery side.
        </h1>

        <p className="fade-up delay-2 mt-6 max-w-[34rem] text-base font-light leading-relaxed text-muted-foreground">
          I spent five years as a consultant in IT transformation, working as a product owner and
          Scrum Master. I turned vague problems into prioritised work and helped get a system
          migration to a clean go-live. At Hyper Island I&rsquo;m now training in the part I find
          most interesting: understanding users, testing assumptions and deciding what&rsquo;s
          worth building.
        </p>

        <div className="fade-up delay-3 mt-8 flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <span className="label-mono">Open to</span>
          <span className="text-sm text-foreground md:text-base">
            Associate PM, Product Owner and venture studio roles in Stockholm.
          </span>
        </div>

        <div className="fade-up delay-3 mt-5 flex flex-wrap items-center gap-3">
          <a href="/Sebastian-Bouvier-CV.pdf" download className={solid}>
            Download CV (PDF)
          </a>
          <a
            href="https://www.linkedin.com/in/sebastian-bouvier/"
            target="_blank"
            rel="noreferrer"
            className={outline}
          >
            LinkedIn
          </a>
          <a href={`mailto:${PORTFOLIO_EMAIL}`} className={outline}>
            Email
          </a>
        </div>

        <dl className="fade-up delay-4 mt-10 grid gap-x-10 gap-y-8 border-t border-hairline pt-6 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.value}>
              <dt className="font-display text-3xl text-foreground">{fact.value}</dt>
              <dd className="mt-2 max-w-xs text-sm leading-snug text-muted-foreground">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
