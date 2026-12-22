import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/data-quality-migration")({
  beforeLoad: () => {
    throw redirect({ to: "/work/data-quality-migration", statusCode: 301 });
  },
});
