# A calmer, more coherent personal portfolio

## Design judgement

The problem is not too much personality. It is too many elements asking for attention at the same time.

Keep the warm paper palette, the serif accent typography, the asymmetric work grid and the real project artefacts. Make the hierarchy quieter: one main idea per screen, one expressive gesture per section, and more neutral space between the stronger moments.

## 1. Calm the first screen

The current first screen combines a long eyebrow, two contrasting headline treatments, a coral underline, a rotated portrait, a handwritten location caption and two buttons. On mobile, the portrait also interrupts the reading order between the headline and introduction.

- Keep the existing headline wording and the cobalt serif second line as the signature element.
- Remove the coral underline, the rotated portrait treatment and the separate Stockholm arrow and caption.
- Replace the long eyebrow with the simpler `Product · Stockholm`.
- Keep one primary action, `Explore selected work`. About is already available in the navigation.
- Use a smaller, upright portrait on desktop. On mobile, make it a compact part of the introduction rather than a large block between the headline and body copy.
- Reduce the hero's vertical height so the beginning of Selected work is visible sooner, especially on a phone.
- Loosen the tightest headline letter spacing slightly and increase the smallest labels. The current 9px metadata is difficult to read.

The intended reading order is: Sebastian's personality, what he does, selected work.

## 2. Keep the asymmetric grid, simplify what is inside it

The grid itself is working. The busyness comes from every card combining a coloured surface, a tag, an arrow, a detailed visual, a large title and a contribution line.

- Keep all six cases and the current asymmetric proportions, with SL and Data quality as the first prominent pair.
- Keep the same information order on every card: discipline, visual, title, one concise `My part` line.
- Keep cobalt for SL and butter for Data quality. Let more of the remaining cards sit on neutral surfaces, with coral reserved for small accents.
- SL and Femea can keep their simple line graphics.
- Flatten the Data quality graphic into the card rather than placing a dark dashboard inside a butter card. Lead with `10,000+` and `8,000+`, with the team of 10 as a quiet supporting fact.
- Reduce Spotify to the three ranked features plus `4 not tested`, rather than showing seven pills at once. The full seven-feature breakdown belongs on the case page.
- Keep the Sälmagen drawing, but reduce its empty white area and give the title more breathing room.
- Keep the TEDxFika team photograph, but remove the large quote overlay so the photograph, title and contribution do not compete.
- Make card labels at least 11 to 12px and keep hover motion subtle.

## 3. Create a clearer rhythm down the home page

At the moment, the hero, work grid, dark Approach band, About section and cobalt contact block are all visually strong. There is no quiet section that lets the visitor recover.

- Keep the dark Approach band as the one dramatic section after the work grid, but make it more compact. Reduce the four belief statements from hero-sized typography to a confident editorial list.
- Remove supporting sentences where they merely restate the belief. Keep the statements themselves unchanged unless Sebastian supplies his own wording.
- Make About quieter and shorter. Avoid repeating both the same portrait and the `how things work` idea from the hero.
- Use the existing confirmed career story and Hyper Island direction. Leave out generic interest pills until Sebastian supplies real interests, opinions or observations.
- Keep the cobalt contact block as the closing moment, with Email as the primary action and LinkedIn secondary.

The rhythm should be: expressive introduction, rich work, compact beliefs, quiet personal context, clear contact.

## 4. Make the rest of the website feel like the same site

This is the largest consistency issue beyond the home page.

- The home page uses the new personal shell, but `Work` still opens the older Slipstream Labs index.
- Home cards currently open `/portfolio/*`, whose header, summary styling, footer and contact treatment belong to the earlier design.
- `/about` currently redirects back to the home page's About anchor.
- The older portfolio contact still shows a CV download even though the PDF has not been supplied.

Recommended changes:

- Apply the personal header, footer, colour tokens, buttons and contact treatment across Home, Work and all case pages.
- Finish the approved consolidation: make `/work` the six-case index, use `/work/*` as canonical case addresses, and permanently redirect `/portfolio/*`.
- Replace the old Slipstream Labs Work introduction, cards, metadata and footer with Sebastian's personal positioning.
- Build `/about` as a real page using confirmed facts only. Do not invent the personal interests and opinions that are still pending.
- Hide the CV download everywhere until the real PDF exists.
- Update page titles and descriptions that still name Slipstream Labs.

## 5. Refine the case pages without changing their substance

Preserve the five-chapter structure, confirmed content, personal contribution fields and existing case graphics.

- Use the same personal shell and typography hierarchy as the home page.
- Keep `My part` and `Shows`, but group the summary information more calmly so the visitor does not meet several competing boxes before the story begins.
- Align figures, captions and text to one consistent grid.
- Keep chapter navigation useful on mobile without allowing it to dominate the top of the screen.
- Reduce the visual weight of the Next case block so it feels like navigation rather than another hero.
- Keep one clear contact action after the case.

## Implementation order

1. Simplify the hero and establish the shared type and spacing rules.
2. Simplify the six home cards and rebalance Approach, About and Contact.
3. Apply the shared personal shell to Work and the case pages, then consolidate the routes and metadata.
4. Build the real About page with confirmed content and refine the case summaries and navigation.

## Technical notes

- Main presentation files: `src/routes/index.tsx`, `src/components/site/home-masonry.tsx`, `home-card-visuals.tsx`, `home-sections.tsx`, `personal-shell.tsx` and `case-layout.tsx`.
- Route work: `src/routes/work/*`, `src/routes/portfolio/*` and `src/routes/about.tsx`.
- Add any new colours or shared type rules as semantic tokens in `src/styles.css`; do not introduce hard-coded component colours.
- No backend or database work is needed.
- Do not add stock photography, invented product screens, new claims or placeholder personal interests.
- Preserve existing case links with permanent redirects and update canonical URLs and metadata during consolidation.

## Verification

- Check the home page, Work index, About and all six cases at 375, 768 and 1440px.
- Confirm the first phone screen reaches the introduction and primary action without unnecessary scrolling, and that Selected work appears promptly.
- Check reading order, label legibility, keyboard focus, reduced motion, horizontal overflow and every navigation link.
- Confirm every old `/portfolio/*` address redirects to the correct `/work/*` case.
- Confirm no CV link appears while the PDF is absent.
