# Home page: Featured work, More work, tighter desktop frame

Build the draft you approved (the three "portfolio-draft" images) on the real home page.

## What changes for a visitor

1. **Tighter desktop frame**
   - The page sheet narrows from about 1,510 px to about 1,184 px on desktop, with a slimmer top bar.
   - The opening headline, intro text and portrait get smaller on desktop, so the first cases are visible without scrolling far.
   - Phone and tablet keep today's sizes.

2. **01 Featured work (four cases)**
   - Linas Matkasse, SL app, Data quality, Spotify, in that order.
   - Two cards per row on desktop and tablet, one per row on phones.
   - Each card: logo or mark panel on top, one short label, the title, and the one line on your contribution.
   - Linas stays green, SL stays blue, the other two stay gray.

3. **02 More work and prototypes (three cases)**
   - Femea, Sälmagen, TEDxFika, in that order.
   - Three lighter cards in a row on desktop, one per row on phones.
   - The vest drawing and the team photo get a taller picture area. Femea keeps its serif name.

4. **03 Background and 04 Contact**
   - Same content as today, renumbered.

Every section keeps the thin dark line and numbered heading you chose earlier. Fonts, colours, titles, contribution lines, images and links are unchanged.

## Labels per card (one each, taken from the tags already on the cards)

| Case | Label |
| --- | --- |
| Linas Matkasse | Product Growth Strategy |
| SL app | Feature strategy |
| Data quality | Product delivery |
| Spotify | Feature prioritisation |
| Femea | Build and test |
| Sälmagen | Product design |
| TEDxFika | Concept sprint |

The other tags (year, Hyper Island, Professional and so on) stay on each case page, where they already appear.

## Decisions I made, say if you want them different

- **Thinking section left out for now.** The draft showed three empty note slots. Empty slots on a live site look unfinished, and I will not write notes in your name. I will add the section as soon as you give me a first note or its topic.
- **Work page keeps all seven cases in one list**, as it is today. Only the home page is split into Featured and More work.
- **The narrower frame applies to every page** (Work, About, cases), so the site feels like one piece.
- This replaces your earlier choice of one full-width card per row on the home page. I will update my saved notes so it stays this way.

## Technical details

- `src/components/site/personal-shell.tsx`: lower the sheet `max-w-[94.375rem]` to about `74rem`, reduce the desktop header height.
- `src/components/site/home-masonry.tsx`: keep `HomeMasonry` unchanged for `/work`. Add `FeaturedWork` (2 column grid from `sm`) and `MoreWork` (3 column grid from `lg`, 1 column below) that reuse `Panel`, `CardLogo`, `FemeaMark`, `DataQualityMark`, `ChapterHeader` and the existing colour tokens. Vertical cards: panel on top, single pill, title, role line. Move the per-case data (route, title, role, label, panel) into one shared list so both layouts and the Work list read the same wording.
- `src/routes/index.tsx`: replace `<HomeMasonry number="01" />` with `<FeaturedWork />` and `<MoreWork />`; keep `id="work"` on Featured work so the "Explore selected work" button still scrolls there; tighten the hero sizes at `lg`; Contact becomes `04`.
- `src/components/site/home-sections.tsx`: Background becomes `03`.
- Memory: update the case card and section divider notes with the new home layout.
- Checks in the running site at 375, 768 and 1440: four chapter headers in order, four featured and three more cards with correct links, two and three columns on desktop, one column on phone, no sideways overflow, Work page still lists seven full-width cards, build clean.

## Optional ideas

- Rename the hero button from "Explore selected work" to "Explore featured work" to match the new heading.
