/** Figures from the fictional Hyper Island course dataset. Targets, not outcomes. */
export function ChannelCost() {
  const rows: [string, string, number][] = [
    ["Shop", "30%", 30],
    ["Customer service and kiosks", "12 to 15%", 15],
    ["Gate", "5%", 5],
    ["App", "2%", 2],
  ];
  return (
    <ul className="space-y-5" aria-label="Cost per ticket sale by channel">
      {rows.map(([label, value, width]) => (
        <li key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
          <span className="min-w-0 text-sm text-foreground/90">{label}</span>
          <span className="font-mono text-sm text-case-highlight">{value}</span>
          <span className="col-span-2 block h-2 bg-hairline">
            <span className="block h-2 bg-case-highlight" style={{ width: `${(width / 30) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function AdoptionFunnel() {
  return (
    <ol className="grid gap-px bg-hairline sm:grid-cols-3" aria-label="Adoption among 100 app users">
      {[
        ["100", "App users"],
        ["14", "Scanned their SL card into the app"],
        ["3", "Topped up the card in the app"],
      ].map(([n, text]) => (
        <li key={text} className="bg-background px-5 py-7 md:px-6">
          <p className="font-display text-5xl text-case-highlight">{n}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export function StrategyTargets() {
  return (
    <dl className="grid gap-px bg-hairline sm:grid-cols-3">
      {[
        ["App share of card revenue", "4.9%", "30%"],
        ["Scan failures", "12.5%", "under 5%"],
        ["Lost cards, share of support cases", "39%", "26%"],
      ].map(([label, from, to]) => (
        <div key={label} className="bg-background px-5 py-7 md:px-6">
          <dt className="label-mono">{label}</dt>
          <dd className="mt-4 font-display text-2xl text-foreground">
            {from} <span aria-hidden="true" className="text-case-highlight">→</span>
            <span className="sr-only">to</span> {to}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function StatGrid({ items, label }: { items: [string, string][]; label: string }) {
  const cols = items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3";
  return (
    <ul className={`grid gap-px bg-hairline ${cols}`} aria-label={label}>
      {items.map(([n, text]) => (
        <li key={text} className="bg-background px-5 py-6 md:px-6">
          <p className="font-display text-4xl text-case-highlight md:text-5xl">{n}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export function ResearchScope() {
  return (
    <StatGrid
      label="Research scope"
      items={[
        ["9", "Course datasets"],
        ["~2M", "Rows of purchases, app events and gate validations"],
        ["1,500", "Riders in the survey"],
        ["4,326", "Support cases"],
      ]}
    />
  );
}

export function BriefBox() {
  return (
    <div className="grid gap-px bg-hairline md:grid-cols-[2fr_1fr]">
      <div className="bg-background px-5 py-6 md:px-6">
        <p className="label-mono">The brief: two priorities</p>
        <ol className="mt-4 space-y-2 text-base text-foreground">
          <li><span className="mr-3 font-mono text-sm text-case-highlight">1</span>Increase adoption and retention</li>
          <li><span className="mr-3 font-mono text-sm text-case-highlight">2</span>Turn that use into value for SL</li>
        </ol>
      </div>
      <div className="bg-background px-5 py-6 md:px-6">
        <p className="label-mono">Out of scope</p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Prices, ticket products, gates, marketing, timetables</p>
      </div>
    </div>
  );
}

export function CostTrap() {
  return (
    <StatGrid
      label="Where the cost sits"
      items={[
        ["47%", "Of ticket revenue comes from the physical SL card"],
        ["76%", "Of card top-ups happen in shops, at about 30% commission"],
        ["39%", "Of support cases are about lost cards"],
      ]}
    />
  );
}

export function BeforeAfter() {
  const rows: [string, number][] = [["Before the redesign", 60], ["After the redesign", 34]];
  return (
    <div>
      <p className="label-mono">App opens that included a departure board</p>
      <ul className="mt-5 space-y-4">
        {rows.map(([label, v], i) => (
          <li key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
            <span className="min-w-0 text-sm text-foreground/90">{label}</span>
            <span className="font-mono text-sm text-case-highlight">{v}%</span>
            <span className="col-span-2 block h-2 bg-hairline">
              <span className={`block h-2 ${i === 0 ? "bg-foreground/40" : "bg-case-highlight"}`} style={{ width: `${v}%` }} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SeasonCompare() {
  return (
    <div className="grid gap-px bg-hairline sm:grid-cols-2">
      {[
        ["July 2025", "−26%", "Recovered in August"],
        ["July 2026", "−47%", "Still 46% below 2025 in October"],
      ].map(([year, drop, note], i) => (
        <div key={year} className="bg-background px-5 py-6 md:px-6">
          <p className="label-mono">{year}, single tickets</p>
          <p className={`mt-3 font-display text-4xl ${i === 1 ? "text-case-highlight" : "text-foreground"}`}>{drop}</p>
          <p className="mt-2 text-sm text-muted-foreground">{note}</p>
        </div>
      ))}
    </div>
  );
}

export function DailyRiders() {
  return (
    <div>
      <p className="label-mono">Daily riders, the main segment</p>
      <ul className="mt-5 space-y-4" aria-label="Daily riders' share">
        {([["of SL cards", 48], ["of trips", 73], ["of revenue", 67]] as [string, number][]).map(([label, v]) => (
          <li key={label} className="grid grid-cols-[4rem_minmax(0,1fr)] items-center gap-4">
            <span className="font-display text-2xl text-case-highlight">{v}%</span>
            <span className="min-w-0">
              <span className="block text-sm text-foreground/90">{label}</span>
              <span className="mt-2 block h-2 bg-hairline"><span className="block h-2 bg-case-highlight" style={{ width: `${v}%` }} /></span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FeatureChoice() {
  const chosen = [
    ["Card top-up", "Moves top-ups away from 30% shop commission"],
    ["Card scanning", "Top-up needs a working scan first"],
    ["Saved stops", "Gives riders a daily reason to open the app"],
  ];
  const rejected = [
    ["Better trip planner", "62% of riders already plan in Google Maps"],
    ["Crowding information", "Only 32% rated it important"],
  ];
  return (
    <div className="grid gap-px bg-hairline md:grid-cols-2">
      <div className="bg-background px-5 py-6 md:px-6">
        <p className="label-mono">Chosen, in order</p>
        <ol className="mt-5 space-y-4">
          {chosen.map(([f, why], i) => (
            <li key={f} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-2">
              <span className="font-mono text-sm text-case-highlight">0{i + 1}</span>
              <span className="min-w-0"><span className="block text-base text-foreground">{f}</span><span className="block text-sm text-muted-foreground">{why}</span></span>
            </li>
          ))}
        </ol>
      </div>
      <div className="bg-background px-5 py-6 md:px-6">
        <p className="label-mono">Rejected</p>
        <ul className="mt-5 space-y-4">
          {rejected.map(([f, why]) => (
            <li key={f}><span className="block text-base text-muted-foreground line-through">{f}</span><span className="block text-sm text-muted-foreground">{why}</span></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SavingsModel() {
  return (
    <div className="grid gap-px bg-hairline sm:grid-cols-2">
      <div className="bg-background px-5 py-6 md:px-6">
        <p className="label-mono">Per SEK 1M moved from shops to the app</p>
        <p className="mt-3 font-display text-4xl text-case-highlight">~SEK 280k</p>
        <p className="mt-2 text-sm text-muted-foreground">saved in commission</p>
      </div>
      <div className="bg-background px-5 py-6 md:px-6">
        <p className="label-mono">If 10 to 50% of shop renewals move</p>
        <p className="mt-3 font-display text-4xl text-case-highlight">SEK 0.4 to 2.0M</p>
        <p className="mt-2 text-sm text-muted-foreground">saved a year, estimate on course data</p>
      </div>
    </div>
  );
}

export function WordCuts() {
  const rows: [string, string, number, number][] = [
    ["Strategy", "1,223 → 1,025 words", 1223, 1025],
    ["Feature and work plan", "about 2,380 → 1,000 words", 2380, 1000],
  ];
  return (
    <ul className="space-y-5" aria-label="Words cut in editing">
      {rows.map(([label, value, from, to]) => (
        <li key={label} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2">
          <span className="min-w-0 text-sm text-foreground/90">{label}</span>
          <span className="font-mono text-xs text-muted-foreground">{value}</span>
          <span className="relative col-span-2 block h-2 bg-hairline" style={{ width: `${(from / 2380) * 100}%` }}>
            <span className="block h-2 bg-case-highlight" style={{ width: `${(to / from) * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}
