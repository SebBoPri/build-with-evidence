import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseSection, NextCase } from "@/components/site/case-layout";

const ACCENT = "text-case-highlight";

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
            ["Focus", "Public route in the three-lane navigator"],
            ["Supporting work", "Request summary"],
          ]}
        />
        <Section>
          <div className="mx-auto max-w-[72rem]">
            <CaseSection id="write-up" index="01" title="Case write-up" accentClass={ACCENT}>
              <p>Full case write-up coming.</p>
            </CaseSection>
          </div>
        </Section>
        <NextCase to="/work/data-quality-migration" context="HR data migration, 2022 to 2024" title="Sizing an unknown risk before a fixed go-live" surfaceClass="bg-brand-gold text-brand-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}