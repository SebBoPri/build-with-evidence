import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import { FeatureFunnel } from "@/components/site/spotify-graphics";
import spotifyBrainstorm from "@/assets/spotify-brainstorm.webp.asset.json";

const ACCENT = "text-case-highlight";

export function SpotifyCase() {
  return (
    <div className="min-h-screen">
      <CaseHeader />
      <main>
        <CaseIntro
          title="Testing value before building: which Spotify features first?"
          backgroundImage={{
            src: spotifyBrainstorm.url,
            width: 1536,
            height: 1024,
            className: "object-[60%_center]",
            alt: "Illustrative scene of a team discussing music features around a sticky-note board",
            presentation: "framed",
          }}
          accentClass={ACCENT}
          tags={["User interviews (12)", "Survey (29)", "Interview guide", "Feature ranking"]}
          keyFigure={{ value: "7 → 3", label: "features prioritised, ranked on evidence of user value" }}
          meta={[
            { label: "Context", value: "Hyper Island, Value-Driven Design. Fictive brief based on Spotify, not affiliated with or endorsed by Spotify" },
            { label: "Timeframe", value: "September 2026, 4 weeks" },
            { label: "Team", value: "4 people" },
            { label: "Project type", value: "Academic, fictional case" },
          ]}
        />

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="challenge" index="01" title="The challenge" accentClass={ACCENT} lead="Seven proposed features, and no basis for choosing between them.">
              <p>Premium makes up 91% of Spotify’s revenue at a flat price, so the main lever is raising prices for everyone. The brief was to choose which of seven proposed features to build first. The question underneath: what adds enough value to justify a higher price, and what can niche users be charged extra for?</p>
            </CaseSection>
            <CaseSection id="contribution" index="02" title="Letting evidence set the ranking" accentClass={ACCENT} lead="Ask what people did, not what they think.">
              <p>I wrote the interview guide, ran about five of the 12 interviews and facilitated the team from research to recommendation.</p>
              <p>The guide anchored every interview in “the last time you…”, and we left out willingness-to-pay questions because stated willingness is a weak signal. With a survey of 29 respondents, that showed about 7 in 10 frustrations were about finding music. We ranked a feature only where user evidence backed it.</p>
            </CaseSection>
            <CaseSection id="outcome" index="03" title="What we recommended" accentClass={ACCENT} lead="Two features to strengthen Premium, one to test." figure={<FeatureFunnel />}>
              <p>We recommended bundling Just ask Spotify and Superfan ticketing into Premium, and testing AI covers and remixes as a paid add-on before building it. The other four were not rejected. Our sample was music-first and we interviewed no authors, so the evidence was missing, not negative. This is a recommendation from small convenience samples, not a measured result.</p>
            </CaseSection>
            <CaseLearning
              surfaceClass="bg-case-highlight text-case-highlight-foreground"
              labelClass="text-case-highlight-foreground/60"
              quote="Knowing what users struggle with is not the same as knowing what they’ll pay for."
            >
              <p>We understood the pain well. We did not know how users behave when money is involved. Today I would start there: offer early ticket access as a paid option to a small group and watch what they choose.</p>
            </CaseLearning>
          </div>
        </Section>

        <NextCase to="/work/salmagen" context="University thesis, 2018" title="When the user can't think straight, remove the wrong choice" surfaceClass="bg-case-highlight text-case-highlight-foreground" />
      </main>
      <CaseFooter />
    </div>
  );
}
