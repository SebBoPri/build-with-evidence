# Lighter SL case: more visuals, less text

Make the SL app case easier to skim by turning the densest figures into simple coded graphics in site colours, and shortening the paragraphs they replace. Same layout, same chapters, same takeaways. Applies to both /work/sl-app-strategy and /portfolio/sl-app-strategy, since they share one page.

## What visitors see, chapter by chapter

**01 The situation**
- Keep the cost per sale bars.
- New strip of four figures: 9 datasets, about 2 million rows, 1,500 riders surveyed, 4,326 support cases, plus "4 working days" as its caption.
- New small "Brief" box: two priorities (adoption and retention, value for SL) and a short "Out of scope" line (prices, ticket products, gates, marketing, timetables).
- The second paragraph shrinks to one or two sentences.

**02 The real problem**
- New three-figure row: 47% of revenue from the SL card, 76% of top-ups in shops, 39% of support cases from lost cards.
- New before and after: share of app opens with a departure board, 60% before the redesign, 34% after.
- New small comparison: July single-ticket drop, 26% in 2025 vs 47% in 2026, with the note that 2025 recovered in August and 2026 did not.
- Keep the 100 → 14 → 3 adoption figure.
- Paragraphs cut to short lines that point at each graphic.

**03 What we did** (no graphics today)
- Segment card for daily riders: 48% of cards, 73% of trips, 67% of revenue.
- Feature choice list: three chosen features in order (top-up, card scanning, saved stops) with one-line reasons, and two rejected ones struck through with their reason (trip planner: 62% use Google Maps; crowding: 32% rated it important). Only features named in the draft are shown, with no invented scores.

**04 What changed**
- Keep the targets figure.
- New savings card: SEK 1M moved from shops to the app saves about SEK 280,000; 10 to 50% of shop renewals moved means SEK 0.4 to 2.0M a year. Labelled as an estimate on course data.
- Word cuts shown as two short bars (strategy 1,223 → 1,025, plan about 2,380 → 1,000).

**05 Reading it now** and the closing list stay as they are.

## Copy rules
- All numbers come from the current page; nothing new is added.
- Fictional-data note stays under the headline. No em dashes, no "critical".
- The 34% departures figure stays until you confirm it.

## Technical details
- New components in `src/components/site/sl-app-graphics.tsx`: `ResearchScope`, `BriefBox`, `CostTrap`, `BeforeAfter`, `SeasonCompare`, `DailyRiders`, `FeatureChoice`, `SavingsModel`, `WordCuts`. Tokens only (`case-highlight`, `brand-gold`, `hairline`, `muted-foreground`), same patterns as `AdoptionFunnel` and `StrategyTargets`.
- `src/components/cases/sl-app-strategy.tsx`: place graphics inside each `CaseSection` (extra ones inline in children, main one via `figure`), trim paragraphs.
- Check 375 / 768 / 1440 on both routes: no horizontal overflow, chapter links work, portfolio has no consultancy links, clean build.
