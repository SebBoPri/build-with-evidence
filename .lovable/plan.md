# Add the case "Growth strategy for Linas Matkasse"

## What you get

1. A new card placed first in the case list on the Work page.
2. A case page at `/work/linas-matkasse-growth-strategy`, opened from that card, with your text word for word.

## The card

- Title: Growth strategy for Linas Matkasse
- Description: your one sentence, exactly as written.
- Tags: Product growth, Strategy and roadmap, Group project at Hyper Island, December 2026.
- Same card style, fonts, colours and spacing as the existing six cards.
- Cover: the existing cards each carry a small drawn graphic or a photo. This card gets a plain placeholder panel in the site's neutral card style, with no logo and no food photo. I will tell you when it is in, so you can supply a cover.

## The case page

- Same shell as the other cases: site header, "Work / Case" line, one H1, the case body, Next case, contact, footer.
- Your intro paragraph sits directly under the H1.
- Four numbered H2 sections with your own headings: The problem, The strategy, The plan for 2027, The result.
- The three causes as a bulleted list and the three plan steps as a numbered list, with your bold lead-ins.
- The course-project note as small muted text at the bottom of the page.
- No summary strip, key figure, pull quote or "Looking back" block, since your text has none and nothing may be added.

## Roadmap image

The roadmap image did not arrive with the message, only the text did. The build will prepare its place full width under "The plan for 2027", keeping its proportions, with your alt text, and a tap to open it larger on phones. The image itself goes in once you attach it; until then that spot stays empty rather than showing a stand-in.

## Things that touch other parts of the site

Your rules say not to change any other page, case or navigation item. Three small points follow from that:

1. The Work page and the home page share one case list. The new card will appear on Work only, and the home page keeps its six cards.
2. The small "Six cases" label on the Work page becomes "Seven cases" there only.
3. The new case needs a "Next case" link. It will point to the SL app strategy case. The existing cases keep their current Next case links, so none of them leads to the new case.

Say so if you want the card on the home page too, or the new case added to the Next case loop.

## Optional ideas

- A drawn card graphic from the case's own figures (61% versus 8% still ordering) instead of a placeholder.

## Technical details

- `src/components/cases/linas-matkasse-growth-strategy.tsx`: new case body using `CaseHeader`, `CaseSection`, `CaseFigure`, `NextCase`, `CaseFooter`.
- `src/routes/work/linas-matkasse-growth-strategy.tsx`: route with title, description, canonical and sharing tags.
- `src/components/site/home-masonry.tsx`: optional prop so only the Work page renders the new first card and the "Seven cases" label.
- `src/components/cases/work-index.tsx`: pass that prop.
- `src/components/site/case-layout.tsx`: allow the intro to render without a summary strip and add the new slug's Next case entry (to SL).
- `src/components/site/site-variant.tsx`: add the slug and path.
- `src/routes/sitemap[.]xml.ts`: add the new address.
- Roadmap image stored as a hosted asset, shown in a figure that opens a larger view on tap.
- Verification: compare the rendered page text against your file word for word, check one H1 and four H2s, check 375, 768 and 1440, confirm the home page and the six existing cases are unchanged, then list the changed files.
