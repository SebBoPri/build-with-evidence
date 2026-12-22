import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/sl-app-strategy")({
  beforeLoad: () => {
    throw redirect({ to: "/work/sl-app-strategy", statusCode: 301 });
  },
});
