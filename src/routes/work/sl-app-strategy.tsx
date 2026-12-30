import { createFileRoute } from "@tanstack/react-router";

import { SlAppStrategyCase } from "@/components/cases/sl-app-strategy";
const title = "Feature strategy for the SL app | Sebastian";
const description = "How a team of four used app, sales and survey data to shape an 18-month product strategy for a regional public transport app. Hyper Island, 2026.";
export const Route = createFileRoute("/work/sl-app-strategy")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://slipstreamlabs.se/work/sl-app-strategy" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://slipstreamlabs.se/work/sl-app-strategy" }],
  }),
  component: SlAppStrategyCase,
});
