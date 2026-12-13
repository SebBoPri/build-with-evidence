import type { ReactNode } from "react";
import { Section } from "@/components/site/sections";
import { CaseFigure, CaseFooter, CaseHeader, CaseIntro, CaseSection, ChapterNav, NextCase } from "@/components/site/case-layout";
import { AdoptionFunnel, BeforeAfter, BriefBox, ChannelCost, CostTrap, GatedRoadmap, PriorityMatrix, ResearchScope, SavingsModel, SeasonCompare, SegmentGrid, StrategyTargets, TarsTable, WordCuts } from "@/components/site/sl-app-graphics";

const ACCENT = "text-case-highlight";
const chapters = [
  ["01", "The situation", "situation"],
  ["02", "The real problem", "problem"],
  ["03", "What we did", "contribution"],
  ["04", "What changed", "changed"],
  ["05", "Reading it now", "reading"],
] as const;

const S = ({ children }: { children: ReactNode }) => <strong className="font-medium text-foreground">{children}</strong>;

export function SlAppStrategyCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          myPart="Planned the work and facilitated the team from data to decision: analysis, problem definition and the feature choices"
          shows="Strategy: segmentation, prioritisation, unit economics, a gated roadmap"
          team="4 people"
          title="Cutting SL's sales costs by moving riders from shops to the app"
          accentClass={ACCENT}
          meta={[
            { label: "Context", value: "The SL app. Fictional course case, Hyper Island, Strategic Product Management" },
            { label: "Timeframe", value: "December 2026, 4 working days" },
            { label: "Skills", value: "Product strategy, quantitative discovery, segmentation, prioritisation, unit economics, roadmapping, strategic writing" },
          ]}
          overview={[
            ["Problem", "Write an 18-month strategy that lowers SL's sales costs by moving riders from shops and service desks to the app"],
            ["Approach", "Analysis of nine course datasets, TARS per feature, impact vs urgency, a gated quarterly plan"],
            ["Outcome", "A two-page strategy, three features for the first six months, and a plan to Q1 2028"],
            ["Limitation", "Fictional data, no user interviews, nothing built"],
          ]}
        />
        <section className="mx-auto w-full max-w-[72rem] px-6 pb-10 md:px-10">
          <p className="max-w-3xl border-l-2 border-case-highlight pl-5 text-sm italic leading-relaxed text-muted-foreground">
            Hyper Island wrote this case with SL as its setting. All data and figures on this page are fictional and were created for the course.
          </p>
        </section>

        <ChapterNav chapters={chapters} accentClass={ACCENT} />
        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="situation" index="01" title="The situation" lead="A shop sale costs SL 30 per cent. An app sale costs about 2 per cent." accentClass={ACCENT} figure={<CaseFigure caption="Cost per ticket sale by channel, from the course data."><ChannelCost /></CaseFigure>}>
              <p>SL sells tickets in shops, at customer service and kiosks, at the gate and in the app. Every app feature competes with a habit: 62 per cent plan trips in Google Maps, and tapping at the gate is faster than opening an app. SL released a large redesign in June.</p>
              <p>Our brief: act as the app's product team and deliver a two-page 18-month strategy, three features for six months and a quarterly work plan. Four working days.</p>
              <BriefBox />
              <ResearchScope />
            </CaseSection>
            <CaseSection id="problem" index="02" title="The real problem" lead="Most of the cost sits in SL card top-ups. Shops handle 76 per cent of them." accentClass={ACCENT} figure={<CaseFigure caption="Of 100 app users, from the course data."><AdoptionFunnel /></CaseFigure>} wide={<TarsTable />}>
              <CostTrap />
              <p>The app sells at about 2 per cent, yet its share of card revenue fell from 6.1 to 3.5 per cent over the year. In 62 per cent of lost-card cases, the rider also lost the money on the card.</p>
              <p><S>We first blamed the June redesign. The data did not support it.</S> App purchases held at about 250 a day through June, then fell in July when the 30-day ticket price changed, in every channel. Last year's July showed the same dip, only smaller.</p>
              <SeasonCompare />
              <p><S>The redesign did hurt daily use.</S> It removed saved stops from the start screen, and fewer app opens included a departure board.</p>
              <BeforeAfter />
              <p>We then ran TARS on each feature. Riders who adopted a feature stayed, so the problem was adoption, and for scanning, satisfaction.</p>
            </CaseSection>
            <CaseSection id="contribution" index="03" title="What we did" lead="We moved card top-ups and lost-card cases into the app, and added saved stops to bring riders back each day." accentClass={ACCENT} wide={<><SegmentGrid /><PriorityMatrix /></>}>
              <p>We segmented riders by travel frequency first and payment method second, and built for the largest cost driver: daily riders on the physical SL card.</p>
              <p>Gate sales already cost only 5 per cent, so the app should not compete with the gate. It should do what the gate cannot: renew a card without a shop visit, and return the money when a card is lost. We then scored seven features on impact and urgency.</p>
            </CaseSection>
            <CaseSection id="changed" index="04" title="What changed" lead="We delivered a strategy with a cost target and a metric for each priority." accentClass={ACCENT} figure={<CaseFigure caption="Targets in the strategy. Nothing was built, so none of these are results."><StrategyTargets /></CaseFigure>} wide={<GatedRoadmap />}>
              <p>We handed in a two-page strategy and a three-page feature and work plan, Q4 2026 to Q1 2028. Two priorities cut cost: move top-ups to the app and reduce lost-card cases. The third, more reasons to open the app, supports them.</p>
              <SavingsModel />
              <p>We cut both documents hard. A teacher asked us to move risks and assumptions into the strategy itself.</p>
              <WordCuts />
            </CaseSection>
            <section id="reading" className="scroll-mt-36 bg-case-highlight px-7 py-12 text-case-highlight-foreground md:px-14 md:py-16 lg:px-20 lg:py-20">
              <p className="label-mono text-case-highlight-foreground/60">05 / Reading it now</p>
              <blockquote className="mt-8 max-w-4xl font-display text-3xl leading-tight md:text-5xl">We know how many riders do not top up in the app. We do not know why.</blockquote>
              <p className="mt-8 max-w-3xl text-base leading-relaxed text-case-highlight-foreground/90">357 devices tried to scan a SL card into the app and 356 succeeded. 82 of them topped up. 67 per cent of sessions ended right after a successful scan. The data has no event that shows what the screen displayed at that point. The plan depends on this step, and we did not find the cause.</p>
              <div className="mt-12 grid gap-px bg-case-highlight-foreground/20 md:grid-cols-3">
                {[
                  ["Assumption", "Riders who can top up in the app will stop topping up in shops."],
                  ["Test today", "Spend a morning at a shop counter and ask riders why they top up there and not in the app. Add one question in the app after a successful scan."],
                  ["Kill-line", "Stop if most riders say the shop is easier, or if fewer than one in three riders who scan successfully top up within a month."],
                ].map(([label, text]) => (
                  <div key={label} className="bg-case-highlight px-5 py-6 md:px-6 md:py-8">
                    <p className="label-mono text-case-highlight-foreground/60">{label}</p>
                    <p className="mt-4 text-base leading-relaxed text-case-highlight-foreground/90">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-10 max-w-3xl text-base leading-relaxed text-case-highlight-foreground/90">The case and data were fictional, and we did not interview any riders. With more time, I would talk to riders before I set targets.</p>
            </section>
            <section className="max-w-3xl">
              <h2 className="font-display text-3xl text-foreground md:text-4xl">What I would take into a product team</h2>
              <ul className="mt-8 space-y-6 text-lg leading-relaxed text-foreground/80">
                <li><S>Check other causes before you blame a release.</S> The redesign looked like the cause until the price change and the 2025 data explained the drop.</li>
                <li><S>Write down how a metric is defined.</S> One of our targets changed definition between two documents, and we could not recalculate it. I now write the definition next to the number.</li>
                <li><S>State the strategic choice.</S> We wrote "adoption over retention" as an explicit choice, so the team could discuss it.</li>
                <li><S>Put assumptions in the main document.</S> A teacher praised the section that listed what we did not know.</li>
              </ul>
            </section>
          </div>
        </Section>
        <NextCase to="/work/data-quality-migration" context="HR data migration, 2022 to 2024" title="Turning data quality concerns into measurable action" surfaceClass="bg-brand-gold text-brand-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}
