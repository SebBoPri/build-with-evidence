import { Section } from "@/components/site/sections";
import { CaseFigure, CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import { DocumentReader } from "@/components/site/document-reader";
import { ChannelCost, SlRoadmap, StrategyTargets } from "@/components/site/sl-app-graphics";
import slSubway from "@/assets/sl-stockholm-subway.webp.asset.json";
import slStrategyPage1 from "@/assets/sl-product-strategy-page-1.webp.asset.json";
import slStrategyPage2 from "@/assets/sl-product-strategy-page-2.webp.asset.json";
import slStrategyPage3 from "@/assets/sl-product-strategy-page-3.webp.asset.json";
import slWorkplanPage1 from "@/assets/sl-features-workplan-page-1.webp.asset.json";
import slWorkplanPage2 from "@/assets/sl-features-workplan-page-2.webp.asset.json";
import slWorkplanPage3 from "@/assets/sl-features-workplan-page-3.webp.asset.json";

const ACCENT = "text-case-highlight";

export function SlAppStrategyCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Feature strategy for the SL app"
          backgroundImage={{
            src: slSubway.url,
            width: 1125,
            height: 750,
            alt: "Passengers boarding an SL train at a Stockholm subway station",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["Product data analysis", "TARS framework", "Impact-urgency scoring", "Strategy document", "Feature specifications", "Quarterly workplan"]}
          outcome="A two-page strategy and three features for the first six months. A recommendation: nothing was built."
          meta={[
            { label: "Context", value: "The SL app. Hyper Island, Strategic Product Management" },
            { label: "Timeframe", value: "December 2026, 4 working days" },
            { label: "Team", value: "4 people" },
            { label: "Project type", value: "Academic, fictional case" },
          ]}
        />
        <section className="mx-auto w-full max-w-[72rem] px-6 pb-10 md:px-10">
          <p className="max-w-3xl border-l-2 border-case-highlight pl-5 text-sm italic leading-relaxed text-muted-foreground">
            Hyper Island wrote this case with SL as its setting. All data and figures on this page are fictional and were created for the course.
          </p>
        </section>

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="challenge" index="01" title="The challenge" lead="A shop sale costs SL 30 per cent. An app sale costs about 2 per cent." accentClass={ACCENT} figure={<CaseFigure caption="Cost per ticket sale by channel, from the course data."><ChannelCost /></CaseFigure>}>
              <p>SL sells tickets in shops, at the gate and in the app. The brief asked us to act as the app’s product team and write an 18-month strategy that lowers sales costs by moving riders to the app. Yet the app’s share of card revenue had fallen from 6.1 to 3.5 per cent in a year.</p>
            </CaseSection>
            <CaseSection id="contribution" index="02" title="Finding the opportunity" lead="The opportunity was SL card top-ups, not more app use in general." accentClass={ACCENT}>
              <p>I planned the four days and facilitated the team from analysis to problem definition and feature choices.</p>
              <p>We first blamed the June redesign for the drop. The data did not support it: purchases fell in July, when the 30-day ticket price changed, in every channel. The cost sat in SL card top-ups, and shops handle 76 per cent of them. So we built for daily riders on the physical card and scored seven features on impact and urgency.</p>
            </CaseSection>
            <CaseSection id="outcome" index="03" title="What we delivered" lead="A recommendation with a cost target and a metric for each priority." accentClass={ACCENT} figure={<CaseFigure caption="Targets in the strategy. Nothing was built, so none of these are results."><StrategyTargets /></CaseFigure>} wide={<CaseFigure caption="Roadmap from the team's workplan, redrawn for this page. The numbers show the team's order and the bars the build and release window. A plan, not delivered work."><SlRoadmap /></CaseFigure>}>
              <p>We delivered a two-page strategy and a quarterly work plan to Q1 2028. Two priorities cut cost: move card top-ups into the app and reduce lost-card cases. The third, saved stops, gives riders a reason to open the app each day. Nothing was built, so these are targets, not results.</p>
            </CaseSection>
            <CaseLearning
              surfaceClass="bg-case-highlight text-case-highlight-foreground"
              labelClass="text-case-highlight-foreground/60"
              quote="We know how many riders do not top up in the app. We do not know why."
            >
              <p>Of 356 devices that scanned an SL card into the app, 82 topped up. The data could not show why the rest stopped. The plan depends on that step, so today I would talk to riders at a shop counter before I set targets.</p>
            </CaseLearning>

            <DocumentReader
              title="Product strategy and workplan"
              description="Read the two original course deliverables: the product strategy, and the features and workplan with its roadmap, measures and dependencies. All figures come from the fictional course data."
              documents={[
                {
                  label: "Product strategy",
                  title: "SL app product strategy",
                  pages: [
                    { src: slStrategyPage1.url, width: 1224, height: 1584, alt: "SL app product strategy for the next 18 months, the three problems and the first strategic priorities." },
                    { src: slStrategyPage2.url, width: 1224, height: 1584, alt: "Where the app goes in 18 months, the measures and targets, and risks and assumptions." },
                    { src: slStrategyPage3.url, width: 1224, height: 1584, alt: "Sources, listing the course datasets." },
                  ],
                },
                {
                  label: "Features and workplan",
                  title: "SL app features and workplan",
                  pages: [
                    { src: slWorkplanPage1.url, width: 1192, height: 1684, alt: "SL app features and workplan, the 18-month roadmap, and the first two features for the next six months." },
                    { src: slWorkplanPage2.url, width: 1192, height: 1684, alt: "The third feature, the later features and their targets." },
                    { src: slWorkplanPage3.url, width: 1192, height: 1684, alt: "The workplan by quarter, why the features come in this order, and dependencies and open questions." },
                  ],
                },
              ]}
            />
          </div>
        </Section>
        <NextCase to="/work/data-quality-migration" context="HR data migration, 2022 to 2024" title="Sizing an unknown risk before a fixed go-live" surfaceClass="bg-brand-gold text-brand-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}
