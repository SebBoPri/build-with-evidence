# Home page: visual storytelling and personality

A refinement of the current home page. Structure, navigation, the six cases, the headline and the colour palette all stay.

## What the page looks like today

- Selected work: six cards. Only three carry a visual (the data quality figures, the Sälmagen sketch, the TEDxFika team photo). SL, Femea and Spotify are a tag, a title and a "My part" line on a flat colour.
- Hero: headline with the coral underline and italic second line, a small 64 to 80 px portrait beside the intro.
- How I like to work: four short steps on a dotted line, with textbook wording ("Understand people", "Frame the problem").
- About: portrait, two paragraphs of career history, five interest pills.
- Every section below the cards sits on the same paper background with the same hairline on top.

## 1. Selected work becomes visual (highest priority)

Each card gets one visual, and only one, so the grid stays calm (you found the earlier twelve-tile version messy). Every visual is either a real artefact or a drawn graphic built from facts already in the case. No invented screens or photos.

| Case | Visual | Source |
|---|---|---|
| SL app strategy | A drawn transit line with stops, riders shifting from "Shop" to "App" along it | Case content, no new numbers |
| Femea | Three lanes as three paths from one starting point: comes to you, ask your vårdcentral, do it yourself | Case content |
| Data quality | Larger dashboard panel: 10,000+ surfaced, 8,000+ resolved shown as a filled bar against the total, team of 10 as ten dots | Confirmed figures |
| Spotify | Seven feature chips, three marked as ranked, four as "not tested", with a small interview count (12) | Case content |
| Sälmagen | The colour concept image of the vest, larger than today's line sketch | Your own image, already in the project |
| TEDxFika | The team photo, taller crop, with "One talk, one question, one room" set over it | Your photo and concept line |

Grid: SL and Data quality become the two largest cards. Image proportions vary (one tall, one wide, one square) rather than six equal boxes. On a phone the cards stack with the visual on top.

## 2. Hero

- Headline wording unchanged.
- Portrait grows from a thumbnail into a proper part of the composition: a tilted portrait card to the right of the headline, with one handwritten-style annotation line pointing at it ("Stockholm").
- Intro paragraph and the two buttons move under the headline.

## 3. How I like to work, in your voice

Same four ideas, written as beliefs. Draft wording for you to edit:

1. **Start with the person, not the request.** What someone asks for is rarely the whole story.
2. **Name the real problem before anyone designs anything.** Most wasted work starts with a fuzzy problem.
3. **Find the assumption that could sink it, and test that first.**
4. **Evidence only matters if it ends in a decision.**

Layout: a dark full-width band with the four beliefs as large serif statements, numbered, replacing the row of four small columns. This is the one "loud typography" section on the page.

## 4. About

- Keep both existing paragraphs.
- Larger portrait in an editorial crop, text beside it, interest pills replaced by a short "Outside work" list and one or two short observations.
- The list and observations need your own words. Until you send them, that slot is left out rather than filled with guesses.

## 5. Rhythm

Top to bottom: quiet hero, bold work grid, dark type-led beliefs band, quiet About, contact. The repeated hairline-plus-paper pattern goes away between sections.

## Needs from you

- Three to five things you do or care about outside work, and one or two short observations, for About.
- Any real artefacts you would rather use (Femea screens, SL slides, Spotify interview board). I will swap them in for the drawn graphics.
- A yes or edits on the four belief lines.

## Checks

Phone, tablet and desktop (375 / 768 / 1440), all six case links, keyboard focus, reduced motion, no clipped text.

## Technical details

- Files: `src/components/site/home-masonry.tsx`, `src/components/site/home-sections.tsx`, `src/routes/index.tsx`, new `src/components/site/home-card-visuals.tsx` for the four coded SVG graphics.
- Existing assets reused: `nix-concept-color.png`, `tedxfika-team.jpg`, `sebastian-bouvier.png`. No new image generation.
- Only existing `--personal-*` tokens; no gradients; hover motion unchanged and still gated by `motion-safe`.
- Case pages, `/work` and `/portfolio` are not touched.
