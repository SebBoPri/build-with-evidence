# Refine the Linas Matkasse case opening

## What changes

On `/work/linas-matkasse-growth-strategy`, replace the faint meal-kit photo behind the text with a clean warm-paper opening and a sharp, framed photo beside the headline.

- Keep the breadcrumb, headline, introductory paragraph, colours, typography and all case copy unchanged.
- On desktop, place the headline and introduction on the left and the supplied meal-kit photo on the right.
- On phones, stack the photo below the introduction at a comfortable full-width size.
- Give the photo a restrained border, small rounded corners and a fixed 4:3 frame. Use the existing crop position so the meal kit remains the focus.
- Keep the photo near its native display size instead of stretching it across the page, avoiding the current softness.
- Remove the translucent full-width image treatment from this page only. No overlay, gradient or additional highlight box.
- Leave the other six case openings, Home and Work cards, page structure and navigation unchanged.

## Accessibility and loading

- The prominent photo gets concise alternative text describing the Linas Matkasse meal kit.
- Keep explicit image dimensions, asynchronous decoding and high loading priority because this is the first-screen image.
- Preserve a stable 4:3 space while the image loads, so the opening does not jump.

## Technical details

- Extend `CaseIntro` in `src/components/site/case-layout.tsx` with an opt-in framed-image presentation. The existing faint-background presentation remains the default for the other six cases.
- In framed mode, render the supplied image inside the right-hand grid column rather than as an absolutely positioned background. Reuse the existing personal paper, ink and hairline tokens.
- Update only `src/components/cases/linas-matkasse-growth-strategy.tsx` to select framed mode and supply the alternative text.
- No new images, dependencies, routes, metadata or content records are needed.

## Verification

- Check `/work/linas-matkasse-growth-strategy` at 375, 768 and 1440: readable text, balanced desktop composition, correct phone stacking, intact photo crop and no horizontal overflow.
- Confirm the photo loads, its alternative text is present and its reserved frame prevents layout movement.
- Confirm the introductory text and four case sections are unchanged.
- Spot-check one existing case opening and the Home and Work grids to confirm they are unaffected.
- Review the latest build result before finishing.
