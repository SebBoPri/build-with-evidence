# Company logos on case cards

Add the three supplied logos to the existing cards on Home and Work. Keep them secondary to the case titles, without changing card order, text, tags, colours, links or the other four cards.

## Placement and appearance

- **Linas Matkasse: right.** Replace the empty cover area with the supplied Linas wordmark, centred with generous space around it. Keep the existing subtle background division and neon card colour. Use the existing dark ink colour for the mark.
- **SL: left.** Place the supplied SL mark beside the card's text, using the existing paper colour against cobalt. Keep the card slim, with no return of the removed infographic and no fixed tall minimum height.
- **Spotify: left.** Place the supplied full Spotify wordmark in a restrained left-side area, using dark ink against the existing soft background. Preserve the feature-chip graphic and all existing content.
- Preserve each logo's proportions, full shape and clear space. No cropping, stretching, invented marks or new decorative effects.
- On phones, use a compact logo area above the text rather than squeezing the text beside a logo. Keep tags whole and allow them to wrap evenly.
- Data quality, Femea, Sälmagen and TEDxFika remain unchanged until their marks are supplied. Their reserved future positions are right, right, left and right respectively, following the confirmed alternating sequence.

## Technical details

- The live grids on Home and Work both use `src/components/site/home-masonry.tsx`, so the same treatment will appear in both places.
- Store the supplied files as Lovable Assets with project pointer files. Preserve transparency and use the existing semantic colour tokens for monochrome presentation, rather than regenerating the logo artwork.
- Use a small shared logo-area helper within the existing site structure, with explicit placement and sizing for each of the three cards.
- Reserve image space before loading to avoid layout jumps. Keep logos decorative for screen readers where the case title already identifies the organisation.
- These marks identify case subjects, not the portfolio owner. Keep the portfolio's own browser-tab identity and page metadata unchanged.

## Verification

- Check Home and Work at 375, 768, 842, 1280 and 1440 pixels.
- Confirm Linas is on the right, SL and Spotify on the left at wider sizes, and compact stacking works on phones.
- Verify all logos are sharp, visible and uncropped, with no overlapping text, split tags or horizontal overflow.
- Confirm SL remains slim and Spotify retains its existing graphic.
- Check all seven case destinations, keyboard focus and browser errors.
- Verify the other four cards, case pages and metadata have not changed, read the build result and commit the change.
