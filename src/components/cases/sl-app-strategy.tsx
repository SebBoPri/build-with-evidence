import type { ReactNode } from "react";
import { Section } from "@/components/site/sections";
import { CaseFigure, CaseFooter, CaseHeader, CaseIntro, CaseSection, ChapterNav, NextCase } from "@/components/site/case-layout";
import { AdoptionFunnel, ChannelCost, StrategyTargets } from "@/components/site/sl-app-graphics";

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
              <p>SL sells tickets through four kinds of channel. Its cost per ticket is about 30 per cent in shops, 12 to 15 per cent at customer service and kiosks, 5 per cent at the gate and 2 per cent in the app. Riders use the app to pay for travel, plan trips and follow disruptions. Each of these competes with something riders already use. 62 per cent plan their trips in Google Maps. Tapping a card or phone at the gate is faster than opening an app. SL released a large redesign in June.</p>
              <p>Our brief was to act as the app's product team and deliver three things: a two-page strategy for the next 18 months, three features for the next six months, and a work plan by quarter. The brief had two priorities: increase adoption and retention, and turn that use into value for SL. Prices, ticket products, gates, marketing and timetables were outside our scope. We had nine datasets with close to two million rows: purchases, app events, gate validations, a survey of 1,500 riders and 4,326 support cases. We had four working days.</p>
            </CaseSection>
            <CaseSection id="problem" index="02" title="The real problem" lead="Most of the cost sits in SL card top-ups. Shops handle 76 per cent of them." accentClass={ACCENT} figure={<CaseFigure caption="Of 100 app users, from the course data."><AdoptionFunnel /></CaseFigure>}>
              <p>The physical SL card brings in 47 per cent of ticket revenue. Shops sell 76 per cent of card top-ups and take about 30 per cent commission. The app's cost per sale is about 2 per cent, and its share of card revenue fell from 6.1 to 3.5 per cent over the year. Lost cards caused 39 per cent of support cases. In 62 per cent of those cases, the rider lost the money on the card.</p>
              <p>We also checked why app ticket sales had fallen. Our first hypothesis was that the redesign caused the drop. The data did not support it. App purchases stayed at about 250 a day through June. They fell in July, when the price of the 30-day ticket changed, and they fell in every sales channel.</p>
              <p>I asked if the July drop was seasonal. In July 2025, single-ticket sales fell 26 per cent and recovered in August. In July 2026 they fell 47 per cent. In October 2026 they were still 46 per cent below October 2025.</p>
              <p>The redesign did affect daily use. Before the redesign, 60 per cent of app opens included a departure board. After it removed saved stops from the start screen, the share fell to 34 per cent.</p>
              <p>Retention was high for riders who used a feature: 97 per cent for departures and 92 per cent for card scanning. Adoption was low. Of 100 app users, 14 had scanned their SL card into the app and 3 had topped it up.</p>
            </CaseSection>
            <CaseSection id="contribution" index="03" title="What we did" lead="We moved card top-ups and lost-card cases into the app, and added saved stops to bring riders back each day." accentClass={ACCENT}>
              <p>We analysed all nine datasets and segmented riders by travel frequency first and payment method second. Daily riders hold 48 per cent of SL cards, make 73 per cent of trips and bring in 67 per cent of revenue. They became our main segment.</p>
              <p>Gate sales already cost SL only 5 per cent, so the app should not compete with tapping at the gate. It should do what the gate cannot: renew an SL card without a shop visit, and return the money when a card is lost. We ranked seven features on impact and urgency. Top-up ranked first. Card scanning and saved stops ranked next, because top-up needs a working scan and saved stops give riders a daily reason to open the app.</p>
              <p>We rejected a better trip planner, because 62 per cent of riders already use Google Maps. We also rejected crowding information, which only 32 per cent of riders rated important.</p>
            </CaseSection>
            <CaseSection id="changed" index="04" title="What changed" lead="We delivered a strategy with a cost target and a metric for each priority." accentClass={ACCENT} figure={<CaseFigure caption="Targets in the strategy. Nothing was built, so none of these are results."><StrategyTargets /></CaseFigure>}>
              <p>We handed in a two-page strategy and a three-page feature and work plan covering Q4 2026 to Q1 2028. The strategy has three priorities. The first and third cut cost: move top-ups from shops to the app, and reduce lost-card support cases. The second supports them: give riders more reasons to open the app.</p>
              <p>Each SEK 1 million of top-ups that moves from shops to the app saves about SEK 280,000 in commission. If 10 to 50 per cent of shop renewals move to the app, SL saves SEK 0.4 to 2.0 million a year in our dataset.</p>
              <p>We cut the strategy from 1,223 to 1,025 words and the feature and work plan from about 2,380 to 1,000 words. A teacher asked us to move the risks and assumptions section into the strategy itself. Nothing was built, so all numbers above are targets.</p>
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
