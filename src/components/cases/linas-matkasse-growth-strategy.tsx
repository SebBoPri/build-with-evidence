import { Section } from "@/components/site/sections";
import { CaseFigure, CaseFooter, CaseHeader, CaseIntro, CaseSection, NextCase } from "@/components/site/case-layout";
import { DocumentReader } from "@/components/site/document-reader";
import { GrowthRoadmap } from "@/components/site/linas-graphics";
import linasMealKit from "@/assets/linas-matkasse-meal-kit.webp.asset.json";
import linasStrategyPage1 from "@/assets/linas-growth-strategy-page-1.webp.asset.json";
import linasStrategyPage2 from "@/assets/linas-growth-strategy-page-2.webp.asset.json";
import linasStrategyPage3 from "@/assets/linas-growth-strategy-page-3.webp.asset.json";
import linasWorkplanPage1 from "@/assets/linas-growth-workplan-page-1.webp.asset.json";
import linasWorkplanPage2 from "@/assets/linas-growth-workplan-page-2.webp.asset.json";

const ACCENT = "text-case-highlight";
const strong = "font-semibold text-foreground";

/** Text supplied verbatim by the owner. Do not shorten or rephrase it. */
export function LinasMatkasseGrowthStrategyCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Growth strategy for Linas Matkasse"
          backgroundImage={{
            src: linasMealKit.url,
            width: 640,
            height: 495,
            className: "object-[70%_center]",
            alt: "A Linas Matkasse meal kit with packaged ingredients",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["Customer data analysis", "Customer segmentation", "Growth loops", "Revenue modelling", "Growth strategy", "12-month workplan"]}
        >
          <p>
            Linas Matkasse delivers weekly meal kits to homes in Sweden. The case brief asked how the company could grow from about SEK 460 million to at least SEK 500 million in turnover in 2027 and stay profitable. Working as a group, we took the role of its growth product team. We analysed the customer data, wrote a two-page growth strategy and planned the first 12 months of work.
          </p>
        </CaseIntro>

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="problem" index="01" title="The problem" accentClass={ACCENT}>
              <p>Linas was good at getting customers and bad at keeping new ones. 41% had cancelled by their third box. Marketing spend had gone up 14% in a year, while sign-ups had grown by 1%.</p>
              <p>We found three causes in the product:</p>
              <ul className="list-disc space-y-4 pl-5 marker:text-personal-coral">
                <li><strong className={strong}>A weak first box.</strong> Three in four new customers kept the default menu, which was built from low-rated recipes.</li>
                <li><strong className={strong}>Too much food.</strong> 39% of those who cancelled said the box was too much food or too much work.</li>
                <li><strong className={strong}>Failed payments.</strong> More than half of the customers whose payment failed never came back, and many of them had been ordering for a long time.</li>
              </ul>
            </CaseSection>

            <CaseSection id="strategy" index="02" title="The strategy" accentClass={ACCENT}>
              <p>We chose to keep more of the customers Linas already gets before paying for new ones. The whole plan is measured against one early goal: a new customer receives three boxes in their first six weeks. 61% of customers who got that far were still ordering three to four months later, compared with 8% of those who didn&apos;t.</p>
            </CaseSection>

            <CaseSection
              id="plan"
              index="03"
              title="The plan for 2027"
              accentClass={ACCENT}
              figure={
                <CaseFigure caption="Roadmap from the group's growth workplan, redrawn for this page. The numbers show the order the work starts.">
                  <GrowthRoadmap />
                </CaseFigure>
              }
            >
              <ol className="list-decimal space-y-4 pl-5 marker:font-mono marker:text-sm marker:text-personal-cobalt">
                <li><strong className={strong}>Fix payments and the first box (Q1).</strong> Remind customers before each charge, make it easy to update a card, and build the default menu from the best-rated recipes.</li>
                <li><strong className={strong}>Offer a smaller box (Q2).</strong> When someone is about to skip a week or cancel, suggest a smaller box or a lighter plan first.</li>
                <li><strong className={strong}>Grow through referrals and search (mostly Q3 and Q4).</strong> Move ad budget to the channels whose customers stay longer, and ask happy customers to invite friends.</li>
              </ol>
            </CaseSection>

            <CaseSection id="result" index="04" title="The result" accentClass={ACCENT}>
              <p>We delivered a two-page strategy, a 12-month workplan and a roadmap. We estimated that the four areas of work could add about SEK 58 million over a full year, against the SEK 40 million Linas needed. That is a rough estimate, and some of the effects overlap.</p>
              <p>The data shows which customers stay, but it can&apos;t prove why. So the plan tests the new default menu on a share of new customers first, and changes course if more of them don&apos;t reach three boxes.</p>
            </CaseSection>

            <DocumentReader
              title="Growth strategy and workplan"
              description="Read the two original course deliverables: the growth strategy, and the 2027 workplan with its roadmap, sequencing and sources."
              documents={[
                {
                  label: "Growth strategy",
                  title: "Growth strategy document",
                  pages: [
                    {
                      src: linasStrategyPage1.url,
                      width: 1224,
                      height: 1584,
                      alt: "Growth strategy 2027, the retention challenge, strategic priorities and roadmap.",
                    },
                    {
                      src: linasStrategyPage2.url,
                      width: 1224,
                      height: 1584,
                      alt: "The work priorities, measures, targets, risks and assumptions.",
                    },
                    {
                      src: linasStrategyPage3.url,
                      width: 1224,
                      height: 1584,
                      alt: "Sources and the note that all data is synthetic case data.",
                    },
                  ],
                },
                {
                  label: "Growth workplan",
                  title: "Growth workplan 2027",
                  pages: [
                    {
                      src: linasWorkplanPage1.url,
                      width: 1224,
                      height: 1584,
                      alt: "Growth workplan 2027, the quarterly roadmap, and how the work for Q1 was prioritised and sequenced.",
                    },
                    {
                      src: linasWorkplanPage2.url,
                      width: 1224,
                      height: 1584,
                      alt: "The work for Q2 to Q4, dependencies and open questions, sources and the note that all data is synthetic case data.",
                    },
                  ],
                },
              ]}
            />

            <p className="border-t border-hairline pt-6 text-xs leading-relaxed text-muted-foreground">
              This was a course project. The customer data was made up for the case and does not describe Linas Matkasse&apos;s real business.
            </p>
          </div>
        </Section>
        <NextCase to="/work/sl-app-strategy" context="Hyper Island course project, December 2026" title="Feature strategy for the SL app" surfaceClass="bg-personal-pale text-personal-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}
