import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/spotify-feature-prioritisation")({
  beforeLoad: () => {
    throw redirect({ to: "/work/spotify-feature-prioritisation", statusCode: 301 });
  },
});
