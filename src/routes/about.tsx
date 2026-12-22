import { createFileRoute, redirect } from "@tanstack/react-router";

// The dedicated About page follows visual validation of the new home page.
export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    throw redirect({ to: "/", hash: "about", statusCode: 302 });
  },
});
