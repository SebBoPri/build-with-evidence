import { createFileRoute, Outlet } from "@tanstack/react-router";
import { SiteVariantContext } from "@/components/site/site-variant";

export const Route = createFileRoute("/work")({
  component: WorkLayout,
});

function WorkLayout() {
  return (
    <SiteVariantContext.Provider value="portfolio">
      <div className="theme-paper">
        <Outlet />
      </div>
    </SiteVariantContext.Provider>
  );
}
