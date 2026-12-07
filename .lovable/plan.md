# TEDxFika case: fix alignment and rhythm

Applies to `/work/tedxfika` and `/portfolio/tedxfika` (shared case body). Copy and facts unchanged. Layout, fonts and colours stay as they are.

## What looks off today

1. **Two left edges.** Text in the box graphics (constraints, ladder, concept filter) is indented, but the problem statement, the run sheet text and the "90-minute gathering" line sit right on the page edge. The eye jumps between edges.
2. **Captions float.** Graphics span the full width, but their captions start under the text column, so they look detached from what they describe.
3. **The problem statement sits inside the figure.** The large serif line under the constraints looks like a stray heading, not a part of the graphic.
4. **Chapter 03 stacks four graphics.** Ladder, concept filter, run sheet and ownership split come one after another, with uneven gaps. The order also breaks the story: the filter (how you chose) comes after the ladder (what you chose).
5. **Mixed visual weights.** Hairline boxes, a gold block, a ruled timeline and two full colour blocks all sit in one chapter. The ownership split's two solid blocks are the heaviest thing on the page, even though they carry the least content.
6. **Phone.** Ladder steps stack into four tall rows. The run sheet's 20:00 hugs the edge. Captions wrap under content with no clear gap.

## Changes

1. **One inner edge for every graphic.** Every graphic gets the same inner padding, so all text inside graphics lines up on one edge. The run sheet and its summary line get that padding too.
2. **Captions line up with their graphic.** On TEDxFika, captions start at the graphic's left edge, with the same gap below every graphic.
3. **Problem statement moves into the text.** It becomes a pull quote in chapter 02's text column, above the constraints, and the constraints graphic shows only the five boxes.
4. **Chapter 03 in story order, with even spacing.** Concept filter first (how we chose), then the ladder, then the run sheet and the ownership split (how it runs). Same gap between each.
5. **Lighter ownership split.** Two hairline boxes with a thin cobalt and gold top rule instead of two solid colour blocks. The gold "Chosen" block stays as the one colour moment in the chapter, so the closing "Reading it now" block keeps its weight.
6. **Phone fixes.** The ladder becomes a 2x2 grid, the run sheet gets side padding, and the caption spacing is evened out.

## Technical details

- Edits only `src/components/site/tedxfika-graphics.tsx` and `src/components/cases/tedxfika.tsx`. Shared `case-layout.tsx` stays untouched, so other cases are unaffected. The caption change goes through a small TEDxFika wrapper or a prop, not a global change.
- Uses the `CaseSection` `wide` slot for the chapter 03 graphics so they share one spacing scale.
- No em dashes, no new claims or numbers.
- Check at 375, 768 and 1440 with Playwright screenshots for edges, overflow and console errors. Read the build log, then commit.
