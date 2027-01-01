import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import bankOffice from "@/assets/bank-office-summer-colleagues.webp.asset.json";

const ACCENT = "text-personal-cobalt";

export function BankDataPlatformCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Turning a set roadmap into clear delivery"
          backgroundImage={{
            src: bankOffice.url,
            width: 1448,
            height: 1086,
            alt: "Illustrative colleagues chatting over coffee in a sunny Scandinavian office courtyard, AI-generated, not the client’s premises or employees",
            presentation: "framed",
            className: "natural",
          }}
          accentClass={ACCENT}
          tags={["Refinement sessions", "Check-ins", "Requirements definition", "Alignment meetings", "Value-based prioritisation", "Agile"]}
          outcome="Clarity for developers, structure and visible progress for stakeholders."
          meta={[
            { label: "Context", value: "Large Swedish bank, Group Data & AI" },
            { label: "Role", value: "Product Owner & Business Analyst (consultant)" },
            { label: "Timeframe", value: "Oct 2025 to Aug 2026" },
            { label: "Project type", value: "Professional" },
          ]}
        />
        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="challenge" index="01" title="The challenge" accentClass={ACCENT} lead="A set roadmap, and two groups missing clarity.">
              <p>A team was building a new data platform for the bank's analytics and AI teams. The roadmap was largely set, but developers needed to know what to build and why, and the teams waiting for the platform needed to see where it was heading.</p>
            </CaseSection>
            <CaseSection id="contribution" index="02" title="Turning requests into clear priorities" accentClass={ACCENT} lead="Connect what teams asked for to what it was worth.">
              <p>I gathered needs from the analytics and AI teams through refinement sessions, check-ins and alignment meetings. I turned those needs into clear requirements for the developers and framed priorities around business impact and value, rather than passing requests straight through.</p>
            </CaseSection>
            <CaseSection id="outcome" index="03" title="Clarity on both sides" accentClass={ACCENT} lead="Developers knew what to build, and stakeholders saw what was next.">
              <p>Developers gained clarity on what to build and why they were building it. Stakeholders got structure, visible progress and a clear view of what was coming next. This is a qualitative project result; no metrics are included here.</p>
            </CaseSection>
            <CaseLearning surfaceClass="bg-personal-pale text-personal-ink" labelClass={ACCENT} quote="A need only moved forward once I could explain what it was worth to the business, not just what was requested.">
              <p>Most of my work was delivering a roadmap that was already set. Next time I would ask earlier which user problem each item solves, and how we would know it worked.</p>
            </CaseLearning>
          </div>
        </Section>
        <NextCase to="/work/linas-matkasse-growth-strategy" title="Growth strategy for Linas Matkasse" context="Hyper Island course project, 2026" surfaceClass="bg-personal-pale text-personal-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}