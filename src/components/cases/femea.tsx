import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseSection, ChapterNav, NextCase } from "@/components/site/case-layout";

const ACCENT = "text-case-highlight";
const chapters = [
  ["01", "The situation", "situation"],
  ["02", "The real problem", "problem"],
  ["03", "What I did", "contribution"],
  ["04", "What changed", "changed"],
  ["05", "Reading it now", "reading"],
] as const;

export function FemeaCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Guiding women to the right preventive health check"
          myPart="Owned the Public route in the three-lane navigator and helped with Request summary"
          shows="Build and test: prototyping, iteration, user testing"
          team="5 people"
          accentClass={ACCENT}
          meta={[
            { label: "Context", value: "Femea · Hyper Island team project" },
            { label: "Timeframe", value: "November 2026" },
          ]}
          overview={[
            ["Problem", "Women knew preventive health mattered, but not which checks applied or where to go"],
            ["Approach", "Short build-and-test loops in Lovable, from a health check to a three-lane navigator"],
            ["Outcome", "A navigator with practical next steps; an early confidence signal from three testers"],
            ["Limitation", "Small test group; booking behaviour not validated"],
          ]}
        />
        <ChapterNav chapters={chapters} accentClass={ACCENT} />
        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="situation" index="01" title="The situation" accentClass={ACCENT} lead="Feeling fine should not mean having nowhere to start.">
              <p>Sweden offers women some screenings automatically, but most preventive checks depend on the woman asking for them. Primary care is built around symptoms. A woman who feels fine has no obvious place to start, and often doesn’t know what she’s entitled to.</p>
              <p>As part of the Hyper Island product programme, our team of five set out to build a preventive health check for women. We built in Lovable and tested each version with real users before building the next.</p>
            </CaseSection>
            <CaseSection id="problem" index="02" title="The real problem" accentClass={ACCENT} lead="They already cared. They needed to know where to go.">
              <p>We started with a broad question: how do we get women to engage with preventive health? Testing showed us it was the wrong question.</p>
              <p>The women we tested with already cared. They were missing answers to two practical questions: <strong className="font-medium text-foreground">which checks apply to me, and where do I go to get them?</strong> That changed the product from an awareness tool into a navigator.</p>
            </CaseSection>
            <CaseSection id="contribution" index="03" title="What I did" accentClass={ACCENT} lead="Build, test, then change the next version." wide={
              <figure>
                <div className="grid gap-px border border-hairline bg-hairline md:grid-cols-3">
                  {[
                    ["01", "Comes to you", "National screening"],
                    ["02", "Ask your vårdcentral", "A check to ask primary care about"],
                    ["03", "Do it yourself", "Self-directed next steps"],
                  ].map(([number, title, text]) => (
                    <div key={number} className="bg-background px-5 py-7 md:px-6">
                      <p className="label-mono text-case-highlight">Lane {number}</p>
                      <h3 className="mt-4 font-display text-2xl text-foreground">{title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
                    </div>
                  ))}
                </div>
                <figcaption className="mt-4 px-5 text-xs leading-relaxed text-muted-foreground md:px-6">The three-lane model. Recommendations sourced from 1177 and Socialstyrelsen; supplements and non-guideline tests left out.</figcaption>
              </figure>
            }>
              <ol className="space-y-8">
                <li><h3 className="font-medium text-foreground">1. Alba, the first prototype</h3><p className="mt-2">A short 10-question check. Testers found it confusing and AI-looking: question numbers were wrong, clicking outside the popup closed the check, and acronyms like PCOS went unexplained. The name was already taken.</p></li>
                <li><h3 className="font-medium text-foreground">2. Femea</h3><p className="mt-2">We gave the check its own page, added “Next” and “I don’t want to answer”, explained medical terms in plain language, and gave it a warmer editorial design and a new name. This round revealed the navigation problem.</p></li>
                <li><h3 className="font-medium text-foreground">3. Three lanes</h3><p className="mt-2">Every recommendation now sits in one of three lanes. We sourced each one from 1177 and Socialstyrelsen and deliberately left out supplements and non-guideline tests. A health product only works if people can trust it.</p></li>
              </ol>
              <p><strong className="font-medium text-foreground">My ownership:</strong> I owned the Public route in the three-lane navigator and helped with Request summary.</p>
            </CaseSection>
            <CaseSection id="changed" index="04" title="What changed" accentClass={ACCENT} lead="An early confidence signal, not proof of action.">
              <p>Three testers rated their confidence before and after using the check. Two reached a confidence rating of 4 out of 5, and one stayed the same.</p>
              <p>That is a signal, not proof. The three-lane structure gave testers something to act on that the earlier versions had not. It does not establish that they booked a check.</p>
            </CaseSection>
            <section id="reading" className="scroll-mt-36 bg-case-highlight px-7 py-12 text-case-highlight-foreground md:px-14 md:py-16 lg:px-20 lg:py-20">
              <p className="label-mono text-case-highlight-foreground/60">05 / Reading it now</p>
              <blockquote className="mt-8 max-w-4xl font-display text-3xl leading-tight md:text-5xl">Test whether people act, not just whether they feel more confident.</blockquote>
              <div className="mt-8 max-w-3xl space-y-6 text-base leading-relaxed text-case-highlight-foreground/90">
                <p>The most useful decision was changing our framing when testing contradicted it. We had built for awareness. The gap was navigation.</p>
                <p>I would test the problem before building the first prototype. We spent a full iteration polishing an answer to the wrong question.</p>
                <p>Three testers cannot establish that Femea changes behaviour. My first test today would be whether women actually book a check after using it. More confidence is useful only if it leads to a next step.</p>
              </div>
            </section>
          </div>
        </Section>
        <NextCase to="/work/data-quality-migration" context="HR data migration, 2022 to 2024" title="Sizing an unknown risk before a fixed go-live" surfaceClass="bg-brand-gold text-brand-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}