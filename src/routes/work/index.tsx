import { createFileRoute } from "@tanstack/react-router";
import { WorkIndex } from "@/components/cases/work-index";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work | Sebastian Bouvier" },
      {
        name: "description",
        content:
          "Selected product work by Sebastian Bouvier across strategy, discovery, delivery and design, with the problem, his contribution and what he would test next.",
      },
      { property: "og:title", content: "Work | Sebastian Bouvier" },
      {
        property: "og:description",
        content:
          "Selected product work by Sebastian Bouvier across strategy, discovery, delivery and design, with the problem, his contribution and what he would test next.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://slipstreamlabs.se/work" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Work | Sebastian Bouvier" },
    ],
    links: [{ rel: "canonical", href: "https://slipstreamlabs.se/work" }],
  }),

  component: WorkIndex,
});
