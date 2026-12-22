import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/portfolio/tedxfika")({
  beforeLoad: () => {
    throw redirect({ to: "/work/tedxfika", statusCode: 301 });
  },
});
