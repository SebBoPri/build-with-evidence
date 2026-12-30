import { Section } from "@/components/site/sections";
import { CaseFigure, CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import iceRescue from "@/assets/ice-rescue-training.jpg.asset.json";
import salmagenHero from "@/assets/salmagen-hero.webp.asset.json";

const ACCENT = "text-case-highlight";

export function SalmagenCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title={<>When the user can&rsquo;t think straight, remove the wrong choice</>}
          backgroundImage={{
            src: iceRescue.url,
            width: 1920,
            height: 906,
            alt: "Ice rescue training with a person being pulled from the water by a line",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["User interviews", "Literature review", "Sessions on the ice", "Physics model", "Prototyping"]}
          keyFigure={{ value: "2", label: "attachment points, both on the shoulders, both correct" }}
          meta={[
            { label: "Context", value: "Safety product for a long-distance skating club. Bachelor thesis" },
            { label: "Role", value: "Product developer, rescue vest (Sälmagen)" },
            { label: "Timeframe", value: "2018" },
            { label: "Team", value: "6 people" },
            { label: "Project type", value: "Academic, prototype" },
          ]}
        />

        <section className="mx-auto w-full max-w-[72rem] px-6 pb-14 md:px-10 md:pb-20">
          <CaseFigure caption="Ice rescue as it happens today: the person in the water is pulled out by a line. This is the moment Sälmagen was designed for.">
            <div className="w-full overflow-hidden rounded-sm">
              <img
                src={iceRescue.url}
                alt="Ice rescue training: a person in a rescue suit in the water is pulled out by a line held by two skaters on the ice"
                className="natural aspect-[16/8] w-full object-cover"
                loading="eager"
              />
            </div>
          </CaseFigure>
        </section>

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection accentClass={ACCENT} id="challenge" index="01" title="The challenge" lead="The person who must attach the line is the one in the water.">
              <p>Long-distance skaters carry a throw line in case a companion goes through the ice. The person who has to clip it on is cold, frightened and losing the ability to decide. Then the line has to hold: a person in soaked winter gear is very heavy, and a random loop on a backpack was never meant to lift one.</p>
            </CaseSection>
            <CaseSection accentClass={ACCENT} id="contribution" index="02" title="Designing out the wrong choice" lead="Make the wrong action impossible, not the right action clearer.">
              <p>Working with Linköping&rsquo;s long-distance skating club, I developed Sälmagen, the rescue vest in our NIX safety system. We studied real rescues through interviews, literature and sessions on the ice, and turned the failures into requirements.</p>
              <p>The vest covers the backpack&rsquo;s straps and loops and leaves two attachment points, both on the shoulders and both correct. A low-friction front lets the person slide out over the ice edge.</p>
              <figure>
                <img
                  src={salmagenHero.url}
                  alt="Working sketch of the Sälmagen rescue vest worn over a backpack, seen from the front"
                  loading="lazy"
                  className="w-full max-w-sm"
                />
                <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">Working sketch of the vest worn over a backpack.</figcaption>
              </figure>
            </CaseSection>
            <CaseSection accentClass={ACCENT} id="outcome" index="03" title="A prototype, not a proven product" lead="A prototype and a physics model, never tested on real ice.">
              <p>Sälmagen reached concept and prototype stage and was presented as part of NIX. With help from our professors, we built a physics model of the rescue, estimating some of the forces involved. It was never tested in a real ice scenario, so the design is an untested hypothesis, not a proven product.</p>
            </CaseSection>
            <CaseLearning
              surfaceClass="bg-case-highlight text-case-highlight-foreground"
              labelClass="text-case-highlight-foreground/60"
              quote={<>A safety product only works if it&rsquo;s worn on the day it&rsquo;s needed.</>}
            >
              <p>We engineered the rescue and assumed the vest would be there. Today my first test would be a wear test: do skaters actually put it on for an ordinary day on the ice? If not, the rest of the engineering does not matter.</p>
            </CaseLearning>
          </div>
        </Section>

        <NextCase to="/work/data-quality-migration" context="HR data migration, 2022 to 2024" title="Sizing an unknown risk before a fixed go-live" surfaceClass="bg-brand-gold text-brand-ink" />
      </main>
      <CaseFooter />
    </div>
  );
}
