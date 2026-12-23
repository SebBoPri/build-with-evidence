# Case studies: replace report labels with story-led headings

## Scope

Refine only the four section headings on each of the six canonical case pages. Keep every paragraph, lead, figure, caption, metadata field, section number, route, card and Next case link unchanged.

Keep `The challenge` as the opening anchor and `Looking back` as the reflection anchor across the cases. Make the key work or decision and outcome headings specific to each project.

## New headings

| Case | 01 | 02 | 03 | 04 |
| --- | --- | --- | --- | --- |
| SL app strategy | The challenge | Finding the opportunity | What we delivered | Looking back |
| Femea | The challenge | From awareness to navigation | What the prototype showed | Looking back |
| Data quality | The challenge | Making the risk measurable | Resolved before go-live | Looking back |
| Spotify | The challenge | Letting evidence set the ranking | What we recommended | Looking back |
| Sälmagen | The challenge | Designing out the wrong choice | A prototype, not a proven product | Looking back |
| TEDxFika | The challenge | Choosing one workable format | What we pitched | Looking back |

These headings preserve the existing story distinctions: the problem, the discovery or decision, what came out of it, and what Sebastian would do differently now.

## Implementation

1. Update the `title` values for sections 01 to 03 in each file under `src/components/cases/`, using the table above.
2. Change the shared reflection heading in `CaseLearning` from `04 / What I learned` to `04 / Looking back`.
3. Preserve the existing section IDs, including `contribution`, `outcome` and `learned`, so any current anchors continue to work.
4. Do not change body copy, headline leads, visuals, spacing, typography, colours, responsive behaviour or case metadata.
5. Keep the saved case-writing guidance aligned with this narrative heading convention.

## Technical details

- The six case body files supply headings through the existing `CaseSection` props, so no layout or component API change is needed for sections 01 to 03.
- `CaseLearning` currently owns the hard-coded `04 / What I learned` label in `src/components/site/case-layout.tsx`; this requires one shared text change.
- No routes, generated files, dependencies, data or server code are involved.

## Verification

1. Confirm each of the six case pages shows the four approved headings in the correct order and retains section numbers 01 to 04.
2. Confirm all existing paragraphs, leads, figures and captions remain present and unchanged.
3. Check all six pages at 375px, 768px and 1440px for heading wrapping, overflow and layout regressions.
4. Read the build result and fix any reported errors.
