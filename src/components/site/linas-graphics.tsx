import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

type RoadmapItem = {
  order: number;
  label: string;
  /** Position on the year, in quarters from 0 to 4. */
  start: number;
  end: number;
  when: string;
  /** Long bars carry their label inside on wider screens. */
  inside?: boolean;
};

type RoadmapLane = {
  title: string;
  note: string;
  barClass: string;
  insideTextClass: string;
  items: RoadmapItem[];
};

/** Redrawn from the roadmap in the group's Growth Workplan 2027. Synthetic case data. */
const lanes: RoadmapLane[] = [
  {
    title: "Priority 1: Activation",
    note: "Make the default box worth keeping",
    barClass: "bg-personal-ink",
    insideTextClass: "md:text-personal-paper",
    items: [
      { order: 3, label: "New default box", start: 0.52, end: 1.15, when: "Q1 into Q2" },
      { order: 4, label: "Rating request and cut-off reminder", start: 0.69, end: 0.98, when: "Q1" },
    ],
  },
  {
    title: "Priority 2: Retention",
    note: "Stop losing regular customers by accident",
    barClass: "bg-personal-cobalt",
    insideTextClass: "md:text-personal-paper",
    items: [
      { order: 1, label: "Payment reminders", start: 0.02, end: 0.31, when: "Q1" },
      { order: 2, label: "Retries and one-click card update", start: 0.19, end: 0.65, when: "Q1" },
    ],
  },
  {
    title: "Priority 3: Engagement",
    note: "Keep customers ordering every week",
    barClass: "bg-personal-coral",
    insideTextClass: "md:text-personal-ink",
    items: [
      { order: 5, label: "Smaller box this week", start: 1.02, end: 1.65, when: "Q2" },
      { order: 6, label: "Cancel offer", start: 1.35, end: 1.98, when: "Q2" },
      { order: 7, label: "Lighter plan", start: 1.02, end: 2.65, when: "Q2 into Q3", inside: true },
    ],
  },
  {
    title: "Supporting: Acquisition",
    note: "Referral and search",
    barClass: "bg-personal-muted",
    insideTextClass: "md:text-personal-paper",
    items: [
      { order: 8, label: "Invite request", start: 1.02, end: 1.65, when: "Q2" },
      { order: 9, label: "Search budget shift", start: 2.02, end: 3.65, when: "Q3 into Q4", inside: true },
    ],
  },
];

const quarters = ["Q1 2027", "Q2 2027", "Q3 2027", "Q4 2027"];

function QuarterLabels({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("grid grid-cols-4", className)}>
      {quarters.map((quarter) => (
        <p key={quarter} className="px-1 text-center font-mono text-[0.6875rem] text-personal-muted md:text-xs">
          {quarter}
        </p>
      ))}
    </div>
  );
}

function QuarterBands() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
      {quarters.map((quarter, index) => (
        <span key={quarter} className={index % 2 === 0 ? "bg-personal-pale" : undefined} />
      ))}
    </div>
  );
}

export function GrowthRoadmap() {
  return (
    <div data-testid="linas-roadmap" role="group" aria-label="Roadmap for 2027, by quarter">
      <div className="hidden md:grid md:grid-cols-12 md:gap-x-16">
        <QuarterLabels className="md:col-span-8 md:col-start-5 pb-3" />
      </div>
      <ul>
        {lanes.map((lane) => (
          <li key={lane.title} className="border-t border-hairline md:grid md:grid-cols-12 md:gap-x-16">
            <div className="border-l-2 border-personal-ink py-1 pl-4 my-5 md:col-span-4 md:self-start">
              <p className="text-sm font-semibold text-foreground">{lane.title}</p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{lane.note}</p>
            </div>
            <div className="relative md:col-span-8">
              <QuarterBands />
              <QuarterLabels className="relative pt-3 md:hidden" />
              <ol className="relative space-y-3 py-4 md:space-y-2.5 md:py-5">
                {lane.items.map((item) => {
                  const position = {
                    "--start": `${(item.start / 4) * 100}%`,
                    "--end": `${(item.end / 4) * 100}%`,
                    "--width": `${((item.end - item.start) / 4) * 100}%`,
                  } as CSSProperties;
                  return (
                    <li key={item.order} style={position} className="relative md:h-8">
                      <p
                        className={cn(
                          "ml-(--start) pb-1 text-xs font-medium leading-tight text-foreground md:absolute md:top-1/2 md:ml-0 md:-translate-y-1/2 md:whitespace-nowrap md:pb-0 md:text-[0.8125rem]",
                          item.inside
                            ? cn("md:left-[calc(var(--start)_+_2.5rem)]", lane.insideTextClass)
                            : "md:left-[calc(var(--end)_+_0.625rem)]",
                        )}
                      >
                        <span className="sr-only">Start order {item.order}: </span>
                        {item.label}
                        <span className="sr-only">, {item.when}</span>
                      </p>
                      <div
                        aria-hidden="true"
                        className={cn("ml-(--start) flex h-7 w-(--width) min-w-7 items-center rounded-md px-1 md:h-8 md:px-1.5", lane.barClass)}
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
      <p aria-hidden="true" className="flex items-center gap-2 border-t border-hairline pt-4 text-xs text-muted-foreground">
        <span className="grid size-5 shrink-0 place-items-center rounded-full border border-personal-ink font-mono text-[0.6875rem] font-semibold leading-none text-personal-ink">1</span>
        Order we start the work
      </p>
    </div>
  );
}
