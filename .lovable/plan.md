# Selected work: tidy every case card

A refinement pass on the seven cards on Home and Work. Card order, titles, tags, text, links, logos, icons and case pages stay as they are. Only layout, panel tint, one background colour and image cropping change.

## What I measured today

- **Bottom row is far too tall.** On desktop the Sälmagen and TEDxFika row is 571 px high, against 263 to 301 px for the rows above. Sälmagen has a 350 px empty gap between its tags and its title.
- **SL ends short.** On desktop SL is 266 px high beside Data quality at 301 px, so their bottom edges do not line up.
- **SL's darker panel is barely visible.** It uses the same 5% dark tint as the light cards, which nearly disappears on cobalt.
- **Tablet mixes two templates.** At 768 to 1023 px wide, Linas, SL and Sälmagen keep a side panel, while Data quality (full width) and TEDxFika (full width, 619 to 666 px tall) stack theirs on top.
- **Lone tags.** One tag sits alone on a second line on Data quality and Femea at 1440, on Spotify and Sälmagen at 1280, and on several cards at 1024.
- **Long title wraps.** Linas breaks onto two lines at 1440. Data quality and Femea run to four lines at 1024.
- **Sälmagen sits on the wrong side.** Its drawing is on the right, while the agreed alternating order puts it on the left.
- **Three cards share one background.** Spotify, Femea and TEDxFika all use the same warm grey.

## Changes

### Whole grid
1. **One panel template.** Every card gets a full-height side panel from tablet width upward, alternating right and left as agreed: Linas right, SL left, Data quality right, Spotify left, Femea right, Sälmagen left, TEDxFika right. On phones every panel stacks on top, as now.
2. **Tablet layout.** Full-width cards (Linas, SL, Data quality, Sälmagen, TEDxFika) use side panels. The Spotify and Femea pair, which sit side by side at half width, keep their panel on top so their titles have room.
3. **Even rows.** Paired cards share the same height, with tags pinned to the top and title pinned to the bottom.
4. **Tags.** Give the text column more room by narrowing the panel on the narrower cards, so no tag sits alone on a second line at 768 px and wider. If one still does at a checked size, tighten tag spacing slightly rather than changing any tag.
5. **Titles.** Balance title line breaks so no single word is left alone.

### Card by card
- **Linas Matkasse:** let the title run on one line on wide desktop. Nothing else changes.
- **SL app:** stretch to match Data quality's height (about 35 px taller on desktop, still a slim card) and deepen the left panel tint so the split is visible on cobalt.
- **Data quality:** narrower right panel so the title stays at three lines or fewer, and a slightly larger icon so it carries the same weight as the real logos.
- **Spotify:** slightly narrower logo panel so the title has more room.
- **Femea:** move from warm grey to the existing soft sage colour so it separates from Spotify and TEDxFika. Same icon, same text.
- **Sälmagen:** move the drawing to a left panel and make it the narrower card of the last row. Check the drawing for a lighter rectangle behind it and blend it into the panel if one shows.
- **TEDxFika:** becomes the wider card of the last row, with the team photo as a full-height panel on the right instead of a tall banner on top. The crop keeps the faces and the TEDx letters in view.

Result on desktop: three paired rows of roughly equal height (wide and narrow, wide and narrow, narrow and wide) under the full-width Linas card, with no stretched bottom row.

## Not changing

Card order, tags and their wording, titles, role lines, logos, icons, links, case pages, page metadata, fonts and the overall colour palette.

## Technical details

- Single file: `src/components/site/home-masonry.tsx`, which renders both grids. No new assets or dependencies.
- Shared `logoPanel` class becomes the one panel definition, with a width variant for 7-column and 5-column cards, and a per-card tint override for SL.
- SL: remove `lg:self-start`. Last row: swap spans to Sälmagen `lg:col-span-5` and TEDxFika `lg:col-span-7`; Sälmagen changes from `sm:flex-row-reverse` to `sm:flex-row`; TEDxFika photo wrapper changes from `aspect-[16/10]` on top to a side panel with `object-cover` from `sm` upward.
- Femea background: `bg-personal-soft` to `bg-personal-sage` (existing token).
- Titles: `text-balance`; Linas title loses its `max-w-2xl` cap at `lg`.
- Update the logo placement note in project memory once built (Sälmagen left and TEDxFika right now implemented).

## Verification

- Home and Work at 375, 768, 842, 1024, 1280 and 1440 px.
- Paired cards equal height; no row more than about 1.3 times the height of the others on desktop.
- Panels on the agreed sides at tablet and desktop, stacked on phones.
- No lone last tag at 768 px and wider; no clipped or split tags; no title above three lines at 1024 px and wider.
- SL panel visibly darker than the card; TEDxFika photo shows faces and letters; Sälmagen drawing sits cleanly in its panel.
- All seven links open their cases, keyboard focus is visible, no sideways scrolling, no browser errors, build passes.
