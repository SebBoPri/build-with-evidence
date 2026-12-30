import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type RoadmapTone = "ink" | "cobalt" | "coral" | "muted";

export type RoadmapItem = {
  order: number;
  label: string;
  /** Small suffix after the label, such as the priorities an item serves. */
  detail?: string;
  /** Position on the timeline, in quarters from 0. */
  start: number;
  end: number;
  when: string;
  tone: RoadmapTone;
  /** Long bars carry their label inside on wider screens. Only used with labels beside the bars. */
  inside?: boolean;
};

export type RoadmapLane = {
  title: string;
  notes: string[];
  items: RoadmapItem[];
};

const toneBar: Record<RoadmapTone, string> = {
  ink: "bg-personal-ink",
  cobalt: "bg-personal-cobalt",
  coral: "bg-personal-coral",
  muted: "bg-personal-muted",
};

const toneInsideText: Record<RoadmapTone, string> = {
  ink: "md:text-personal-paper",
  cobalt: "md:text-personal-paper",
  coral: "md:text-personal-ink",
  muted: "md:text-personal-paper",
};

function columns(count: number): CSSProperties {
  return { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` };
}

function QuarterLabels({ quarters, className }: { quarters: readonly string[]; className?: string }) {
  return (
    <div aria-hidden="true" style={columns(quarters.length)} className={cn("grid", className)}>
      {quarters.map((quarter) => (
        <p key={quarter} className="px-0.5 text-center font-mono text-[0.625rem] leading-tight text-personal-muted sm:text-[0.6875rem] lg:text-xs">
          {quarter}
        </p>
      ))}
    </div>
  );
}

function QuarterBands({ quarters }: { quarters: readonly string[] }) {
  return (
    <div aria-hidden="true" style={columns(quarters.length)} className="pointer-events-none absolute inset-0 grid">
      {quarters.map((quarter, index) => (
        <span key={quarter} className={index % 2 === 0 ? "bg-personal-pale" : undefined} />
      ))}
    </div>
  );
}

/** A quarter-by-quarter roadmap drawn in the site's own type and colours. */
export function QuarterRoadmap({
  testId,
  label,
  quarters,
  lanes,
  labelPlacement = "beside",
  legend,
  orderNote,
}: {
  testId: string;
  label: string;
  quarters: readonly string[];
  lanes: readonly RoadmapLane[];
  /** "beside" puts labels next to or inside the bars on wider screens. "above" keeps them over the bars at every size. */
  labelPlacement?: "beside" | "above";
  legend?: readonly { tone: RoadmapTone; label: string }[];
  orderNote: string;
}) {
  const beside = labelPlacement === "beside";
  const count = quarters.length;
  return (
    <div data-testid={testId} role="group" aria-label={label}>
      <div className="hidden md:grid md:grid-cols-12 md:gap-x-6 lg:gap-x-16">
        <QuarterLabels quarters={quarters} className="pb-3 md:col-span-8 md:col-start-5" />
      </div>
      <ul>
        {lanes.map((lane) => (
          <li key={lane.title} className="border-t border-hairline md:grid md:grid-cols-12 md:gap-x-6 lg:gap-x-16">
            <div className="my-5 border-l-2 border-personal-ink py-1 pl-4 md:col-span-4 md:self-start">
              <p className="text-sm font-semibold text-foreground">{lane.title}</p>
              {lane.notes.map((note) => (
                <p key={note} className="mt-1 text-sm leading-snug text-muted-foreground">{note}</p>
              ))}
            </div>
            <div className="relative md:col-span-8">
              <QuarterBands quarters={quarters} />
              <QuarterLabels quarters={quarters} className="relative pt-3 md:hidden" />
              <ol className={cn("relative space-y-3 py-4 md:py-5", beside && "md:space-y-2.5")}>
                {lane.items.map((item) => {
                  const position = {
                    "--start": `${(item.start / count) * 100}%`,
                    "--end": `${(item.end / count) * 100}%`,
                    "--width": `${((item.end - item.start) / count) * 100}%`,
                  } as CSSProperties;
                  return (
                    <li key={item.order} style={position} className={cn("relative", beside && "md:h-8")}>
                      <p
                        className={cn(
                          "ml-(--start) pb-1 text-xs font-medium leading-tight text-foreground",
                          beside &&
                            "md:absolute md:top-1/2 md:ml-0 md:-translate-y-1/2 md:whitespace-nowrap md:pb-0 md:text-[0.8125rem]",
                          beside &&
                            (item.inside
                              ? cn("md:left-[calc(var(--start)_+_2.5rem)]", toneInsideText[item.tone])
                              : "md:left-[calc(var(--end)_+_0.625rem)]"),
                        )}
                      >
                        <span className="sr-only">Order {item.order}: </span>
                        {item.label}
                        {item.detail ? (
                          <span className="font-normal text-muted-foreground"> · {item.detail}</span>
                        ) : null}
                        <span className="sr-only">, {item.when}</span>
                      </p>
                      <div
                        aria-hidden="true"
                        className={cn(
                          "ml-(--start) flex h-7 w-(--width) min-w-7 items-center rounded-md px-1",
                          beside && "md:h-8 md:px-1.5",
                          toneBar[item.tone],
                        )}
                      >
                        <span className="grid size-5 shrink-0 place-items-center rounded-full bg-personal-paper font-mono text-[0.6875rem] font-semibold leading-none text-personal-ink">
                          {item.order}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-hairline pt-4 text-xs text-muted-foreground">
        {legend ? (
          <ul aria-label="Colour key" className="flex flex-wrap gap-x-5 gap-y-2">
            {legend.map((entry) => (
              <li key={entry.label} className="flex items-center gap-2">
                <span aria-hidden="true" className={cn("size-3 rounded-sm", toneBar[entry.tone])} />
                {entry.label}
              </li>
            ))}
          </ul>
        ) : null}
        <p aria-hidden="true" className="flex items-center gap-2">
          <span className="grid size-5 shrink-0 place-items-center rounded-full border border-personal-ink font-mono text-[0.6875rem] font-semibold leading-none text-personal-ink">1</span>
          {orderNote}
        </p>
      </div>
    </div>
  );
}
