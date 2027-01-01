import { createFileRoute } from "@tanstack/react-router";
import { PersonalContact, PersonalShell } from "@/components/site/personal-shell";
import { FeaturedWork, MoreWork } from "@/components/site/home-masonry";
import { AboutPreview } from "@/components/site/home-sections";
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
      <section className="flex flex-col gap-y-7 px-5 pb-10 pt-9 *:min-w-0 md:grid md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-12 md:gap-y-7 md:px-8 md:pb-12 md:pt-12 lg:pb-8 lg:pt-10">
        <div className="order-1 md:order-none md:col-start-1 md:row-start-1">
          <p className="identity-eyebrow text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">
            Product · Stockholm
          </p>
          <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6.2vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
            I like figuring out how things work.
            <span className="mt-2 block text-personal-cobalt">
              And making them better.
            </span>
          </h1>
        </div>

        <div className="order-2 max-w-xl md:order-none md:col-start-1 md:row-start-2 md:pt-2">
          <p className="text-base leading-relaxed tracking-[-0.015em] text-personal-ink/75 md:text-lg lg:text-base">
            I&apos;m Sebastian, a product-minded generalist with a background in data, technology and business. I enjoy getting close to problems, connecting the dots and helping turn good questions into better products.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a
              href="#work"
              className="identity-action inline-flex min-h-11 items-center rounded-full bg-personal-cobalt px-5 py-2.5 text-xs font-medium text-personal-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-personal-cobalt"
            >
              Explore selected work <span aria-hidden="true" className="ml-2">↘</span>
            </a>
            <p data-testid="availability" className="flex items-center gap-2 text-[0.8125rem] text-personal-muted">
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-personal-coral" />
              Open to Product Manager roles in Stockholm
            </p>
          </div>
        </div>

        <figure className="identity-portrait order-3 self-end md:order-none md:col-start-2 md:row-start-1 md:row-span-2 md:mr-2 md:self-center">
          <img
            src={sebastianPortrait.url}
            alt="Sebastian Bouvier"
            width={1254}
            height={1254}
            fetchPriority="high"
            className="aspect-[4/5] w-24 rounded-xl object-cover object-top sm:w-32 md:w-52 lg:w-48"
          />
        </figure>
      </section>

      <FeaturedWork />
      <MoreWork />
      <AboutPreview />
      <PersonalContact chapter={{ number: "04", note: "Get in touch" }} />
    </PersonalShell>
  );
}
