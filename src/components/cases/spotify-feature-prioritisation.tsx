import { Section } from "@/components/site/sections";
import { CaseFooter, CaseHeader, CaseIntro, CaseLearning, CaseSection, NextCase } from "@/components/site/case-layout";
import { FeatureFunnel } from "@/components/site/spotify-graphics";
import spotifyBrainstorm from "@/assets/spotify-brainstorm.webp.asset.json";

import { DocumentReader } from "@/components/site/document-reader";
import presentationPage1 from "@/assets/spotify-final-presentation-page-01.webp.asset.json";
import presentationPage2 from "@/assets/spotify-final-presentation-page-02.webp.asset.json";
import presentationPage3 from "@/assets/spotify-final-presentation-page-03.webp.asset.json";
import presentationPage4 from "@/assets/spotify-final-presentation-page-04.webp.asset.json";
import presentationPage5 from "@/assets/spotify-final-presentation-page-05.webp.asset.json";
import presentationPage6 from "@/assets/spotify-final-presentation-page-06.webp.asset.json";
import presentationPage7 from "@/assets/spotify-final-presentation-page-07.webp.asset.json";
import presentationPage8 from "@/assets/spotify-final-presentation-page-08.webp.asset.json";
import presentationPage9 from "@/assets/spotify-final-presentation-page-09.webp.asset.json";
import presentationPage10 from "@/assets/spotify-final-presentation-page-10.webp.asset.json";
import presentationPage11 from "@/assets/spotify-final-presentation-page-11.webp.asset.json";
import presentationPage12 from "@/assets/spotify-final-presentation-page-12.webp.asset.json";
import presentationPage13 from "@/assets/spotify-final-presentation-page-13.webp.asset.json";
import presentationPage14 from "@/assets/spotify-final-presentation-page-14.webp.asset.json";
import presentationPage15 from "@/assets/spotify-final-presentation-page-15.webp.asset.json";
import presentationPage16 from "@/assets/spotify-final-presentation-page-16.webp.asset.json";
import presentationPage17 from "@/assets/spotify-final-presentation-page-17.webp.asset.json";
import presentationPage18 from "@/assets/spotify-final-presentation-page-18.webp.asset.json";
import presentationPage19 from "@/assets/spotify-final-presentation-page-19.webp.asset.json";
import presentationPage20 from "@/assets/spotify-final-presentation-page-20.webp.asset.json";
import presentationPage21 from "@/assets/spotify-final-presentation-page-21.webp.asset.json";
import presentationPage22 from "@/assets/spotify-final-presentation-page-22.webp.asset.json";
import presentationPage23 from "@/assets/spotify-final-presentation-page-23.webp.asset.json";
import presentationPage24 from "@/assets/spotify-final-presentation-page-24.webp.asset.json";
import presentationPage25 from "@/assets/spotify-final-presentation-page-25.webp.asset.json";
import presentationPage26 from "@/assets/spotify-final-presentation-page-26.webp.asset.json";
import presentationPage27 from "@/assets/spotify-final-presentation-page-27.webp.asset.json";
import presentationPage28 from "@/assets/spotify-final-presentation-page-28.webp.asset.json";
import presentationPage29 from "@/assets/spotify-final-presentation-page-29.webp.asset.json";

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

            <DocumentReader
              title="Final presentation"
              description="Read our original 29-slide Value Driven Design presentation, including the feature recommendations, research and appendices. This is a Hyper Island course project, not work commissioned by Spotify."
              documents={[
                {
                  label: "Final presentation",
                  title: "Spotify: Value Driven Design, final presentation",
                  pages: [
                    { src: presentationPage1.url, width: 2160, height: 1215, alt: "Value Driven Design, Spotify. Group 8 and the presentation team." },
                    { src: presentationPage2.url, width: 2160, height: 1215, alt: "Project brief: validate which Superfan and AI content features to build first." },
                    { src: presentationPage3.url, width: 2160, height: 1215, alt: "Spotify business model and Premium subscribers." },
                    { src: presentationPage4.url, width: 2160, height: 1215, alt: "The strategic lens for prioritising features." },
                    { src: presentationPage5.url, width: 2160, height: 1215, alt: "The seven features needing prioritisation." },
                    { src: presentationPage6.url, width: 2160, height: 1215, alt: "The three prioritised features." },
                    { src: presentationPage7.url, width: 2160, height: 1215, alt: "Just ask Spotify: evidence and proposed Premium bundle." },
                    { src: presentationPage8.url, width: 2160, height: 1215, alt: "Superfan ticketing: evidence and benefits for Spotify." },
                    { src: presentationPage9.url, width: 2160, height: 1215, alt: "AI covers and remixes: investigate before building." },
                    { src: presentationPage10.url, width: 2160, height: 1215, alt: "Closing recommendation and questions." },
                    { src: presentationPage11.url, width: 2160, height: 1215, alt: "Appendices." },
                    { src: presentationPage12.url, width: 2160, height: 1215, alt: "Bibliography and research sources." },
                    { src: presentationPage13.url, width: 2160, height: 1215, alt: "How we worked: understand, focus, investigate and decide." },
                    { src: presentationPage14.url, width: 2160, height: 1215, alt: "Survey, interviews and desk research, with research limits." },
                    { src: presentationPage15.url, width: 2160, height: 1215, alt: "How the three recommendations score against strategic intent." },
                    { src: presentationPage16.url, width: 2160, height: 1215, alt: "Survey results: discovery frustrations and concert value." },
                    { src: presentationPage17.url, width: 2160, height: 1215, alt: "Interview findings on discovery, AI music and ticketing." },
                    { src: presentationPage18.url, width: 2160, height: 1215, alt: "Retention, profitability and revenue per user." },
                    { src: presentationPage19.url, width: 2160, height: 1215, alt: "Super listeners and their contribution to ticket sales." },
                    { src: presentationPage20.url, width: 2160, height: 1215, alt: "Premium price increases and revenue per subscriber." },
                    { src: presentationPage21.url, width: 2160, height: 1215, alt: "Regional subscriber mix and average price." },
                    { src: presentationPage22.url, width: 2160, height: 1215, alt: "Ad-supported users and revenue." },
                    { src: presentationPage23.url, width: 2160, height: 1215, alt: "AI music supply and listening demand." },
                    { src: presentationPage24.url, width: 2160, height: 1215, alt: "Listener preferences for AI music labelling." },
                    { src: presentationPage25.url, width: 2160, height: 1215, alt: "AI music investment and creator concerns." },
                    { src: presentationPage26.url, width: 2160, height: 1215, alt: "Podcasts and audiobook revenue." },
                    { src: presentationPage27.url, width: 2160, height: 1215, alt: "Competitor moves in discovery, ticketing and AI remixes." },
                    { src: presentationPage28.url, width: 2160, height: 1215, alt: "Comparison of current platform offerings." },
                    { src: presentationPage29.url, width: 2160, height: 1215, alt: "Timeline of licensed AI remix partnerships." },
                  ],
                },
              ]}
            />
          </div>
        </Section>

        <NextCase to="/work/salmagen" context="University thesis, 2018" title="When the user can't think straight, remove the wrong choice" surfaceClass="bg-case-highlight text-case-highlight-foreground" />
      </main>
      <CaseFooter />
    </div>
  );
}
