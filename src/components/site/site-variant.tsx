import { createContext, useContext } from "react";

/** The consolidated site uses the personal portfolio treatment for every case. */
export type SiteVariant = "studio" | "portfolio";

export const SiteVariantContext = createContext<SiteVariant>("portfolio");

export const useSiteVariant = () => useContext(SiteVariantContext);

export type CaseSlug = "salmagen" | "data-quality-migration" | "spotify-feature-prioritisation" | "tedxfika" | "sl-app-strategy";
export type PortfolioCaseSlug = CaseSlug | "femea" | "linas-matkasse-growth-strategy" | "bank-data-platform";

const paths = {
  studio: {
    salmagen: "/work/salmagen",
    "data-quality-migration": "/work/data-quality-migration",
    "spotify-feature-prioritisation": "/work/spotify-feature-prioritisation",
    tedxfika: "/work/tedxfika",
    "sl-app-strategy": "/work/sl-app-strategy",
  },
  portfolio: {
    "bank-data-platform": "/work/bank-data-platform",
    femea: "/work/femea",
    "linas-matkasse-growth-strategy": "/work/linas-matkasse-growth-strategy",
    salmagen: "/work/salmagen",
    "data-quality-migration": "/work/data-quality-migration",
    "spotify-feature-prioritisation": "/work/spotify-feature-prioritisation",
    tedxfika: "/work/tedxfika",
    "sl-app-strategy": "/work/sl-app-strategy",
  },
} as const;

export function casePath(variant: "portfolio", slug: PortfolioCaseSlug): (typeof paths.portfolio)[PortfolioCaseSlug];
export function casePath(variant: SiteVariant, slug: CaseSlug): (typeof paths.studio)[CaseSlug] | (typeof paths.portfolio)[CaseSlug];
export function casePath(variant: SiteVariant, slug: PortfolioCaseSlug) {
  if (variant === "portfolio") return paths.portfolio[slug];
  if (slug === "femea" || slug === "linas-matkasse-growth-strategy" || slug === "bank-data-platform") throw new Error("This case uses the personal case path");
  return paths.studio[slug];
}

export function indexPath(_variant: SiteVariant) {
  return "/work" as const;
}

export const PORTFOLIO_EMAIL = "Sebastian.Bouvier.Lundqvist@gmail.com";
