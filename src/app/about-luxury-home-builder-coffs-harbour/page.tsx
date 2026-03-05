import { CtaBand } from "@/components/sections/cta-band";
import { MediaFrame } from "@/components/sections/media-frame";
import { PageHero } from "@/components/sections/page-hero";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "About",
  description: "Meet the team and process behind JDG Constructions projects across Coffs Harbour.",
  path: "/about-luxury-home-builder-coffs-harbour",
  image: "/placeholders/about-hero.svg",
});

const values = [
  {
    title: "Client-first communication",
    description: "Clear expectations, consistent updates, and practical decisions at every build stage.",
  },
  {
    title: "Discipline in delivery",
    description: "Tight documentation, reliable sequencing, and quality checkpoints built into the program.",
  },
  {
    title: "Craft over shortcuts",
    description: "A detail-driven approach with trade partners selected for reliability and finish standard.",
  },
];

const milestones = [
  "Initial consultation and site review",
  "Concept and scope alignment",
  "Pre-construction planning and approvals",
  "Construction and quality assurance",
  "Practical completion and handover",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built on trust and attention to detail."
        description="JDG Constructions is built on clear communication, disciplined project management, and a commitment to quality finishes."
        image="/placeholders/about-hero.svg"
        imageAlt="JDG Constructions team"
      />

      <section className="section-space">
        <div className="site-container grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
              <h2 className="font-display text-2xl uppercase">{value.title}</h2>
              <p className="mt-3 text-sm text-[var(--color-muted)]">{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-space striped-bg">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div className="space-y-4">
            <p className="eyebrow">Process</p>
            <h2 className="headline">How projects move from brief to handover.</h2>
            <ol className="space-y-3 text-sm text-[var(--color-muted)]">
              {milestones.map((step, index) => (
                <li key={step} className="flex gap-3 rounded-[var(--radius-md)] bg-[var(--color-surface)] p-4">
                  <span className="font-display text-lg leading-none text-[var(--color-foreground)]">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <MediaFrame src="/placeholders/about-team.svg" alt="JDG Constructions team on site" size="wide" />
        </div>
      </section>

      <CtaBand
        title="Discuss your project goals with our team."
        copy="Share your ideas with us and we will guide you through design, approvals, and construction planning."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Book consultation"
      />
    </>
  );
}
