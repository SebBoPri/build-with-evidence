import { createFileRoute } from "@tanstack/react-router";
import { BankDataPlatformCase } from "@/components/cases/bank-data-platform";

const title = "Turning a set roadmap into clear delivery | Sebastian Bouvier";
const description = "Product Owner and Business Analyst work: gathering analytics and AI team needs, defining requirements and framing priorities by business value.";
const url = "https://slipstreamlabs.se/work/bank-data-platform";

export const Route = createFileRoute("/work/bank-data-platform")({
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
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: BankDataPlatformCase,
});