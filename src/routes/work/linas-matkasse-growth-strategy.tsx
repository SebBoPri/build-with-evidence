import { createFileRoute } from "@tanstack/react-router";
import { LinasMatkasseGrowthStrategyCase } from "@/components/cases/linas-matkasse-growth-strategy";

const title = "Growth strategy for Linas Matkasse | Sebastian Bouvier";
const description = "A 2027 growth plan for a Swedish meal kit company, built on getting new customers through their first six weeks.";
const url = "https://slipstreamlabs.se/work/linas-matkasse-growth-strategy";

export const Route = createFileRoute("/work/linas-matkasse-growth-strategy")({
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
  component: LinasMatkasseGrowthStrategyCase,
});
