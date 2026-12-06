import { createFileRoute } from "@tanstack/react-router";
import { SlAppStrategyCase } from "@/components/cases/sl-app-strategy";

const title = "Cutting SL's sales costs by moving riders from shops to the app | Sebastian Bouvier";
const description = "An 18-month product strategy for the SL app, written in a Hyper Island course on Strategic Product Management. The case and data are fictional.";

export const Route = createFileRoute("/portfolio/sl-app-strategy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://slipstreamlabs.se/portfolio/sl-app-strategy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://slipstreamlabs.se/work/sl-app-strategy" }],
  }),
  component: SlAppStrategyCase,
});
