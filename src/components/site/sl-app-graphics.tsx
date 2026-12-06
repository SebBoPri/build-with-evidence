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
