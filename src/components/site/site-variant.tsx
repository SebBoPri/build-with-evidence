import { createContext, useContext } from "react";

/** "studio" is the Slipstream Labs site, "portfolio" the standalone personal portfolio with no consultancy links. */
export type SiteVariant = "studio" | "portfolio";

export const SiteVariantContext = createContext<SiteVariant>("studio");

export const useSiteVariant = () => useContext(SiteVariantContext);

export type CaseSlug = "salmagen" | "data-quality-migration" | "spotify-feature-prioritisation" | "tedxfika" | "sl-app-strategy";
export type PortfolioCaseSlug = CaseSlug | "femea";

const paths = {
  studio: {
    salmagen: "/work/salmagen",
    "data-quality-migration": "/work/data-quality-migration",
    "spotify-feature-prioritisation": "/work/spotify-feature-prioritisation",
    tedxfika: "/work/tedxfika",
    "sl-app-strategy": "/work/sl-app-strategy",
  },
  portfolio: {
    femea: "/portfolio/femea",
    salmagen: "/portfolio/salmagen",
    "data-quality-migration": "/portfolio/data-quality-migration",
    "spotify-feature-prioritisation": "/portfolio/spotify-feature-prioritisation",
    tedxfika: "/portfolio/tedxfika",
    "sl-app-strategy": "/portfolio/sl-app-strategy",
  },
} as const;

export function casePath(variant: "portfolio", slug: PortfolioCaseSlug): (typeof paths.portfolio)[PortfolioCaseSlug];
export function casePath(variant: SiteVariant, slug: CaseSlug): (typeof paths.studio)[CaseSlug] | (typeof paths.portfolio)[CaseSlug];
export function casePath(variant: SiteVariant, slug: PortfolioCaseSlug) {
  if (variant === "portfolio") return paths.portfolio[slug];
  if (slug === "femea") throw new Error("Femea is a portfolio-only case");
  return paths.studio[slug];
}

export function indexPath(variant: SiteVariant) {
  return variant === "portfolio" ? ("/portfolio" as const) : ("/work" as const);
}

export const PORTFOLIO_EMAIL = "Sebastian.Bouvier.Lundqvist@gmail.com";
