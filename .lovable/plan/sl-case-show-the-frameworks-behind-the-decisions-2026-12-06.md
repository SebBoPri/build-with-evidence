# SL case: show the frameworks behind the decisions

Add four framework graphics to the SL app case so a hiring manager sees the method, not just the conclusions. Applies to both /work/sl-app-strategy and /portfolio/sl-app-strategy (shared page). Same layout, chapters and closing.

## Build order

**1. Rider segmentation grid (Chapter 03)**
- Replaces the current `DailyRiders` bars.
- Rows: Daily, Regular, Occasional, Visitors. Columns: SL card, app ticket, contactless tap. Each cell shaded by share of riders.
- Row totals on the right: share of riders, trips, revenue (Daily 53 / 73 / 67, Regular 13 / 19 / 20, Occasional 32 / 8 / 13, Visitors 3).
- Daily x SL card cell (30%) highlighted, with a one-line takeaway: the cohort we built for.
- On phones it becomes stacked cards per segment, so nothing scrolls sideways.

**2. TARS comparison (Chapter 02)**
- Sits next to the existing 100 → 14 → 3 figure, which it extends.
- Three rows, one per feature: Top-up (100 → 3 → 2 → under 1), Card scanning (100 → 14 → 13 → 2), Departures (100 → 93 → 90 → 43). Columns: Target, Adopted, Retained, Satisfied.
- Short label on what each row tells you: discovery problem, quality problem, healthy habit.
- One paragraph in the chapter shrinks to point at it.

**3. Impact vs urgency matrix (Chapter 03)**
- Replaces the chosen/rejected list with a 2x2 plotting the seven features by their scores (Top-up 5.2/3, Scan 4.4/7, Saved stops 4.6/5, Wallet card 5.4/3, Digital card 5.0/1, Quick buy 4.4/1, Disruption alerts 4.6/1).
- Chosen three in accent colour, others muted. Below it, a small legend naming the five impact factors (opportunity size, strategic link, problem severity, business impact in SEK, frequency).
- The Google Maps and crowding rejections stay as one short line, since they were cut before scoring.
- On phones: a ranked list with impact and urgency values instead of the plot.

**4. Gated roadmap (Chapter 04)**
- Three-phase timeline Q4 2026 to Q1 2028: Phase 1 fixed (fix scanning, restore saved stops), Phase 2 fixed (launch top-up, test lost-card balance recovery), Phase 3 gated on targets (scale top-up toward 30%, evaluate Wallet and digital card).
- Gate markers between phases show the metric that must be hit to continue.
- Horizontal on desktop, vertical on phones.

## Copy rules
- All numbers taken from your slides, strategy document and work plan; nothing invented.
- Fictional-data note stays. No em dashes, never "critical".
- Conflict to resolve: the page now says daily riders hold 48% of SL cards, the slides say 53% of riders. Both may be right (cards vs riders); the grid will label which one it shows. 34% departures figure still awaits your confirmation.

## Technical details
- New components in `src/components/site/sl-app-graphics.tsx`: `SegmentGrid`, `TarsTable`, `PriorityMatrix`, `GatedRoadmap`. Tokens only (`case-highlight`, `hairline`, `muted-foreground`, `foreground`), same patterns as existing graphics. Remove `DailyRiders` and `FeatureChoice` once replaced.
- `src/components/cases/sl-app-strategy.tsx`: place graphics, trim the paragraphs they replace.
- Verify 375 / 768 / 1440 on both routes: no horizontal overflow, readable labels, portfolio has no consultancy links, clean build.
