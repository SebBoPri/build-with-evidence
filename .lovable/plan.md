# Sebastian Bouvier portfolio: replace the site and fold in `/portfolio`

## Direction and scope

Turn the whole public site into Sebastian's personal product portfolio. The supplied HTML prototype is the primary layout reference, with the PRD supplying the content structure and responsive requirements.

- Replace the Slipstream Labs consultancy home page, Discovery Sprint offer and consultancy navigation with the personal portfolio.
- Preserve the six existing portfolio case write-ups, their confirmed facts, visuals, contribution summaries and limitations. Do not rewrite them into new claims.
- Preserve the current personal positioning: five years on the delivery side, now building the discovery side.
- Use SL app strategy, Femea, Data quality, Spotify, Sälmagen and TEDxFika. Adage and SAVR do not become separate case studies; only their confirmed background details may appear on About.
- Keep the warm paper, cobalt accent and mixed masonry composition from the prototype. Do not carry over its demo modals, accent switcher or externally hosted stock photographs.

## Information architecture

| Address | Purpose |
| --- | --- |
| `/` | Personal introduction, mixed work and personal card grid, approach, about preview and contact |
| `/about` | Background, career timeline, education, product principles, current direction and personal interests |
| `/work` | Selected work index containing all six cases |
| `/work/sl-app-strategy` | Existing SL app strategy case |
| `/work/femea` | Existing Femea case, added to the canonical Work routes |
| `/work/data-quality-migration` | Existing data quality case, using the portfolio title and contribution summary |
| `/work/spotify-feature-prioritisation` | Existing Spotify case |
| `/work/salmagen` | Existing Sälmagen case |
| `/work/tedxfika` | Existing TEDxFika case |

Contact remains a clearly labelled section on the home page, linked from the shared navigation. There is no separate contact page.

Make `/portfolio` and every `/portfolio/<case>` address a permanent redirect to its corresponding `/work` address. Keep the existing `/work/hyper-island` redirect to the Spotify case. This preserves old links while giving the personal site one canonical set of case addresses.

## Phase 1: visual foundation and home page

Build this phase first, then pause for visual direction validation before expanding the secondary pages.

### Shared shell and navigation

- Centered paper shell on a warm grey-beige canvas, with an 18px outer radius on desktop and edge-to-edge layout on phones.
- Sebastian Bouvier wordmark with the prototype's small tilted cobalt `S` mark and coral full stop.
- Navigation: Work, Approach, About and a cobalt contact button. Approach links to the home page section; Work and About are real routes.
- Pill-shaped navigation links, subtle borders, rounded tiles and restrained hover movement.
- A phone layout that keeps the essential navigation usable without clipping or horizontal scrolling.

### Home introduction

Use the supplied prototype copy and composition:

- Eyebrow: `Independent mind · Product practice · Stockholm`
- Headline: `I like figuring out how things work. And making them better.` with the second sentence in cobalt.
- Short personal introduction and two actions: `Explore selected work` and `A little about me`.
- Large, tightly spaced type on the left and the supporting paragraph on the right, stacking on smaller screens.

The longer five-year delivery-to-discovery story moves to About rather than being discarded.

### Mixed masonry grid

Recreate the prototype's asymmetric three-column composition with varied tile heights, mixed content and restrained colour distribution.

- Include all six real case cards: SL app strategy, Femea, Data quality, Spotify, Sälmagen and TEDxFika.
- Use the existing case titles, tags and confirmed figures. Do not import the prototype's placeholder Adage case or generic discovery modal content.
- Interleave the case cards with the supplied personal tiles: a short about card, an approach statement, a perspective card, an outside-work card and the simplicity statement.
- Use existing case graphics, supplied project imagery and small coded motifs where a visual is useful. Use the existing Sebastian portrait where appropriate. Do not use the prototype's Unsplash or Squarespace images.
- Make each case tile a normal accessible link to its full case page. Supporting tiles link only when they have a real destination.
- Desktop: three columns. Tablet: two balanced columns. Phone: one reading-order column, not a compressed two-column grid.
- Keep warm neutrals dominant, cobalt limited to one or two key moments, and coral, butter and sage as occasional accents.

### Approach, about preview and contact

- Add the four-step approach from the prototype: Understand people, Frame the problem, Test assumptions, Make a decision.
- Add a compact About preview with the existing portrait or a coded editorial visual, confirmed background and a link to `/about`.
- Close with the cobalt contact block, using Sebastian's personal email and LinkedIn. Keep the tone direct and personal.
- Use subtle hover lift only for clickable cards. Respect reduced-motion preferences and keep all content visible without animation.

**Checkpoint:** verify the home page at phone, tablet and desktop sizes and have the visual direction validated before Phase 2.

## Phase 2: dedicated About page

Create `/about` with the same shell, navigation, type and colour system.

- Lead with the existing portfolio positioning: five years in IT transformation, product ownership and Scrum Master work, now deepening discovery practice at Hyper Island.
- Retain the confirmed facts row: five years of consulting, MSc in Design and Product Development from Linköping University, and the Hyper Island Product Manager programme beginning in 2026.
- Build the timeline only from supplied history: SAVR, Adage and product ownership, followed by Hyper Island. Do not invent dates, employers, achievements or responsibilities.
- Include the four product principles from the PRD as concise editorial items.
- Include `Open to Associate PM, Product Owner and venture studio roles in Stockholm`.
- Use only supplied personal interests, including surfing, white-water kayaking, training and exploring. No invented biography or lifestyle claims.
- End with the same personal contact actions as the home page.

## Phase 3: consolidate Work and the six cases

- Make `/work` the personal selected-work index, based on the current portfolio index rather than the consultancy grid.
- Preserve the featured order and proportions: SL app strategy wide, Femea narrow, Data quality narrow, Spotify wide, followed by Sälmagen and TEDxFika in More work.
- Keep the current case bodies and bespoke graphics intact. Change only the shared shell, navigation, canonical links and any studio-versus-portfolio conditionals needed to make the personal version the single version.
- Preserve `My part`, `Shows` and `Team`, together with Role, Context and Timeframe, on every case.
- Preserve the next-case cycle: SL app strategy, Femea, Data quality, Spotify, Sälmagen, TEDxFika, then back to SL app strategy.
- Add Femea to `/work`, update every internal case link, and convert the old portfolio routes to redirects.
- Remove the now-unneeded studio/portfolio path split only after all links and redirects work. Do not duplicate case content into a second set of components.

## Phase 4: brand, metadata and finishing

- Replace Slipstream Labs titles, descriptions, social metadata and ProfessionalService structured data with Sebastian Bouvier personal portfolio metadata and Person structured data.
- Give Home, About, Work and every canonical case route its own title, description, canonical URL and social metadata.
- Add About and Femea to the sitemap, retain the six canonical case addresses, and exclude redirected portfolio addresses.
- Update the favicon and browser icon treatment to match the new `S` brand mark.
- Restyle the shared not-found and error states so they belong to the new site.
- Keep contact delivery simple: personal email and LinkedIn. Do not add a backend or retain the consultancy enquiry form.
- Leave out CV download buttons until the real PDF is supplied. The file is still not present, so no button should lead to a missing download.

## Technical details

- Define the prototype palette as semantic tokens in `src/styles.css`: canvas `#e9e5dc`, paper `#f8f5ee`, ink `#20232b`, muted `#74736d`, line `#d8d2c7`, cobalt `#3549c9`, coral `#ef765d`, sage `#dce7dc`, butter `#f0d98a` and dark `#222832`.
- Match the prototype's spacing, 16px tile radius, compact labels and display scale through reusable utilities rather than inline styles.
- Use Geist for body and interface text. Use the existing editorial display face selectively, while matching the prototype's tight headline scale and line lengths.
- Build the masonry layout as a small set of reusable card primitives with explicit reading order and responsive composition. Do not use absolute positioning for page layout.
- Reuse `src/components/cases/` and the existing case graphic modules. Refactor shared headers, footers and paths only where the single personal site requires it.
- Use TanStack Router links and route-level permanent redirects. Do not reproduce the prototype's modal-based case navigation.
- Do not add stock-photo dependencies, browser-only global state, a database or a new backend service.
- Keep all copy and comments free of em dashes. No invented testimonials, client logos, metrics or outcomes.

## Verification

After each phase:

1. Read the build result and fix all reported errors.
2. Check at 375px, 768px and 1440px, plus the project browser's standard desktop viewport.
3. Verify the masonry reading order, no horizontal overflow, readable type, visible keyboard focus and reduced-motion behaviour.
4. Click every main navigation item, all six home case cards, all Work cards and the complete next-case cycle.
5. Verify every old `/portfolio` address lands on the correct `/work` page, and the existing Hyper Island placeholder redirect still works.
6. Confirm case text, figures, contribution fields and graphics remain present on every canonical case.
7. Check browser console errors, route metadata, canonical URLs and sitemap entries.
8. Confirm no visible CV button points to the missing PDF.

No content is blocked except the CV download, which waits for the actual PDF.