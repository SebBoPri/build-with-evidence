import { createFileRoute } from "@tanstack/react-router";
import { FemeaCase } from "@/components/cases/femea";

const title = "Guiding women to the right preventive health check | Sebastian Bouvier";
const description = "How user testing changed Femea from a preventive health awareness tool into a three-lane navigator. A Hyper Island build-and-test case by Sebastian Bouvier.";
const url = "https://slipstreamlabs.se/work/femea";

export const Route = createFileRoute("/work/femea")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: FemeaCase,
});
