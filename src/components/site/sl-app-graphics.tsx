import { QuarterRoadmap, type RoadmapLane } from "@/components/site/quarter-roadmap";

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

const SEGMENTS: { name: string; card: number; app: number; tap: number; riders: string; trips: string; revenue: string }[] = [
  { name: "Daily", card: 30, app: 17, tap: 6, riders: "53%", trips: "73%", revenue: "67%" },
  { name: "Regular", card: 7, app: 2, tap: 5, riders: "13%", trips: "19%", revenue: "20%" },
  { name: "Occasional", card: 11, app: 6, tap: 15, riders: "32%", trips: "8%", revenue: "13%" },
];

function Cell({ v, hot }: { v: number; hot?: boolean }) {
  return (
    <span className={`flex h-14 items-center justify-center font-mono text-sm ${hot ? "bg-case-highlight text-case-highlight-foreground" : "text-foreground"}`} style={hot ? undefined : { backgroundColor: `color-mix(in oklab, var(--case-highlight) ${Math.round(v * 2.2)}%, transparent)` }}>
      {v}%
    </span>
  );
}

export function SegmentGrid() {
  return (
    <figure>
      <p className="label-mono">Segmentation: travel frequency x payment method, share of riders</p>
      <div className="mt-5 hidden md:block">
        <div className="grid grid-cols-[8rem_repeat(3,minmax(0,1fr))_repeat(3,4.5rem)] gap-px bg-hairline text-sm">
          {["", "SL card", "App ticket", "Tap", "Riders", "Trips", "Revenue"].map((h, i) => (
            <span key={i} className="bg-background px-3 py-2 label-mono">{h}</span>
          ))}
          {SEGMENTS.map((s) => (
            <div key={s.name} className="contents">
              <span className="flex items-center bg-background px-3 text-foreground">{s.name}</span>
              <span className="bg-background"><Cell v={s.card} hot={s.name === "Daily"} /></span>
              <span className="bg-background"><Cell v={s.app} /></span>
              <span className="bg-background"><Cell v={s.tap} /></span>
              {[s.riders, s.trips, s.revenue].map((x, i) => (
                <span key={i} className="flex items-center justify-center bg-background font-mono text-sm text-muted-foreground">{x}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <ul className="mt-5 grid gap-px bg-hairline md:hidden">
        {SEGMENTS.map((s) => (
          <li key={s.name} className="bg-background px-5 py-5">
            <p className="text-base text-foreground">{s.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.riders} of riders, {s.trips} of trips, {s.revenue} of revenue</p>
            <div className="mt-3 grid grid-cols-3 gap-px bg-hairline text-center">
              {([["SL card", s.card], ["App", s.app], ["Tap", s.tap]] as [string, number][]).map(([l, v]) => (
                <span key={l} className="bg-background"><span className="block pt-2 label-mono">{l}</span><Cell v={v} hot={s.name === "Daily" && l === "SL card"} /></span>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-muted-foreground">Visitors, 3% of riders, mostly tap. Highlighted: daily riders on the physical SL card, 30% of all riders and the segment we built for.</figcaption>
    </figure>
  );
}

export function TarsTable() {
  const rows: [string, string[], string][] = [
    ["Card top-up", ["100", "3", "2", "<1"], "Riders never find it"],
    ["Card scanning", ["100", "14", "13", "2"], "Riders stay, but are not satisfied"],
    ["Departures", ["100", "93", "90", "43"], "A healthy daily habit"],
  ];
  const heads = ["Target", "Adopted", "Retained", "Satisfied"];
  return (
    <figure>
      <p className="label-mono">TARS per feature, of 100 riders in the target group</p>
      <ul className="mt-5 grid gap-px bg-hairline">
        {rows.map(([f, vals, read]) => (
          <li key={f} className="grid gap-4 bg-background px-5 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1.3fr)] md:items-center md:gap-8 md:px-6">
            <span className="text-base text-foreground">{f}</span>
            <span className="grid grid-cols-4 gap-3">
              {vals.map((v, i) => (
                <span key={i} className="min-w-0">
                  <span className="block label-mono">{heads[i]}</span>
                  <span className={`mt-1 block font-display text-2xl ${i === 0 ? "text-muted-foreground" : "text-case-highlight"}`}>{v}</span>
                </span>
              ))}
            </span>
            <span className="text-sm text-muted-foreground">{read}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

const FEATURES: { f: string; impact: number; urgency: number; chosen?: boolean }[] = [
  { f: "Card scanning", impact: 4.4, urgency: 7, chosen: true },
  { f: "Saved stops", impact: 4.6, urgency: 5, chosen: true },
  { f: "Card top-up", impact: 5.2, urgency: 3, chosen: true },
  { f: "Wallet SL card", impact: 5.4, urgency: 3 },
  { f: "Digital SL card", impact: 5.0, urgency: 1 },
  { f: "Disruption alerts", impact: 4.6, urgency: 1 },
  { f: "Ticket quick buy", impact: 4.4, urgency: 1 },
];

export function PriorityMatrix() {
  const x = (u: number) => `${6 + (u / 8) * 88}%`;
  const y = (i: number) => `${92 - ((i - 4.2) / 1.4) * 84}%`;
  return (
    <figure>
      <p className="label-mono">Impact vs urgency, seven candidate features</p>
      <div className="mt-5 hidden gap-12 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-center">
      <div className="relative ml-6 aspect-[4/3] border-b border-l border-foreground/30">
        <span className="absolute inset-y-0 left-1/2 w-px bg-hairline" />
        <span className="absolute inset-x-0 top-1/2 h-px bg-hairline" />
        {FEATURES.map((p, i) => (
          <span key={p.f} aria-label={p.f} className={`absolute flex h-7 w-7 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full font-mono text-xs ${p.chosen ? "bg-case-highlight text-case-highlight-foreground" : "border border-foreground/30 bg-background text-muted-foreground"}`} style={{ left: x(p.urgency), bottom: `calc(100% - ${y(p.impact)})` }}>
            {i + 1}
          </span>
        ))}
        <span className="absolute -bottom-7 right-0 label-mono">Urgency →</span>
        <span className="absolute -left-1 top-0 -translate-x-full pr-2 label-mono [writing-mode:vertical-rl] rotate-180">Impact →</span>
      </div>
      <ol className="grid gap-px bg-hairline">
        {FEATURES.map((p, i) => (
          <li key={p.f} className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-baseline gap-3 bg-background py-2.5">
            <span className={`font-mono text-xs ${p.chosen ? "text-case-highlight" : "text-muted-foreground"}`}>{i + 1}</span>
            <span className={`min-w-0 text-sm ${p.chosen ? "text-foreground" : "text-muted-foreground"}`}>{p.f}</span>
            <span className="font-mono text-xs text-muted-foreground">{p.impact.toFixed(1)} / {p.urgency}</span>
          </li>
        ))}
      </ol>
      </div>
      <ol className="mt-5 grid gap-px bg-hairline md:hidden">
        {FEATURES.map((p) => (
          <li key={p.f} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 bg-background px-5 py-3">
            <span className={`min-w-0 ${p.chosen ? "text-foreground" : "text-muted-foreground"}`}>{p.f}</span>
            <span className={`font-mono text-xs ${p.chosen ? "text-case-highlight" : "text-muted-foreground"}`}>impact {p.impact.toFixed(1)} · urgency {p.urgency}</span>
          </li>
        ))}
      </ol>
      <figcaption className="mt-10 text-sm leading-relaxed text-muted-foreground">
        <span className="text-foreground">Chosen, in accent.</span> Impact scored on five factors: size of opportunity, strategic link, problem severity, business impact in SEK and frequency. Scanning ranks most urgent because top-up needs a working scan. A better trip planner and crowding information were cut before scoring: 62% already plan in Google Maps, and only 32% rated crowding important.
      </figcaption>
    </figure>
  );
}

export function GatedRoadmap() {
  const rows: [string, string, string, boolean][] = [
    ["Q4 2026", "Scan fix, saved card, top-up from the saved card", "Scan failures under 5% before top-up is promoted", true],
    ["Q1 2027", "Top-up onboarding to a test group, My Stops on the start screen", "Test group tops up more than other cardholders before full rollout", true],
    ["Q2 2027", "Wallet SL card if the gates accept it, disruption alerts, quick buy", "Go or no-go on Wallet from SL's answer on the gates", false],
    ["Q3 2027", "Disruption alerts, quick buy, block and restore", "Alerts reach riders who saved a stop", false],
    ["Q4 2027 to Q1 2028", "Block and restore a lost card, digital SL card", "", false],
  ];
  return (
    <figure>
      <p className="label-mono">Work plan: two fixed quarters, then each step waits on a checkpoint</p>
      <ol className="mt-5 grid gap-px bg-hairline lg:grid-cols-5">
        {rows.map(([q, ships, gate, fixed]) => (
          <li key={q} className="grid gap-3 bg-background px-5 py-6 sm:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1fr)] sm:gap-6 lg:flex lg:flex-col lg:gap-0 lg:px-4">
            <div>
              <p className="label-mono">{q}</p>
              <p className={`mt-2 inline-block border px-2 py-0.5 font-mono text-xs ${fixed ? "border-foreground/30 text-foreground" : "border-case-highlight text-case-highlight"}`}>{fixed ? "Fixed" : "Gated"}</p>
            </div>
            <p className="text-sm leading-relaxed text-foreground lg:mt-4 lg:mb-6">{ships}</p>
            {gate ? <p className="border-t border-hairline pt-3 text-xs leading-relaxed text-case-highlight sm:border-t-0 sm:pt-0 lg:mt-auto lg:border-t lg:pt-3">Check: {gate}</p> : <span className="hidden sm:block" />}
          </li>
        ))}
      </ol>
    </figure>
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


/** Redrawn from the roadmap in the team's Features and Workplan document. Fictional course data. */
const roadmapLanes: RoadmapLane[] = [
  {
    title: "SL-kort in the app",
    notes: ["P1 Cut shop costs", "P3 Fewer support cases"],
    items: [
      { order: 1, label: "SL-kort top-up", detail: "P1", start: 0.03, end: 1.97, when: "Q4 2026 to Q1 2027, cornerstone", tone: "ink" },
      { order: 2, label: "SL-kort scan", detail: "P1, P3", start: 0.03, end: 0.97, when: "Q4 2026, supporting", tone: "cobalt" },
      { order: 7, label: "Digital SL-kort", detail: "P1, P3", start: 3.03, end: 5.97, when: "Q3 2027 to Q1 2028, important but flexible", tone: "coral" },
    ],
  },
  {
    title: "Reasons to open the app",
    notes: ["P2 More reasons to open the app, then convert to other features"],
    items: [
      { order: 3, label: "My stops", detail: "P2", start: 0.03, end: 1.97, when: "Q4 2026 to Q1 2027, supporting", tone: "cobalt" },
      { order: 4, label: "Wallet SL-kort", detail: "P2", start: 1.03, end: 2.97, when: "Q1 to Q2 2027, important but flexible", tone: "coral" },
      { order: 5, label: "Route disruption alerts", detail: "P2", start: 2.03, end: 3.97, when: "Q2 to Q3 2027, non-essential", tone: "muted" },
      { order: 6, label: "Ticket quick buy", detail: "P2", start: 2.03, end: 3.97, when: "Q2 to Q3 2027, non-essential", tone: "muted" },
    ],
  },
];

export function SlRoadmap() {
  return (
    <QuarterRoadmap
      testId="sl-roadmap"
      label="SL app roadmap for the next 18 months, by quarter"
      quarters={["Q4 2026", "Q1 2027", "Q2 2027", "Q3 2027", "Q4 2027", "Q1 2028"]}
      lanes={roadmapLanes}
      labelPlacement="above"
      legend={[
        { tone: "ink", label: "Cornerstone" },
        { tone: "cobalt", label: "Supporting" },
        { tone: "coral", label: "Important but flexible" },
        { tone: "muted", label: "Non-essential" },
      ]}
      orderNote="The team's order"
    />
  );
}
