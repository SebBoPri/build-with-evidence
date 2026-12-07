import { cn } from "@/lib/utils";

const gold = "text-brand-gold-text";

/** Before and after: a concern nobody could size becomes one shared number. */
export function VisibilityShift() {
  const cols = [
    ["Before", "A concern", "Scale unknown. No shared picture of how many issues, where, or what to fix first."],
    ["After", "10,000+ issues", "One shared view in Power BI. A list stakeholders could agree on and work through."],
  ] as const;
  return (
    <div className="grid gap-px bg-hairline md:grid-cols-[1fr_auto_1fr]">
      {cols.map(([label, value, text], i) => (
        <div key={label} className={cn("bg-background px-6 py-8 md:px-8 md:py-10", i === 1 && "md:order-3")}>
          <p className="label-mono">{label}</p>
          <p className={cn("mt-4 font-display text-4xl leading-none md:text-5xl", i === 1 ? gold : "text-foreground/45")}>
            {value}
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-foreground/80">{text}</p>
        </div>
      ))}
      <div aria-hidden="true" className={cn("flex items-center justify-center bg-background py-2 text-2xl md:order-2 md:px-6", gold)}>
        <span className="md:hidden">&darr;</span>
        <span className="hidden md:inline">&rarr;</span>
      </div>
    </div>
  );
}

const loop = [
  ["01", "Detect", "Power BI checks flag issues in the HR data"],
  ["02", "Prioritise", "HR business partners rank them by impact"],
  ["03", "Fix", "HR shared services correct them at the source"],
  ["04", "Prevent", "Process changes stop the same issues returning"],
] as const;

const owners = [
  ["Me, Product Owner", "Owned the solution and drove the remediation work"],
  ["HR business partners", "Decided what mattered most"],
  ["HR shared services", "Did the corrections"],
] as const;

/** The remediation loop and who owned each part of it. */
export function RemediationLoop() {
  return (
    <div>
      <p className="label-mono">The remediation loop</p>
      <ol className="mt-4 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
        {loop.map(([n, step, text]) => (
          <li key={n} className="bg-background px-5 py-6">
            <span className={cn("font-mono text-xs", gold)}>{n}</span>
            <p className="mt-3 font-display text-2xl text-foreground">{step}</p>
            <p className="mt-2 text-sm leading-snug text-foreground/75">{text}</p>
          </li>
        ))}
      </ol>
      <p className={cn("mt-3 text-right text-xs", gold)}>&#8635; Prevent feeds back into Detect</p>
      <p className="label-mono mt-10">Who owned what</p>
      <dl className="mt-4 grid gap-px bg-hairline md:grid-cols-3">
        {owners.map(([who, what]) => (
          <div key={who} className="bg-background px-5 py-5">
            <dt className="text-sm font-medium text-foreground">{who}</dt>
            <dd className="mt-1 text-sm text-foreground/75">{what}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** From issues surfaced to a clean go-live. */
export function ResolutionFunnel() {
  const rows = [
    ["10,000+", "issues surfaced", "w-full"],
    ["8,000+", "identified and resolved before go-live", "w-4/5"],
    ["Payroll", "ran without problems after the migration", "w-3/5"],
  ] as const;
  return (
    <div className="space-y-2">
      {rows.map(([value, label, width], i) => (
        <div
          key={value}
          className={cn(
            "flex flex-col gap-1 px-5 py-5 sm:flex-row sm:items-baseline sm:gap-5 md:px-7",
            width,
            "max-sm:w-full",
            i === 1 ? "bg-brand-gold text-brand-ink" : "border border-hairline bg-background",
          )}
        >
          <span className="font-display text-3xl leading-none md:text-4xl">{value}</span>
          <span className={cn("text-sm", i === 1 ? "text-brand-ink/85" : "text-foreground/75")}>{label}</span>
        </div>
      ))}
    </div>
  );
}

/** What I would add today. Proposed, not done on the project. */
export function PreventionProposal() {
  const steps = ["Track recurring error types over time", "Find the processes producing them", "Fix at the point of entry"];
  return (
    <div className="mt-10 border border-brand-ink/25 px-5 py-6 md:px-7">
      <p className="label-mono text-brand-ink">Proposed, not done</p>
      <ol className="mt-4 grid gap-4 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s} className="text-sm leading-snug text-brand-ink">
            <span className="font-mono text-xs">0{i + 1}</span>
            <p className="mt-1">{s}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
