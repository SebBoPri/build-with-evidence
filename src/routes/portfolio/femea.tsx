import { createFileRoute } from "@tanstack/react-router";
import { FemeaCase } from "@/components/cases/femea";

const title = "Guiding women to the right preventive health check | Sebastian Bouvier";
const description = "How user testing changed Femea from a preventive health awareness tool into a three-lane navigator. A Hyper Island build-and-test case by Sebastian Bouvier.";

export const Route = createFileRoute("/portfolio/femea")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "https://slipstreamlabs.se/portfolio/femea" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://slipstreamlabs.se/portfolio/femea" }],
  }),
  component: FemeaCase,
});