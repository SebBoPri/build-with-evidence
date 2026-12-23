import { createFileRoute } from "@tanstack/react-router";
import sebastianPortrait from "@/assets/sebastian-bouvier.png.asset.json";
import { PersonalContact, PersonalShell } from "@/components/site/personal-shell";

const title = "About | Sebastian Bouvier";
const description =
  "Sebastian Bouvier's path from customer-facing work and IT transformation into product discovery, strategy and product management in Stockholm.";

const history = [
  {
    period: "Before consulting",
    title: "Customer-facing work at SAVR",
    text: "Close to customers and their questions, before moving into data, technology and transformation work.",
  },
  {
    period: "Five years",
    title: "Consulting in data and IT transformation",
    text: "Worked as a Product Owner and Scrum Master, turning vague problems into prioritised work and helping a system migration reach a clean go-live.",
  },
  {
    period: "Now",
    title: "Product Management at Hyper Island",
    text: "Deepening the discovery side: understanding users, testing assumptions and deciding what is worth building.",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "https://slipstreamlabs.se/about" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
    ],
    links: [{ rel: "canonical", href: "https://slipstreamlabs.se/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PersonalShell>
      <section className="grid gap-10 px-5 pb-14 pt-12 md:grid-cols-[minmax(0,1fr)_auto] md:px-8 md:pb-20 md:pt-16">
        <div>
          <p className="identity-eyebrow text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">About · Stockholm</p>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            Five years on the delivery side. <span className="ml-1 font-display font-normal italic text-personal-cobalt">Now building the discovery side.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-personal-muted md:text-lg">
            I&apos;m Sebastian, a product-minded generalist who enjoys working between business, technology and users, especially when the problem is not obvious yet.
          </p>
        </div>
        <figure className="identity-portrait w-fit self-start">
          <img
            src={sebastianPortrait.url}
            alt="Sebastian Bouvier"
            width={1254}
            height={1254}
            fetchPriority="high"
            className="aspect-[4/5] w-32 rounded-xl object-cover object-top md:w-52"
          />
        </figure>
      </section>

      <section aria-labelledby="path-title" className="px-5 py-4 md:px-8">
        <div className="grid gap-8 border-t border-personal-line pt-8 md:grid-cols-[0.65fr_1.35fr] md:gap-16 md:pt-10">
          <div>
            <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">My path</p>
            <h2 id="path-title" className="mt-4 text-3xl font-semibold tracking-[-0.025em]">From delivery into discovery.</h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-personal-muted">
              MSc in Design and Product Development from Linköping University.
            </p>
          </div>
          <ol>
            {history.map((item) => (
              <li key={item.period} className="grid gap-3 border-b border-personal-line py-6 first:pt-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-personal-cobalt">{item.period}</p>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.025em]">{item.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-personal-muted">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="px-5 py-14 md:px-8 md:py-20">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">What I bring</p>
        <h2 id="focus-title" className="mt-4 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
          Delivery experience, with a growing discovery practice.
        </h2>
        <dl className="mt-9 grid gap-6 border-t border-personal-line pt-7 md:grid-cols-3">
          <div>
            <dt className="font-display text-2xl italic">Product ownership</dt>
            <dd className="mt-3 text-sm leading-relaxed text-personal-muted">Prioritising work, aligning stakeholders and keeping delivery moving.</dd>
          </div>
          <div>
            <dt className="font-display text-2xl italic">Discovery and strategy</dt>
            <dd className="mt-3 text-sm leading-relaxed text-personal-muted">Understanding the problem, comparing evidence and making the choices explicit.</dd>
          </div>
          <div>
            <dt className="font-display text-2xl italic">Building and testing</dt>
            <dd className="mt-3 text-sm leading-relaxed text-personal-muted">Using prototypes and user testing to learn what deserves another iteration.</dd>
          </div>
        </dl>
        <p className="mt-10 max-w-2xl border-l-2 border-personal-coral pl-5 text-base leading-relaxed text-personal-ink">
          Open to Associate PM, Product Owner and venture studio roles in Stockholm.
        </p>
      </section>

      <PersonalContact />
    </PersonalShell>
  );
}
