/** Shared inner padding so every graphic's text sits on one edge. */
const CELL = "px-5 py-6 md:px-6 md:py-7";

/** Proposed engagement steps, not observed guest behaviour. */
export function EngagementLadder() {
  return (
    <ol className="grid grid-cols-2 gap-px bg-hairline md:grid-cols-4" aria-label="Proposed engagement ladder">
      {[
        ["01", "Attend", "Come to an evening"],
        ["02", "Participate", "Join the conversation"],
        ["03", "Contribute", "Host a table next month"],
        ["04", "Own", "Shape the community narrative"],
      ].map(([number, title, text]) => (
        <li key={number} className={`bg-background ${CELL}`}>
          <span className="font-mono text-xs text-case-highlight">{number} <span aria-hidden="true">→</span></span>
          <p className="mt-4 font-display text-xl text-foreground md:text-2xl">{title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Only the supplied start and end times are shown. */
export function EveningRunSheet() {
  return (
    <div className={`border-y border-hairline ${CELL}`}>
      <div className="flex items-baseline justify-between gap-4 font-mono text-sm text-case-highlight">
        <span>18:00</span><span className="text-xs text-muted-foreground">Evening window</span><span>20:00</span>
      </div>
      <ol className="mt-6 grid gap-6 sm:grid-cols-3">
        {[["One talk", "A screened TED Talk"], ["One question", "Tables of six, coffee and a bulle"], ["Next month", "Invite guests to host a table"]].map(([title, text], i) => (
          <li key={title} className="border-t-2 border-case-highlight pt-4">
            <p className="font-mono text-xs text-muted-foreground">0{i + 1}</p>
            <p className="mt-3 font-display text-xl text-foreground">{title}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted-foreground">90-minute gathering · 35 guests maximum · 50 SEK · Two volunteers</p>
    </div>
  );
}

export function OwnershipSplit() {
  return (
    <dl className="grid gap-px bg-hairline sm:grid-cols-2">
      <div className={`border-t-2 border-case-highlight bg-background ${CELL}`}>
        <dt className="font-display text-xl text-foreground md:text-2xl">TEDxStockholm</dt>
        <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">The format and the brand</dd>
      </div>
      <div className={`border-t-2 border-brand-gold bg-background ${CELL}`}>
        <dt className="font-display text-xl text-foreground md:text-2xl">The community</dt>
        <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">The narrative</dd>
      </div>
    </dl>
  );
}

/** Constraints surfaced in the organiser interviews. */
export function ConstraintMap() {
  const items = [
    ["Budget", "No budget for a new programme"],
    ["People", "Run entirely by volunteers"],
    ["Data", "No baseline data on the audience"],
    ["Audience", "Attendees used to watching, not taking part"],
    ["Rhythm", "One flagship event a year"],
  ];
  return (
    <dl className="grid grid-cols-2 gap-px bg-hairline lg:grid-cols-5">
      {items.map(([label, text]) => (
        <div key={label} className={`bg-background last:col-span-2 lg:last:col-span-1 ${CELL}`}>
          <dt className="label-mono text-case-highlight">{label}</dt>
          <dd className="mt-3 text-sm leading-relaxed text-foreground">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Starting assumptions and the one the team chose to test first. */
export function AssumptionShift() {
  return (
    <div className="grid gap-px bg-hairline md:grid-cols-[2fr_1fr]">
      <div className={`bg-background ${CELL}`}>
        <p className="label-mono text-muted-foreground">Starting assumptions</p>
        <ol className="mt-4 space-y-3 text-sm text-foreground">
          <li><span className="font-mono text-xs text-case-highlight">01</span> People are not engaging</li>
          <li><span className="font-mono text-xs text-case-highlight">02</span> There is no community</li>
          <li><span className="font-mono text-xs text-case-highlight">03</span> The content is not attractive enough</li>
        </ol>
      </div>
      <div className={`bg-case-highlight text-case-highlight-foreground ${CELL}`}>
        <p className="label-mono text-case-highlight-foreground/70">Riskiest assumption</p>
        <p className="mt-4 font-display text-xl leading-snug">That engagement is the main problem.</p>
        <p className="mt-4 text-sm text-case-highlight-foreground/80">What would change our mind? Facts.</p>
      </div>
    </div>
  );
}

/** Directions explored before converging. No rejection reasons beyond the shared constraints. */
export function ConceptFilter() {
  return (
    <div className="grid items-stretch gap-px bg-hairline md:grid-cols-3">
      <div className={`bg-background ${CELL}`}>
        <p className="label-mono text-muted-foreground">Explored</p>
        <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
          <li>Discussion threads on a forum</li>
          <li>Messaging channels with a one-page kit</li>
          <li>Corporate partner sponsorship</li>
          <li>Speaker-led hangouts</li>
        </ul>
      </div>
      <div className={`bg-background ${CELL}`}>
        <p className="label-mono text-muted-foreground">Filtered by</p>
        <ul className="mt-4 space-y-2 text-sm text-foreground">
          <li>No budget</li>
          <li>Low organiser overhead</li>
          <li>Keeps itself going</li>
        </ul>
      </div>
      <div className={`bg-brand-gold text-brand-ink ${CELL}`}>
        <p className="label-mono text-brand-ink/70">Chosen</p>
        <p className="mt-4 font-display text-2xl leading-snug">One talk, one question, one room.</p>
      </div>
    </div>
  );
}
