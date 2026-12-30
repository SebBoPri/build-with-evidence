import { QuarterRoadmap, type RoadmapLane } from "@/components/site/quarter-roadmap";

/** Redrawn from the roadmap in the group's Growth Workplan 2027. Synthetic case data. */
const lanes: RoadmapLane[] = [
  {
    title: "Priority 1: Activation",
    notes: ["Make the default box worth keeping"],
    items: [
      { order: 3, label: "New default box", start: 0.52, end: 1.15, when: "Q1 into Q2", tone: "ink" },
      { order: 4, label: "Rating request and cut-off reminder", start: 0.69, end: 0.98, when: "Q1", tone: "ink" },
    ],
  },
  {
    title: "Priority 2: Retention",
    notes: ["Stop losing regular customers by accident"],
    items: [
      { order: 1, label: "Payment reminders", start: 0.02, end: 0.31, when: "Q1", tone: "cobalt" },
      { order: 2, label: "Retries and one-click card update", start: 0.19, end: 0.65, when: "Q1", tone: "cobalt" },
    ],
  },
  {
    title: "Priority 3: Engagement",
    notes: ["Keep customers ordering every week"],
    items: [
      { order: 5, label: "Smaller box this week", start: 1.02, end: 1.65, when: "Q2", tone: "coral" },
      { order: 6, label: "Cancel offer", start: 1.35, end: 1.98, when: "Q2", tone: "coral" },
      { order: 7, label: "Lighter plan", start: 1.02, end: 2.65, when: "Q2 into Q3", tone: "coral", inside: true },
    ],
  },
  {
    title: "Supporting: Acquisition",
    notes: ["Referral and search"],
    items: [
      { order: 8, label: "Invite request", start: 1.02, end: 1.65, when: "Q2", tone: "muted" },
      { order: 9, label: "Search budget shift", start: 2.02, end: 3.65, when: "Q3 into Q4", tone: "muted", inside: true },
    ],
  },
];

export function GrowthRoadmap() {
  return (
    <QuarterRoadmap
      testId="linas-roadmap"
      label="Roadmap for 2027, by quarter"
      quarters={["Q1 2027", "Q2 2027", "Q3 2027", "Q4 2027"]}
      lanes={lanes}
      orderNote="Order we start the work"
    />
  );
}
