# SL app strategy case on /work and /portfolio

Add the sixth case, "Cutting SL's sales costs by moving riders from shops to the app", using the same layout as TEDxFika and Spotify.

## What visitors see
- **New card** on both the Work page and the Portfolio page: "Education", number 06, the headline, and "Hyper Island course project · December 2026 · Read the case". It uses the cobalt blue card colour, so the grid keeps its gold, purple, blue and black rhythm. It sits after TEDxFika, and no existing card changes.
- **Case page** at /work/sl-app-strategy and /portfolio/sl-app-strategy, with the same text on both:
  - Headline, the six-line summary (Context, Problem, Approach, Outcome, Skills, Limitation) and the note that the case and data are fictional, shown right under the headline.
  - Chapter navigation and the five chapters from the draft (The situation, The real problem, What we did, What changed, Reading it now), each with its bold one-line takeaway.
  - "Reading it now" uses the existing Assumption / Test today / Kill-line blocks.
  - "What I would take into a product team" as a closing list.
  - Next case and closing links work like on the other cases: consultancy links on /work, personal contact on /portfolio.
- **Coded graphics** in site colours instead of photos, with no invented images:
  1. Cost per sale by channel: shop 30%, service desk/kiosk 12 to 15%, gate 5%, app 2%.
  2. Adoption funnel: of 100 app users, 14 scanned a card, 3 topped up.
  3. Targets: from and to values for the three metrics.
- TEDxFika's "Next case" now points to this case. This case points back to the first case.

## Copy choices
- The draft's "Open points for Sebastian" section is left out.
- The departures figure uses 34%, as in the draft, until you confirm it.
- The hiring-manager wording stays the same on /work. Say if the /work version should be shorter.
- No hero image. One can be added later.

## Technical details
- New `src/components/cases/sl-app-strategy.tsx`, rendered by `src/routes/work/sl-app-strategy.tsx` and `src/routes/portfolio/sl-app-strategy.tsx`. Each route gets its own head() and the portfolio route is noindex with a canonical tag pointing to /work.
- Graphics in `src/components/site/sl-app-graphics.tsx`.
- Add `"sl-app-strategy"` to `CaseSlug` and both path maps in `site-variant.tsx`. Add the card to `work-index.tsx`. Add /work/sl-app-strategy to the sitemap.
- Copy is checked for em dashes (the draft title line uses one; it is not shown on the page).
- Check at 375, 768 and 1440 that the card opens the case on both sites, chapter links work, and /portfolio has no links to the consultancy.
