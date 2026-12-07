# Data quality case: visuals and stronger narrative

Applies to both `/work/data-quality-migration` and `/portfolio/data-quality-migration` (shared case body). Uses only facts already on the page: 10,000+ issues surfaced, 8,000+ identified and resolved before go-live, Power BI monitoring, HR business partners prioritised, HR shared services remediated, prevention process set up, payroll ran without problems, root causes not tracked over time.

## What changes

1. Chapter 02, "Making it visible": replace the abstract dots illustration with a coded "from gut feeling to a number" figure. Before: "Concern, scale unknown". After: "10,000+ issues, one shared view". Short paragraph on what the dashboard gave each audience: stakeholders a shared view of scale, the remediation team a list to work through.
2. Chapter 03, "From measurement to action": replace the AI process illustration with a coded remediation loop: Detect (Power BI checks) → Prioritise (HR business partners, by impact) → Fix (HR shared services) → Prevent (process change fed back). Add an ownership strip naming who did what, so the operating model is visible.
3. Chapter 04, "The outcome": add a coded funnel: 10,000+ surfaced → 8,000+ identified and resolved before go-live → payroll ran without problems. Label it plainly; no percentages or dates beyond what exists.
4. Chapter 05, "What I'd do differently today": add a small proposed-format card (clearly tagged "Proposed, not done"): track recurring error types over time → find the processes producing them → fix at the point of entry. Keeps proposals separate from observed outcomes.
5. Keep the AI review-meeting opening image with its disclosure tag. Light copy tightening in chapters 01 to 03 to show product ownership (framing risk, prioritising under a deadline, owning the process), within 400 to 700 words.

## Not included until you supply it

A severity or category breakdown of the 10,000+ issues (for example payroll, org structure, employment history). It would make the strongest recruiter signal, but I will not invent tiers or counts. If you share the real categories, it becomes a triage figure in chapter 03.

## Technical details

- New module `src/components/site/dq-graphics.tsx` with `VisibilityShift`, `RemediationLoop`, `ResolutionFunnel`, `PreventionProposal`; semantic tokens only, gold accent (`text-brand-gold-text`) to match the case.
- Edit `src/components/cases/data-quality-migration.tsx`: swap the two figures, use `CaseSection` `wide` slot for the loop and funnel. Remove now-unused `hero-dq` and `dq-process` imports (asset files stay).
- Constraints: no em dashes, no "critical", no client system names, numbers framed around the work.
- Check 375 / 768 / 1440 on both routes for overflow and console errors; read build log; commit.
