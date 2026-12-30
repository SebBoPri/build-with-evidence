import { Section } from "@/components/site/sections";
import { CaseFigure, CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import { EngagementLadder } from "@/components/site/tedxfika-graphics";
import tedxTeam from "@/assets/tedxfika-team.jpg.asset.json";

const ACCENT = "text-case-highlight";

export function TedxFikaCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Keeping a 700-person audience engaged between events"
          backgroundImage={{
            src: tedxTeam.url,
            width: 657,
            height: 588,
            className: "object-[50%_35%]",
            alt: "The Hyper Island sprint team posing with red TEDx letters",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["Facilitated sprint", "Assumption mapping", "Organiser interviews", "Lean canvas", "Facilitation template"]}
          outcome="TEDxFika, a monthly community format pitched to TEDxStockholm. Never run with real guests."
          meta={[
            { label: "Context", value: "A Hyper Island sprint to develop a community concept for TEDxStockholm" },
            { label: "Timeframe", value: "September 2026, 1 week" },
            { label: "Team", value: "6 people" },
            { label: "Project type", value: "Academic, concept" },
          ]}
        />

        <section className="mx-auto w-full max-w-[72rem] px-6 pb-14 md:px-10 md:pb-20">
          <CaseFigure caption="The sprint team at Hyper Island, September 2026.">
            <div className="w-full overflow-hidden rounded-sm">
              <img
                src={tedxTeam.url}
                alt="The Hyper Island sprint team posing with large red TEDx letters in front of a Hyper Island wall"
                width={657}
                height={588}
                className="natural aspect-[16/9] w-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </CaseFigure>
        </section>

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="challenge" index="01" title="The challenge" lead="700 people one night a year, then nothing." accentClass={ACCENT}>
              <p>TEDxStockholm fills a room with around 700 people at its flagship event, but has no next step between buying a ticket and joining the core team. Every year the audience has to be rebuilt from scratch. Earlier salons had lapsed, so any new format had to survive on volunteers alone.</p>
            </CaseSection>
            <CaseSection id="contribution" index="02" title="Choosing one workable format" lead="One talk, one question, one room, once a month." accentClass={ACCENT} wide={
              <figure>
                <EngagementLadder />
                <figcaption className="mt-4 px-5 text-xs leading-relaxed text-muted-foreground md:px-6">The proposed engagement ladder.</figcaption>
              </figure>
            }>
              <p>I planned the sprint and facilitated our concept decisions. We named our riskiest assumption before doing any research, then filtered every idea against constraints from interviews with two organisers.</p>
              <p>One survived: TEDxFika, a 90-minute monthly gathering with one screened talk, tables of six and one question per table. I pitched the segment on turning the audience into co-creators: attend, participate, contribute, own.</p>
            </CaseSection>
            <CaseSection id="outcome" index="03" title="What we pitched" lead="A format TEDxStockholm could run next month." accentClass={ACCENT}>
              <p>We pitched TEDxFika to TEDxStockholm with a lean canvas, a full facilitation template and one success metric: the share of returning faces. Tables are hosted by people who came the month before, so it is built to run on two volunteers. It is a concept. It has never been run with real guests.</p>
            </CaseSection>
            <CaseLearning
              surfaceClass="bg-case-highlight text-case-highlight-foreground"
              labelClass="text-case-highlight-foreground/60"
              quote="The format only works if guests come back as hosts."
            >
              <p>Everything rests on one untested assumption. Today I would run a single evening and ask at the end who will host next time. If nobody signs up, I would stop.</p>
            </CaseLearning>
          </div>
        </Section>
        <NextCase to="/work/sl-app-strategy" context="Hyper Island course project, December 2026" title="Finding the right growth opportunity" surfaceClass="bg-case-highlight text-case-highlight-foreground" />
      </main>
      <CaseFooter />
    </div>
  );
}
