# Sälmagen case: visuals that show the design reasoning

Applies to both `/work/salmagen` and `/portfolio/salmagen` (shared case body). Uses only facts already on the page. My earlier suggestions included figures that are not in your material (webbing ratings, time windows, body weights, carabiners); those are left out.

## What changes

1. Chapter 02, "The real problem": a coded two-part figure, "Two people, two failures". Left: the person in the water (cold, frightened, decision-making failing, so instructions do not help). Right: the person pulling (soaked winter gear is heavy, a random backpack loop was never meant to lift a person, the ice edge resists). Below both, one line: the shoulder points answer both halves.
2. Chapter 03, "What we did": a coded "Two contexts, two interfaces" comparison. Mounting side: calm, at home, printed label, can be learned. Emergency side: in the water, two reachable points, both correct, nothing to read. Replaces the "Interface split by stress level" bullet so the idea is not stated twice.
3. Chapter 03: a coded load path comparison, no numbers. Improvised: line on any loop, pull through webbing not meant to lift a person, no quality control. Sälmagen: two shoulder points, load through the vest, identical vests that can be specified and quality controlled, buoyancy rights a face-down person, low-friction front glides over the edge. Replaces the "Requirements from failure modes" bullet.
4. Chapter 05, "Reading it now": turn the two secondary assumptions into a sequenced list with the wear test as 1. Order: 1 wear over own backpack on ordinary tours (existing test and kill-line), 2 does the low-friction front reduce pulling force, 3 can the design depend on a backpack the team does not control. Tagged "Proposed, not done". Tests for 2 and 3 are left blank unless you supply them.
5. Keep both photos and the sketch, with their captions. Copy unchanged apart from removing the two replaced bullets.

## Needs your input (optional)

How you would test assumptions 2 and 3 today, and their kill-lines. Without them, those rows show only the assumption.

## Technical details

- New module `src/components/site/salmagen-graphics.tsx` with `TwoFailures`, `TwoContexts`, `LoadPath`, `AssumptionSequence`; semantic tokens, cobalt accent (`text-case-highlight`).
- Edit `src/components/cases/salmagen.tsx`; use `CaseSection` `wide` slot for the comparisons.
- Constraints: no em dashes, no "critical", no invented numbers.
- Check 375 / 768 / 1440 on both routes for overflow and console errors; read build log; commit.
