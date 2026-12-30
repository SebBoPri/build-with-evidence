import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import { ResolutionFunnel } from "@/components/site/dq-graphics";
import dataReview from "@/assets/dq-review-meeting.webp.asset.json";

const ACCENT = "text-brand-gold-text";

export function DataQualityCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Sizing an unknown risk before a fixed go-live"
          backgroundImage={{
            src: dataReview.url,
            width: 1672,
            height: 941,
            className: "object-[65%_center]",
            alt: "Illustrative scene of a team reviewing an HR data-quality dashboard",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["Power BI", "Data quality dashboard", "Stakeholder prioritisation", "Issue remediation"]}
          keyFigure={{ value: "8,000+", label: "issues identified and resolved before go-live" }}
          meta={[
            { label: "Context", value: "Data migration to a cloud HR platform at a large Nordic transport and logistics company" },
            { label: "Role", value: "Product Owner (consultant)" },
            { label: "Timeframe", value: "2022–2024" },
            { label: "Team", value: "10-person remediation team" },
            { label: "Project type", value: "Professional" },
          ]}
        />

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="challenge" index="01" title="The challenge" accentClass={ACCENT} lead="A system migration, and a concern nobody could size.">
              <p>The company was moving its HR data from a legacy system to a cloud HR platform. Leadership suspected the data was poor, but nobody knew how many issues existed or where. Payroll depends on this data and the go-live date was fixed, so guessing was not an option.</p>
            </CaseSection>
            <CaseSection id="contribution" index="02" title="Making the risk measurable" accentClass={ACCENT} lead="Measure what had been a gut feeling, then work the list.">
              <p>I owned the Power BI dashboard that monitored HR data quality. It showed leadership the size of the problem and gave the people fixing it a list to work through.</p>
              <p>I agreed priorities with HR business partners and other stakeholders, starting with the issues that had the most impact, then drove the remediation team through the fixes. We also set up a process to stop the same issues returning.</p>
            </CaseSection>
            <CaseSection id="outcome" index="03" title="Resolved before go-live" accentClass={ACCENT} lead="Over 8,000 issues identified and resolved before go-live." wide={<ResolutionFunnel />}>
              <p>The analysis surfaced more than 10,000 data quality issues, and more than 8,000 were identified and resolved ahead of go-live. Payroll ran without problems after the migration, and a process was in place to manage data quality beyond the project. These are results from the project, not targets.</p>
            </CaseSection>
            <CaseLearning
              surfaceClass="bg-brand-gold text-brand-ink"
              labelClass="text-brand-ink"
              quote="Fixing an error is one thing. Making sure it doesn’t happen again is another."
            >
              <p>We never tracked whether the underlying causes were addressed. Today I would track recurring error types over time and use that evidence to decide which processes need to change.</p>
            </CaseLearning>
          </div>
        </Section>

        <NextCase to="/work/salmagen" context="Rescue vest, bachelor thesis, 2018" title="When the user can't think straight, remove the wrong choice" surfaceClass="bg-case-highlight text-case-highlight-foreground" />
      </main>
      <CaseFooter />
    </div>
  );
}
