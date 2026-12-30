import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import femeaConsultation from "@/assets/femea-health-consultation.webp.asset.json";

const ACCENT = "text-case-highlight";

export function FemeaCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Guiding women to the right preventive health check"
          backgroundImage={{
            src: femeaConsultation.url,
            width: 1792,
            height: 1008,
            className: "object-[60%_center]",
            alt: "Illustrative preventive-health consultation, not a Femea project photograph",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["Iterative prototyping", "User testing", "Lovable", "Guideline sourcing"]}
          outcome="A three-lane navigator prototype, and an early confidence signal from three testers."
          meta={[
            { label: "Context", value: "Femea. Hyper Island team project, built in Lovable" },
            { label: "Timeframe", value: "November 2026" },
            { label: "Team", value: "5 people" },
            { label: "Project type", value: "Academic, prototype" },
          ]}
        />
        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="challenge" index="01" title="The challenge" accentClass={ACCENT} lead="Feeling fine should not mean having nowhere to start.">
              <p>Sweden offers women some screenings automatically, but most preventive checks depend on the woman asking for them. Primary care is built around symptoms. A woman who feels fine has no obvious place to start, and often doesn’t know what she is entitled to.</p>
            </CaseSection>
            <CaseSection id="contribution" index="02" title="From awareness to navigation" accentClass={ACCENT} lead="They already cared. They needed to know where to go." wide={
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
              <p>We built in Lovable and tested each version with real users before the next. The first prototype, Alba, was a 10-question check that testers found confusing.</p>
              <p>The second round showed we had asked the wrong question. Women already cared, but did not know which checks applied or where to go. That turned an awareness tool into a navigator. I owned the Public route in the three-lane navigator and helped with Request summary.</p>
            </CaseSection>
            <CaseSection id="outcome" index="03" title="What the prototype showed" accentClass={ACCENT} lead="An early confidence signal, not proof of action.">
              <p>The result is a prototype where every recommendation sits in one of three lanes. Three testers rated their confidence before and after using it. Two reached 4 out of 5 and one stayed the same. That is a signal from a very small group, not proof that anyone booked a check.</p>
            </CaseSection>
            <CaseLearning
              surfaceClass="bg-case-highlight text-case-highlight-foreground"
              labelClass="text-case-highlight-foreground/60"
              quote="Test whether people act, not just whether they feel more confident."
            >
              <p>We spent a full iteration polishing an answer to the wrong question. Today I would test the problem before building the first prototype, and my first test would be whether women actually book a check after using it.</p>
            </CaseLearning>
          </div>
        </Section>
        <NextCase to="/work/data-quality-migration" context="HR data migration, 2022 to 2024" title="Sizing an unknown risk before a fixed go-live" surfaceClass="bg-brand-gold text-brand-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}
