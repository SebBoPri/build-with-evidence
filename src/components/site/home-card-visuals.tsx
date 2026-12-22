/**
 * One drawn visual per home case card. Every label and figure here comes from
 * the case write-ups; nothing is illustrative data.
 */

const label = "text-[0.5625rem] font-semibold uppercase tracking-[0.14em]";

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
              className={`block size-[17px] rounded-full border-[3px] ${stop.last ? "border-personal-butter bg-personal-butter" : "border-personal-paper bg-personal-cobalt"}`}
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
            <li key={lane} className="flex items-center text-[clamp(1rem,1.5vw,1.25rem)] font-semibold leading-tight tracking-[-0.04em]">
              {lane}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Data quality: dashboard panel built from the three confirmed figures. */
export function DataQualityPanel() {
  return (
    <dl className="rounded-xl bg-personal-dark p-5 text-personal-paper md:p-6">
      <div>
        <dt className={`${label} text-personal-paper/75`}>Issues surfaced</dt>
        <dd className="mt-2 text-[clamp(3rem,6vw,4.75rem)] font-semibold leading-[0.9] tracking-[-0.07em] tabular-nums">
          10,000+
        </dd>
      </div>
      <div className="mt-6 border-t border-personal-paper/15 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <dt className={`${label} text-personal-paper/75`}>Identified and resolved before go-live</dt>
          <dd className="text-2xl font-semibold leading-none tracking-[-0.05em] tabular-nums text-personal-butter">8,000+</dd>
        </div>
        <div aria-hidden="true" className="mt-3 h-3 rounded-full bg-personal-paper/15">
          <div className="h-full w-4/5 rounded-full bg-personal-butter" />
        </div>
      </div>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-personal-paper/15 pt-5">
        <dt className={`${label} text-personal-paper/75`}>People in the remediation team</dt>
        <dd className="flex items-center gap-3">
          <span aria-hidden="true" className="grid grid-cols-5 gap-1">
            {Array.from({ length: 10 }, (_, index) => (
              <span key={index} className="size-2 rounded-full bg-personal-paper" />
            ))}
          </span>
          <span className="text-2xl font-semibold leading-none tracking-[-0.05em] tabular-nums">10</span>
        </dd>
      </div>
    </dl>
  );
}

const spotifyFeatures: { name: string; rank?: string }[] = [
  { name: "Just ask Spotify", rank: "1" },
  { name: "Superfan ticketing", rank: "2" },
  { name: "AI covers and remixes", rank: "3" },
  { name: "Never lose the plot between books" },
  { name: "Prompted playlist for audiobooks" },
  { name: "AI-powered self-publishing" },
  { name: "Personal podcast creation" },
];

/** Spotify: the seven features in scope, three ranked, four not tested in the research. */
export function SpotifyChipsVisual() {
  return (
    <div>
      <p className={`${label} text-personal-paper/75`}>12 interviews · 7 features · 3 ranked</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {spotifyFeatures.map((feature) => (
          <li
            key={feature.name}
            className={
              feature.rank
                ? "inline-flex items-center gap-2 rounded-full bg-personal-paper py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-personal-dark"
                : "inline-flex items-center rounded-full border border-dashed border-personal-paper/40 px-3.5 py-1.5 text-sm text-personal-paper/75"
            }
          >
            {feature.rank ? (
              <span className="grid size-6 place-items-center rounded-full bg-personal-coral text-xs font-semibold text-personal-dark">
                <span className="sr-only">Ranked </span>
                {feature.rank}
              </span>
            ) : null}
            {feature.name}
            {feature.rank ? null : <span className="sr-only"> (not tested in our research)</span>}
          </li>
        ))}
      </ul>
      <p aria-hidden="true" className="mt-3 text-xs text-personal-paper/75">Dashed: not tested in our research</p>
    </div>
  );
}
