import Link from "next/link";

import { CtaBand } from "@/components/sections/cta-band";
import { MediaFrame } from "@/components/sections/media-frame";
import { PageHero } from "@/components/sections/page-hero";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/site-content";
import { makePageMetadata } from "@/lib/seo";

export const metadata = makePageMetadata({
  title: "Projects",
  description: "Explore JDG Constructions projects across custom homes, renovations, and extensions.",
  path: "/projects-menu-jdg-constructions",
  image: "/placeholders/projects-hero.svg",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Selected residential builds and renovations."
        description="Browse a selection of recent projects delivered with attention to quality, timeline control, and design detail."
        image="/placeholders/projects-hero.svg"
        imageAlt="Completed JDG Constructions projects"
      />

      <section className="section-space">
        <div className="site-container grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article key={project.slug} className="space-y-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
              <MediaFrame src={project.heroImage} alt={project.title} />
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">Project #{index + 1}</p>
                <h2 className="font-display text-2xl uppercase leading-tight">{project.title}</h2>
                <p className="text-sm text-[var(--color-muted)]">
                  {project.location} · {project.year}
                </p>
                <p className="text-sm text-[var(--color-muted)]">{project.summary}</p>
              </div>
              <Button asChild variant="secondary" className="w-full">
                <Link href={`/project/${project.slug}`}>View details</Link>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Planning something similar?"
        copy="Share your scope and we’ll walk you through options, timeline considerations, and likely delivery approach."
        href="/contact-luxury-home-builder-premium-renovations-coffs-harbour"
        buttonLabel="Request project review"
      />
    </>
  );
}
