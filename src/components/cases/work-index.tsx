import { HomeMasonry } from "@/components/site/home-masonry";
import { PersonalContact, PersonalShell } from "@/components/site/personal-shell";

export function WorkIndex() {
  return (
    <PersonalShell>
      <section className="px-5 pb-12 pt-12 md:px-8 md:pb-16 md:pt-16">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-personal-muted">Selected work</p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-personal-ink">
          Work that shows how I think.
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-personal-muted md:text-lg">
          Seven cases across strategy, discovery, delivery and design. Each one covers the problem, my part, what happened and what I would test first today.
        </p>
      </section>
      <HomeMasonry heading="The cases" showLinasCase />
      <PersonalContact />
    </PersonalShell>
  );
}
