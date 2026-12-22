import { createFileRoute, Link } from "@tanstack/react-router";
import { PersonalContact, PersonalShell } from "@/components/site/personal-shell";
import { HomeMasonry } from "@/components/site/home-masonry";
import { AboutPreview, ApproachSection } from "@/components/site/home-sections";
import sebastianPortrait from "@/assets/sebastian-bouvier.png.asset.json";

const title = "Sebastian Bouvier | Product Portfolio";
const description =
  "Product portfolio by Sebastian Bouvier in Stockholm. Selected work across product discovery, strategy, delivery and building with users.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://slipstreamlabs.se/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
    ],
    links: [{ rel: "canonical", href: "https://slipstreamlabs.se/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Sebastian Bouvier",
          url: "https://slipstreamlabs.se/",
          description,
          email: "mailto:Sebastian.Bouvier.Lundqvist@gmail.com",
          sameAs: ["https://www.linkedin.com/in/sebastian-bouvier/"],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Stockholm",
            addressCountry: "SE",
          },
          knowsAbout: ["Product discovery", "Product strategy", "Product ownership", "Data and AI"],
        }),
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <PersonalShell>
      <section className="grid gap-x-10 gap-y-8 *:min-w-0 px-5 pb-12 pt-10 md:grid-cols-[minmax(0,1fr)_auto] md:px-8 md:pb-16 md:pt-14">
        <div>
          <p className="text-[0.625rem] font-semibold uppercase tracking-[0.16em] text-personal-muted">
            Independent mind · Product practice · Stockholm
          </p>
          <h1 className="mt-6 max-w-4xl text-[clamp(2.9rem,6.6vw,5.7rem)] font-semibold leading-[0.92] tracking-[-0.075em]">
            I like figuring out{" "}
            <span className="relative inline-block sm:whitespace-nowrap">
              how things work.
              <svg
                aria-hidden="true"
                viewBox="0 0 300 14"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.14em] left-0 h-[0.14em] w-full text-personal-coral"
              >
                <path
                  d="M3 9 C 50 2, 95 12, 150 6 S 250 3, 297 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
            <span className="mt-3 block font-display font-normal italic tracking-[-0.04em] text-personal-cobalt">
              And making them better.
            </span>
          </h1>
        </div>

        <figure className="relative flex items-end gap-4 md:row-span-2 md:block md:self-center md:pr-4 md:pt-2">
          <img
            src={sebastianPortrait.url}
            alt="Sebastian Bouvier"
            width={1254}
            height={1254}
            fetchPriority="high"
            className="aspect-[4/5] w-32 shrink-0 -rotate-2 rounded-2xl object-cover object-top ring-1 ring-personal-line sm:w-40 md:w-52 md:rotate-3 lg:w-72"
          />
          <figcaption className="flex items-center gap-2 pb-3 font-display text-lg italic text-personal-ink md:mt-5 md:justify-end md:pb-0 lg:text-xl">
            <svg aria-hidden="true" viewBox="0 0 44 30" className="h-6 w-9 shrink-0 text-personal-coral md:-scale-x-100 md:rotate-[70deg]">
              <path d="M42 26 C 26 26, 12 20, 5 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M3 15 L 5 5 L 14 9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Stockholm
          </figcaption>
        </figure>

        <div className="max-w-xl">
          <p className="text-base leading-relaxed tracking-[-0.02em] text-personal-ink/75 md:text-lg">
            I&apos;m Sebastian, a product-minded generalist with a background in data, technology and business. I enjoy getting close to problems, connecting the dots and helping turn good questions into better products.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <a
              href="#work"
              className="rounded-full bg-personal-ink px-4 py-2.5 text-xs font-medium text-personal-paper transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt"
            >
              Explore selected work <span aria-hidden="true">↘</span>
            </a>
            <Link
              to="/about"
              className="rounded-full border border-personal-line px-4 py-2.5 text-xs font-medium transition-colors hover:border-personal-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt"
            >
              A little about me
            </Link>
          </div>
        </div>
      </section>

      <HomeMasonry />
      <ApproachSection />
      <AboutPreview />
      <PersonalContact />
    </PersonalShell>
  );
}
