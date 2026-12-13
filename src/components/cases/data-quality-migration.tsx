import { Section } from "@/components/site/sections";
import {
  CaseFigure,
  CaseFooter,
  CaseHeader,
  CaseIntro,
  CaseSection,
  ChapterNav,
  NextCase,
} from "@/components/site/case-layout";
import reviewMeeting from "@/assets/dq-review-meeting.png.asset.json";
import reviewMeetingWebp from "@/assets/dq-review-meeting.webp.asset.json";
import { PreventionProposal, RemediationLoop, ResolutionFunnel, VisibilityShift } from "@/components/site/dq-graphics";
import { useSiteVariant } from "@/components/site/site-variant";



const ACCENT = "text-brand-gold-text";

const meta = [
  { label: "Role", value: "Product Owner (consultant)" },
  { label: "Context", value: "Data migration to a cloud HR platform at a large Nordic transport and logistics company" },
  { label: "Timeframe", value: "2022–2024" },
];

const chapters = [
  ["01", "The situation", "situation"],
  ["02", "Making it visible", "visible"],
  ["03", "From measurement to action", "action"],
  ["04", "The outcome", "outcome"],
  ["05", "Done differently today", "reading"],
] as const;

export function DataQualityCase() {
  const variant = useSiteVariant();

  return (
    <div className="min-h-screen">
      <CaseHeader />

      <main>
        <CaseIntro
          myPart="Owned the data quality dashboard and drove the 10-person remediation team"
          shows="Delivery: sizing the problem, prioritising with stakeholders, driving the fixes"
          team="10-person remediation team"
          title={variant === "portfolio"
            ? "Sizing an unknown risk before a fixed go-live"
            : "Turning data quality concerns into measurable action"
          }
          meta={meta}
          accentClass={ACCENT}
          keyFigure={{ value: "8,000+", label: "issues identified and resolved before go-live" }}
          overview={[
            ["Problem", "Suspected data quality issues, scale unknown"],
            ["Contribution", "Owned a Power BI data quality solution"],
            ["Outcome", "8,000+ issues identified and resolved before go-live"],
            ["Limitation", "Root causes not tracked over time"],
          ]}
        />

        <section className="mx-auto w-full max-w-[72rem] px-6 pb-14 md:px-10 md:pb-20">
          <CaseFigure tag="AI generated illustration" caption="Reviewing the open list with the people who owned it.">
            <picture>
              <source srcSet={reviewMeetingWebp.url} type="image/webp" />
              <img
                src={reviewMeeting.url}
                alt="AI-generated illustration of a review meeting: four people around a conference table looking at a wall-mounted screen showing an HR data quality dashboard, with a handwritten go-live checklist on a glass whiteboard to the left"
                width={1672}
                height={941}
                className="natural w-full"
                loading="eager"
                decoding="async"
              />
            </picture>
          </CaseFigure>
        </section>

        <ChapterNav chapters={chapters} accentClass={ACCENT} />

        <Section>
          <div className="mx-auto max-w-[72rem] space-y-20 md:space-y-24">
            <CaseSection id="situation" index="01" title="The situation" accentClass={ACCENT} lead="A system migration, and a concern nobody could size.">
              <p>
                The company was migrating its HR data from a legacy system to a cloud HR platform.
                Leadership was concerned about the quality of the existing data, but there was no
                clear picture of how many issues existed, where they were, or what needed to be
                fixed before go-live.
              </p>
              <p>
                With a fixed go-live date, an unsized problem is a risk nobody can manage. Payroll
                depends on this data, so guessing was not an option.
              </p>
            </CaseSection>

            <CaseSection
              id="visible"
              index="02"
              title="Making the problem visible"
              accentClass={ACCENT}
              lead="Measure what had previously been a gut feeling."
              wide={<VisibilityShift />}
            >
              <p>
                As Product Owner, I owned a Power BI solution that monitored HR data quality and
                gave stakeholders a shared view of the issues and their scale. Leadership saw the size of
                the problem; the people fixing it saw a list they could work through.
              </p>
              <p>
                The analysis surfaced more than 10,000 data quality issues. With the problem now
                visible, we could move from general concern to prioritising what needed attention
                first.
              </p>
            </CaseSection>

            <CaseSection
              id="action"
              index="03"
              title="From measurement to action"
              accentClass={ACCENT}
              lead="Prioritise the issues with the most impact, then stop them coming back."
              wide={<RemediationLoop />}
            >
              <p>
                I worked with HR business partners and other stakeholders to identify and
                prioritise the issues with the most impact, then drove the remediation work
                with the client&rsquo;s HR shared services team.
              </p>
              <p>
                Beyond the immediate fixes, we established a process to help prevent the same issues
                from returning. The goal was not just to clean up the data for migration, but to
                maintain its quality going forward.
              </p>
            </CaseSection>

            <CaseSection
              id="outcome"
              index="04"
              title="The outcome"
              accentClass={ACCENT}
              lead="Over 8,000 issues identified and resolved before go-live."
              wide={<ResolutionFunnel />}
            >
              <p>
                More than 8,000 issues were identified and resolved ahead of go-live. Payroll ran without
                problems after the migration, and a process was in place to manage data quality
                beyond the project.
              </p>
            </CaseSection>

            <section
              id="reading"
              className="scroll-mt-36 bg-brand-gold px-7 py-12 text-brand-ink md:px-14 md:py-16 lg:px-20 lg:py-20"
            >
              <p className="label-mono text-brand-ink">05 / What I&rsquo;d do differently today</p>
              <blockquote className="mt-8 max-w-4xl font-display text-3xl leading-tight md:text-5xl">
                Fixing an error is one thing. Making sure it doesn&rsquo;t happen again is another.
              </blockquote>
              <div className="mt-10 max-w-2xl text-[1rem] leading-relaxed text-brand-ink/90">
                <p>
                  I&rsquo;d pay closer attention to whether the underlying causes were actually
                  addressed. Today, I&rsquo;d track recurring error types over time and use that
                  evidence to identify which processes needed to change.
                </p>
              </div>
              <PreventionProposal />
            </section>
          </div>
        </Section>

        <NextCase
          to="/work/salmagen"
          context="Rescue vest, bachelor thesis, 2018"
          title="When the user can't think straight, remove the wrong choice"
          surfaceClass="bg-case-highlight text-case-highlight-foreground"
        />
      </main>

      <CaseFooter />
    </div>
  );
}
