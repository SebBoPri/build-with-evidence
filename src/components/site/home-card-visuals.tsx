/**
 * One drawn visual per home case card. Every label and figure here comes from
 * the case write-ups; nothing is illustrative data.
 */

const label = "text-[0.6875rem] font-semibold uppercase tracking-[0.11em]";

const slStops = [
  { name: "Shop", cost: "30%", last: false },
  { name: "Gate", cost: "5%", last: false },
  { name: "App", cost: "about 2%", last: true },
];

/** SL: sales channels as stops on a transit line, with the cost of a sale at each. */
export function SlLineVisual() {
  return (
    <div>
      <p className={`${label} opacity-80`}>Cost of a ticket sale, by channel</p>
      <ol className="relative mt-6 grid grid-cols-3">
        <span aria-hidden="true" className="absolute left-2 right-[16%] top-[7px] h-[3px] rounded-full bg-personal-paper/35" />
        {slStops.map((stop) => (
          <li key={stop.name} className="relative pr-3">
            <span
              aria-hidden="true"
              className={`block size-[17px] rounded-full border-[3px] ${stop.last ? "border-personal-coral bg-personal-coral" : "border-personal-paper bg-personal-cobalt"}`}
            />
            <p className="mt-4 text-[clamp(1.5rem,3.2vw,2.75rem)] font-semibold leading-none tracking-[-0.06em] tabular-nums">
              {stop.cost}
            </p>
            <p className="mt-2 text-xs opacity-80">{stop.name}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const lanes = ["Comes to you", "Ask your vårdcentral", "Do it yourself"];

/** Femea: one starting point, three lanes. */
export function FemeaLanesVisual() {
  return (
    <div>
      <p className={`${label} text-personal-muted`}>One question, three lanes</p>
      <div className="mt-4 flex items-stretch gap-3">
        <svg aria-hidden="true" viewBox="0 0 72 144" className="h-36 w-[4.5rem] shrink-0 text-personal-ink">
          <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M8 72 C 36 72, 34 24, 64 24" />
            <path d="M8 72 H 64" />
            <path d="M8 72 C 36 72, 34 120, 64 120" />
          </g>
          <circle cx="8" cy="72" r="5" className="fill-personal-coral" />
          <circle cx="64" cy="24" r="4" className="fill-personal-cobalt" />
          <circle cx="64" cy="72" r="4" className="fill-personal-cobalt" />
          <circle cx="64" cy="120" r="4" className="fill-personal-cobalt" />
        </svg>
        <ol className="grid h-36 min-w-0 flex-1 grid-rows-3">
          {lanes.map((lane) => (
            <li key={lane} className="flex items-center text-[clamp(1rem,1.5vw,1.25rem)] font-semibold leading-tight tracking-[-0.035em]">
              {lane}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Data quality: the three confirmed figures, set directly into the card. */
export function DataQualityPanel() {
  return (
    <dl className="text-personal-ink">
      <div>
        <dt className={`${label} text-personal-ink/65`}>Issues surfaced</dt>
        <dd className="mt-2 font-display text-[clamp(3rem,6vw,4.75rem)] italic leading-[1] tracking-[-0.045em] text-personal-cobalt tabular-nums">
          10,000+
        </dd>
      </div>
      <div className="mt-5 flex items-end justify-between gap-4 border-t border-personal-ink/15 pt-4">
        <dt className="max-w-48 text-xs leading-relaxed text-personal-ink/70">Identified and resolved before go-live</dt>
        <dd className="text-3xl font-semibold leading-none tracking-[-0.05em] tabular-nums">8,000+</dd>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-personal-ink/15 pt-4">
        <dt className="text-xs text-personal-ink/70">People in the remediation team</dt>
        <dd className="text-sm font-semibold tabular-nums">10</dd>
      </div>
    </dl>
  );
}

const rankedFeatures = [
  ["1", "Just ask Spotify"],
  ["2", "Superfan ticketing"],
  ["3", "AI covers and remixes"],
] as const;

/** Spotify: the three ranked picks, with the remaining research scope summarised. */
export function SpotifyChipsVisual() {
  return (
    <div>
      <p className={`${label} text-personal-muted`}>12 interviews · 7 features · 3 ranked</p>
      <ol className="mt-5">
        {rankedFeatures.map(([rank, name]) => (
          <li key={rank} className="flex items-center gap-3 border-t border-personal-line py-3 text-sm font-medium">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-personal-cobalt text-xs font-semibold text-personal-paper">
              <span className="sr-only">Ranked </span>
              {rank}
            </span>
            {name}
          </li>
        ))}
      </ol>
      <p className="mt-2 text-xs leading-relaxed text-personal-muted">4 more features were not tested in our research.</p>
    </div>
  );
}
