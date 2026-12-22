<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Case pages
- Work detail pages reuse `src/components/site/case-layout.tsx`, including placeholder entries, to keep navigation, typography and closing links consistent without inventing case content.
- Case-specific coded graphics live in focused site modules, keeping proposed formats separate from shared case layout and observed outcomes.
- Case bodies live in `src/components/cases/` and are rendered by both `/work/*` and `/portfolio/*`; a `SiteVariantContext` swaps header, closing and footer so the portfolio never links to the consultancy site.
- `CaseIntro` applies personal contribution fields, legacy-field replacement and team metadata only in the portfolio variant, so shared case content preserves Work summaries.
- Portfolio-only cases use `PortfolioCaseSlug` and a route under `/portfolio`; do not invent matching Work routes, so the consultancy archive remains independent.

## Personal portfolio rebuild
- The approved destination is one personal portfolio with all six canonical cases under `/work/*` and redirects from `/portfolio/*`; the home page follows the supplied mixed-card prototype, because the user chose to replace the consultancy site and fold the portfolio into it.
