import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/salmagen")({
  beforeLoad: () => {
    throw redirect({ to: "/work/salmagen", statusCode: 301 });
  },
});
