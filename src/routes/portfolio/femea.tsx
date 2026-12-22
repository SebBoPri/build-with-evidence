import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/femea")({
  beforeLoad: () => {
    throw redirect({ to: "/work/femea", statusCode: 301 });
  },
});
