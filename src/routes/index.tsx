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
      <section className="grid gap-7 *:min-w-0 px-5 pb-10 pt-10 md:grid-cols-[1.08fr_0.92fr] md:items-end md:px-8 md:pb-12 md:pt-14">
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
        <div className="max-w-md md:justify-self-end">
          <div className="flex items-start gap-4">
            <img
              src={sebastianPortrait.url}
              alt="Sebastian Bouvier"
              width={1254}
              height={1254}
              fetchPriority="high"
              className="mt-1 size-16 shrink-0 -rotate-3 rounded-2xl object-cover object-top ring-1 ring-personal-line md:size-20"
            />
            <p className="min-w-0 text-base leading-relaxed tracking-[-0.02em] text-personal-ink/75">
              I&apos;m Sebastian, a product-minded generalist with a background in data, technology and business. I enjoy getting close to problems, connecting the dots and helping turn good questions into better products.
            </p>
          </div>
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
