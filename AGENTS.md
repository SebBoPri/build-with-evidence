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
- Work detail pages reuse `src/components/site/case-layout.tsx` for chapter navigation, typography, summaries and closing links; case-specific coded graphics stay in focused site modules.
- Case bodies live in `src/components/cases/` and share one four-section structure (challenge, contribution, outcome, learning) built from `CaseIntro`, `CaseSection` and `CaseLearning`, with no chapter bar, so every case reads the same way.
- All six cases have canonical routes under `/work/*`, including Femea; `/portfolio/*` routes are permanent redirects, never separate case renderers.

## Personal portfolio rebuild
- The site is one personal portfolio. The home page follows the supplied mixed-card prototype, with calm hierarchy, readable metadata, limited accents and no duplicated personal statements.
