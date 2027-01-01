/** An illustrative requirements flow, not a client roadmap or project artefact. */
export function BankPlatformVisual() {
  return (
    <div aria-hidden="true" className="w-full max-w-64 space-y-2.5 px-3 py-4 text-personal-ink">
      {["Team needs", "Business value", "Clear requirements"].map((label, index) => (
        <div key={label}>
          {index > 0 ? <div className="mx-auto mb-2.5 h-3 w-px bg-personal-ink/30" /> : null}
          <div className="rounded-lg border border-personal-ink/20 bg-personal-paper/60 px-3 py-2 text-center text-xs font-medium">{label}</div>
        </div>
      ))}
    </div>
  );
}