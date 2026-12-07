import { cn } from "@/lib/utils";

const cobalt = "text-case-highlight";

function Cell({ label, title, items, strong }: { label: string; title: string; items: readonly string[]; strong?: boolean }) {
  return (
    <div className="bg-background px-6 py-8 md:px-8 md:py-10">
      <p className="label-mono">{label}</p>
      <p className={cn("mt-4 font-display text-2xl leading-snug md:text-3xl", strong ? cobalt : "text-foreground")}>{title}</p>
      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-foreground/80">
        {items.map((t) => (
          <li key={t} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
            <span aria-hidden="true" className={cn("mt-2 h-1.5 w-1.5 rounded-full bg-current", strong ? cobalt : "text-foreground/40")} />
            <span className="min-w-0">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The two people in an ice rescue, and how each one fails. */
export function TwoFailures() {
  return (
    <div>
      <p className="label-mono">Two people, two failures</p>
      <div className="mt-4 grid gap-px bg-hairline md:grid-cols-2">
        <Cell
          label="In the water"
          title="Cannot think straight"
          items={["Cold and frightened", "Ability to make decisions failing", "Clearer instructions do not help"]}
        />
        <Cell
          label="On the ice"
          title="Cannot pull safely"
          items={[
            "Soaked winter gear makes the person very heavy",
            "A random backpack loop was never meant to lift a person",
            "The ice edge resists the pull",
          ]}
        />
      </div>
      <p className={cn("mt-4 text-sm", cobalt)}>The shoulder attachment points answer both halves.</p>
    </div>
  );
}

/** Mounting and emergency use get different interfaces. */
export function TwoContexts() {
  return (
    <div>
      <p className="label-mono">Two contexts, two interfaces</p>
      <div className="mt-4 grid gap-px bg-hairline md:grid-cols-2">
        <Cell
          label="Mounting side"
          title="Calm, at home"
          items={["Printed label", "Can afford to be learned", "Fitted over the skater's own backpack"]}
        />
        <Cell
          strong
          label="Emergency side"
          title="In the water"
          items={["Two reachable attachment points", "Both correct, both on the shoulders", "Nothing to read, nothing to get wrong"]}
        />
      </div>
    </div>
  );
}

/** Improvised attachment against the Sälmagen load path. */
export function LoadPath() {
  return (
    <div>
      <p className="label-mono">Where the load goes</p>
      <div className="mt-4 grid gap-px bg-hairline md:grid-cols-2">
        <Cell
          label="Improvised"
          title="Line on any loop"
          items={[
            "Clipped to whatever loop is reachable",
            "Pull runs through webbing never meant to lift a person",
            "Every pack differs, so nothing can be quality controlled",
          ]}
        />
        <Cell
          strong
          label="Sälmagen"
          title="Load through the vest"
          items={[
            "Two shoulder points, the only place to clip",
            "Identical vests, so the points can be specified and quality controlled",
            "Buoyancy rights a face-down person before the pull",
            "Low-friction front glides out over the ice edge",
          ]}
        />
      </div>
    </div>
  );
}

const assumptions = [
  [
    "01",
    "Skaters wear the vest over their own backpack on every ordinary tour.",
    "Give club members a simple mock-up to wear on several ordinary tours.",
    "Stop if most remove it, leave it at home, or need a different backpack.",
  ],
  ["02", "The low-friction front reduces the pulling force.", null, null],
  ["03", "The design can depend on a backpack the team does not control.", null, null],
] as const;

/** Open assumptions in the order they should be tested. Proposed, not done. */
export function AssumptionSequence() {
  return (
    <div className="mt-12">
      <div className="flex flex-wrap items-center gap-3">
        <p className="label-mono text-case-highlight-foreground/60">Test order</p>
        <span className="rounded-full border border-case-highlight-foreground/40 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-wider text-case-highlight-foreground/80">
          Proposed, not done
        </span>
      </div>
      <ol className="mt-4 grid gap-px bg-case-highlight-foreground/20">
        {assumptions.map(([n, a, test, kill]) => (
          <li key={n} className="grid gap-4 bg-case-highlight px-5 py-6 md:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1fr)_minmax(0,1fr)] md:px-6">
            <span className="font-mono text-sm text-case-highlight-foreground/60">{n}</span>
            {[
              ["Assumption", a],
              ["Test today", test],
              ["Kill-line", kill],
            ].map(([label, text]) =>
              text ? (
                <div key={label} className="min-w-0">
                  <p className="label-mono text-case-highlight-foreground/60">{label}</p>
                  <p className="mt-2 text-[1rem] leading-relaxed text-case-highlight-foreground/90">{text}</p>
                </div>
              ) : (
                <div key={label} className="hidden md:block" />
              ),
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
